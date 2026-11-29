import fs from 'fs';
import path from 'path';
import { SEED_PROFILES, type StoredProfile } from '../data/seedProfiles.ts';

export interface PublicProfile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  cityOrCollege: string;
  interests: string[];
}

export interface SwipeRecord {
  userId: string;
  targetProfileId: string;
  action: 'like' | 'pass';
  createdAt: string;
}

export interface MatchRecord {
  id: string;
  userId: string;
  targetProfileId: string;
  createdAt: string;
  profile: PublicProfile;
}

export interface DatabaseState {
  profiles: StoredProfile[];
  swipes: SwipeRecord[];
  matches: MatchRecord[];
}

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');
export const CURRENT_USER_ID = 'user_me';

function sanitizeProfile(profile: StoredProfile): PublicProfile {
  // CRITICAL PRIVACY RULE: Strip hasLikedCurrentUser completely
  return {
    id: profile.id,
    name: profile.name,
    age: profile.age,
    photo: profile.photo,
    bio: profile.bio,
    cityOrCollege: profile.cityOrCollege,
    interests: profile.interests,
  };
}

function ensureDbDirectory(): void {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

export function readDb(): DatabaseState {
  ensureDbDirectory();
  if (!fs.existsSync(DB_FILE)) {
    const initialState: DatabaseState = {
      profiles: SEED_PROFILES,
      swipes: [],
      matches: [],
    };
    writeDb(initialState);
    return initialState;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseState;
    // Fallback if structure is incomplete
    return {
      profiles: parsed.profiles || SEED_PROFILES,
      swipes: parsed.swipes || [],
      matches: parsed.matches || [],
    };
  } catch (error) {
    console.error('Failed to read db.json, reinitializing from seed profiles:', error);
    const initialState: DatabaseState = {
      profiles: SEED_PROFILES,
      swipes: [],
      matches: [],
    };
    writeDb(initialState);
    return initialState;
  }
}

export function writeDb(state: DatabaseState): void {
  ensureDbDirectory();
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tempFile, DB_FILE);
}

/**
 * Returns all profiles that the specified user has not yet swiped on.
 * Strictly strips any confidential incoming like flags.
 */
export function getFeedForUser(userId: string = CURRENT_USER_ID): PublicProfile[] {
  const db = readDb();
  const swipedIds = new Set(
    db.swipes
      .filter((s) => s.userId === userId)
      .map((s) => s.targetProfileId)
  );

  return db.profiles
    .filter((profile) => !swipedIds.has(profile.id))
    .map(sanitizeProfile);
}

/**
 * Records a swipe ('like' or 'pass') from the user.
 * Idempotent: duplicate requests return consistent result without duplicating state.
 */
export function recordUserSwipe(
  targetProfileId: string,
  action: 'like' | 'pass',
  userId: string = CURRENT_USER_ID
): { matched: boolean; match?: MatchRecord; error?: string } {
  if (!targetProfileId || !['like', 'pass'].includes(action)) {
    return { matched: false, error: 'Invalid swipe parameters' };
  }

  const db = readDb();
  const targetProfile = db.profiles.find((p) => p.id === targetProfileId);

  if (!targetProfile) {
    return { matched: false, error: 'Profile not found' };
  }

  // Check for prior swipe (Idempotency)
  const existingSwipe = db.swipes.find(
    (s) => s.userId === userId && s.targetProfileId === targetProfileId
  );

  if (existingSwipe) {
    const existingMatch = db.matches.find(
      (m) => m.userId === userId && m.targetProfileId === targetProfileId
    );
    return {
      matched: !!existingMatch,
      match: existingMatch,
    };
  }

  // Record new swipe
  const timestamp = new Date().toISOString();
  const newSwipe: SwipeRecord = {
    userId,
    targetProfileId,
    action,
    createdAt: timestamp,
  };
  db.swipes.push(newSwipe);

  let newMatch: MatchRecord | undefined = undefined;

  // Double-Blind Mutual Check:
  // A match happens ONLY when the user likes AND the target hasLikedCurrentUser
  if (action === 'like' && targetProfile.hasLikedCurrentUser) {
    newMatch = {
      id: `match_${targetProfileId}`,
      userId,
      targetProfileId,
      createdAt: timestamp,
      profile: sanitizeProfile(targetProfile),
    };
    db.matches.push(newMatch);
  }

  writeDb(db);

  return {
    matched: !!newMatch,
    match: newMatch,
  };
}

/**
 * Returns all mutual matches for the user, ordered by most recent match first.
 */
export function getMatchesForUser(userId: string = CURRENT_USER_ID): MatchRecord[] {
  const db = readDb();
  return db.matches
    .filter((m) => m.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/**
 * Helper to reset database back to initial seed state (useful for QA / fresh demo)
 */
export function resetDb(): void {
  const initialState: DatabaseState = {
    profiles: SEED_PROFILES,
    swipes: [],
    matches: [],
  };
  writeDb(initialState);
}
