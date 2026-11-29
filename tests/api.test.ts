import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  readDb,
  writeDb,
  getFeedForUser,
  recordUserSwipe,
  getMatchesForUser,
  resetDb,
  type PublicProfile,
} from '../lib/db.ts';
import { SEED_PROFILES } from '../data/seedProfiles.ts';

describe('Coy Backend & Discovery Privacy Test Suite', () => {
  beforeEach(() => {
    // Reset database state before each test run
    resetDb();
  });

  test('Privacy Rule: GET /feed never leaks hasLikedCurrentUser or secret fields', () => {
    const feed = getFeedForUser();
    assert.ok(feed.length >= 30, 'Feed should contain at least 30 seeded profiles');

    for (const profile of feed) {
      // Strictly verify no confidential matching fields are present
      assert.strictEqual(
        (profile as Record<string, unknown>).hasLikedCurrentUser,
        undefined,
        `Privacy Violation: Profile ${profile.id} leaked hasLikedCurrentUser`
      );
      assert.strictEqual(
        (profile as Record<string, unknown>).likedBy,
        undefined,
        `Privacy Violation: Profile ${profile.id} leaked likedBy`
      );

      // Verify all expected public fields exist
      assert.ok(profile.id, 'Profile must have id');
      assert.ok(profile.name, 'Profile must have name');
      assert.ok(typeof profile.age === 'number', 'Profile must have numeric age');
      assert.ok(profile.photo, 'Profile must have photo');
      assert.ok(profile.cityOrCollege, 'Profile must have cityOrCollege');
      assert.ok(Array.isArray(profile.interests), 'Profile must have interests array');
    }
  });

  test('Exclusion Rule: A profile that has been swiped on must never appear in the feed again', () => {
    const initialFeed = getFeedForUser();
    const target = initialFeed[0];

    // Record a pass on the first profile
    const swipeResult = recordUserSwipe(target.id, 'pass');
    assert.strictEqual(swipeResult.matched, false);

    // Refresh feed
    const updatedFeed = getFeedForUser();
    assert.strictEqual(
      updatedFeed.some((p) => p.id === target.id),
      false,
      `Profile ${target.id} was swiped on but still appeared in the feed`
    );
    assert.strictEqual(updatedFeed.length, initialFeed.length - 1);
  });

  test('Matching Rule: Match happens ONLY when both users like each other', () => {
    const db = readDb();
    const mutualTarget = db.profiles.find((p) => p.hasLikedCurrentUser);
    const nonMutualTarget = db.profiles.find((p) => !p.hasLikedCurrentUser);

    assert.ok(mutualTarget, 'Seed data must contain profiles that liked the user');
    assert.ok(nonMutualTarget, 'Seed data must contain profiles that did not like the user');

    // Case 1: User likes someone who did NOT like them back -> No match
    const resultNonMutual = recordUserSwipe(nonMutualTarget.id, 'like');
    assert.strictEqual(resultNonMutual.matched, false);
    assert.strictEqual(resultNonMutual.match, undefined);

    // Case 2: User passes someone who liked them -> No match
    const resultPassMutual = recordUserSwipe(mutualTarget.id, 'pass');
    assert.strictEqual(resultPassMutual.matched, false);
    assert.strictEqual(resultPassMutual.match, undefined);

    // Case 3: User likes someone who liked them -> MATCH!
    const anotherMutual = db.profiles.find(
      (p) => p.hasLikedCurrentUser && p.id !== mutualTarget.id
    );
    assert.ok(anotherMutual, 'Need another mutual candidate profile');

    const resultMatch = recordUserSwipe(anotherMutual.id, 'like');
    assert.strictEqual(resultMatch.matched, true);
    assert.ok(resultMatch.match, 'Match record must be returned on mutual like');
    assert.strictEqual(resultMatch.match.targetProfileId, anotherMutual.id);
    assert.strictEqual(resultMatch.match.profile.name, anotherMutual.name);
  });

  test('Idempotency Rule: Duplicate swipes on the same profile do not duplicate state', () => {
    const db = readDb();
    const mutualTarget = db.profiles.find((p) => p.hasLikedCurrentUser)!;

    // First swipe
    const firstResult = recordUserSwipe(mutualTarget.id, 'like');
    assert.strictEqual(firstResult.matched, true);

    // Duplicate swipe
    const duplicateResult = recordUserSwipe(mutualTarget.id, 'like');
    assert.strictEqual(duplicateResult.matched, true);

    // Verify database state has exactly 1 swipe and 1 match
    const currentDb = readDb();
    const swipesForProfile = currentDb.swipes.filter((s) => s.targetProfileId === mutualTarget.id);
    const matchesForProfile = currentDb.matches.filter((m) => m.targetProfileId === mutualTarget.id);

    assert.strictEqual(swipesForProfile.length, 1, 'Swipes should not contain duplicates');
    assert.strictEqual(matchesForProfile.length, 1, 'Matches should not contain duplicates');
  });

  test('Persistence Rule: Matches and swipes persist across reloads from disk', () => {
    const db = readDb();
    const mutualTarget = db.profiles.find((p) => p.hasLikedCurrentUser)!;

    // Record like and establish match
    recordUserSwipe(mutualTarget.id, 'like');

    // Simulate complete reload by reading fresh from filesystem
    const diskMatches = getMatchesForUser();
    assert.strictEqual(diskMatches.length, 1);
    assert.strictEqual(diskMatches[0].targetProfileId, mutualTarget.id);
    assert.strictEqual(diskMatches[0].profile.name, mutualTarget.name);

    // Feed should persist exclusion
    const diskFeed = getFeedForUser();
    assert.ok(!diskFeed.some((p) => p.id === mutualTarget.id));
  });

  test('Validation Rule: Invalid swipes are safely rejected', () => {
    // Missing target
    const invalidTarget = recordUserSwipe('non_existent_id', 'like');
    assert.strictEqual(invalidTarget.matched, false);
    assert.strictEqual(invalidTarget.error, 'Profile not found');

    // Invalid action
    // @ts-expect-error testing invalid action runtime handling
    const invalidAction = recordUserSwipe('prof_01', 'superlike');
    assert.strictEqual(invalidAction.matched, false);
    assert.strictEqual(invalidAction.error, 'Invalid swipe parameters');
  });
});
