import fs from 'fs';
import path from 'path';

export interface StoredProfile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  cityOrCollege: string;
  interests: string[];
  hasLikedCurrentUser: boolean;
}

// 35 Curated fallback profiles for 100% offline resilience
export const FALLBACK_SEED_PROFILES: StoredProfile[] = [
  {
    id: "prof_01",
    name: "Maya Chen",
    age: 23,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Architecture grad student. Coffee snob, 35mm film shooter, and searching for the city's crispest sourdough.",
    cityOrCollege: "Columbia University",
    interests: ["Architecture", "Film Photography", "Specialty Coffee", "Art Galleries"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_02",
    name: "Lucas Rivera",
    age: 25,
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    bio: "Product designer by day, vinyl DJ by night. Can make a mean bowl of cacio e pepe.",
    cityOrCollege: "Brooklyn, NY",
    interests: ["Vinyl Records", "Culinary Arts", "Design", "Indie Rock"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_03",
    name: "Aanya Patel",
    age: 22,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    bio: "Biotech major into trail running and sci-fi books. Tell me your most controversial hot take.",
    cityOrCollege: "IIT Bombay",
    interests: ["Trail Running", "Sci-Fi", "Bouldering", "Podcasts"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_04",
    name: "Julian Brooks",
    age: 26,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bio: "Software engineer who prefers surfing at sunrise. Always planning the next backpacking trip.",
    cityOrCollege: "San Francisco, CA",
    interests: ["Surfing", "Backpacking", "Open Source", "Acoustic Guitar"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_05",
    name: "Chloe Dupont",
    age: 24,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    bio: "Curator at an independent gallery. Big fan of natural wine, thrift stores, and weekend pottery classes.",
    cityOrCollege: "NYU",
    interests: ["Contemporary Art", "Natural Wine", "Ceramics", "Museums"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_06",
    name: "Rohan Verma",
    age: 24,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    bio: "Fintech analyst who spends weekends cycling and finding hidden taco and street food spots.",
    cityOrCollege: "BITS Pilani",
    interests: ["Cycling", "Street Food", "Economics", "Live Music"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_07",
    name: "Elena Rostova",
    age: 23,
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    bio: "Classical violinist gone electronic. I love vintage synthesizers and rooftop sunsets.",
    cityOrCollege: "Juilliard",
    interests: ["Violin", "Synthesizers", "Sunset Chasing", "Cinema"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_08",
    name: "Marcus Vance",
    age: 27,
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    bio: "Landscape architect. Passionate about green cities, urban foraging, and good matcha.",
    cityOrCollege: "Seattle, WA",
    interests: ["Urban Ecology", "Matcha", "Hiking", "Botany"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_09",
    name: "Zara Al-Mansoor",
    age: 22,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    bio: "Journalism student. Writing about subcultures and indie cinema. Always down for late-night ramen.",
    cityOrCollege: "Northwestern University",
    interests: ["Journalism", "Film Festivals", "Ramen", "Creative Writing"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_10",
    name: "David Kim",
    age: 26,
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    bio: "Barista turned coffee roaster. Let's debate pour-over versus espresso while listening to jazz.",
    cityOrCollege: "Chicago, IL",
    interests: ["Coffee Roasting", "Jazz", "Board Games", "Cycling"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_11",
    name: "Diya Sharma",
    age: 23,
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    bio: "Product strategist & indie gig enthusiast. Searching for the best filter coffee in town.",
    cityOrCollege: "Delhi University",
    interests: ["Indie Gigs", "Filter Coffee", "Design", "Podcasts"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_12",
    name: "Liam O'Connor",
    age: 25,
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    bio: "Environmental scientist & amateur sailor. If I am not in the lab, I'm out on the water.",
    cityOrCollege: "Boston University",
    interests: ["Sailing", "Marine Biology", "Camping", "Craft Beer"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_13",
    name: "Amara Nwosu",
    age: 23,
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    bio: "Public health researcher. Love afrobeat, tennis, and experimenting with spicy pasta recipes.",
    cityOrCollege: "Emory University",
    interests: ["Afrobeats", "Tennis", "Public Health", "Cooking"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_14",
    name: "Kabir Sen",
    age: 25,
    photo: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=800&q=80",
    bio: "Game developer & pixel artist. Can recite every Studio Ghibli soundtrack from memory.",
    cityOrCollege: "IIT Delhi",
    interests: ["Indie Games", "Animation", "Pixel Art", "Synthesizers"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_15",
    name: "Camille Laurent",
    age: 24,
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
    bio: "Literature scholar. I spend way too much time in dusty bookstores and botanical gardens.",
    cityOrCollege: "Sorbonne / NYU Exchange",
    interests: ["Poetry", "Botanical Gardens", "Bookstores", "Espresso"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_16",
    name: "Ethan Wright",
    age: 26,
    photo: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&q=80",
    bio: "Documentary filmmaker. Currently making a short doc about urban beekeepers.",
    cityOrCollege: "Portland, OR",
    interests: ["Doc Filmmaking", "Beekeeping", "Climbing", "Storytelling"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_17",
    name: "Nina Kowalski",
    age: 22,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    bio: "Cognitive science nerd. Interested in human memory, linguistics, and high-altitude hiking.",
    cityOrCollege: "University of Michigan",
    interests: ["Cognitive Science", "Linguistics", "Hiking", "Chess"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_18",
    name: "Arjun Nair",
    age: 25,
    photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    bio: "Industrial designer crafting sustainable furniture. Passionate about woodworking and climbing.",
    cityOrCollege: "NID Ahmedabad",
    interests: ["Woodworking", "Rock Climbing", "Sustainability", "Jazz"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_19",
    name: "Hannah Lindqvist",
    age: 23,
    photo: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=800&q=80",
    bio: "Enthusiast of sauna culture, cold water swimming, and cardamom buns.",
    cityOrCollege: "UW Madison",
    interests: ["Swimming", "Baking", "Scandi Design", "Cross-Country Skiing"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_20",
    name: "Tariq Mansour",
    age: 26,
    photo: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=800&q=80",
    bio: "Civil rights attorney in training. Loves debating philosophy and cooking tagines.",
    cityOrCollege: "Georgetown Law",
    interests: ["Law & Ethics", "Philosophy", "Mediterranean Cooking", "Debate"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_21",
    name: "Clara Becker",
    age: 24,
    photo: "https://images.unsplash.com/photo-1519742866993-66d3cfef4bbd?auto=format&fit=crop&w=800&q=80",
    bio: "Illustrator & comic artist. I draw slice-of-life comics and obsess over Japanese stationery.",
    cityOrCollege: "Pratt Institute",
    interests: ["Illustration", "Comics", "Stationery", "Tea Ceremony"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_22",
    name: "Leo Hashimoto",
    age: 25,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Sommelier in training. I think natural cider is criminally underrated.",
    cityOrCollege: "San Diego, CA",
    interests: ["Wine & Cider", "Fermentation", "Surfing", "Beach Volleyball"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_23",
    name: "Meera Krishnan",
    age: 22,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Data science researcher working on climate models. In my free time: salsa dancing and house plants.",
    cityOrCollege: "Ashoka University",
    interests: ["Climate Science", "Salsa Dancing", "Houseplants", "Yoga"],
    hasLikedCurrentUser: true,
  },
  {
    id: "prof_24",
    name: "Felix Moreau",
    age: 27,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bio: "Pastry chef experimenting with botanical infusions. I'll trade fresh brioche for good conversation.",
    cityOrCollege: "Montreal / New York",
    interests: ["Pastry Arts", "Botanicals", "French Cinema", "Bouldering"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_25",
    name: "Ruby Gallagher",
    age: 23,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    bio: "Ethnomusicology student. Collecting folk records from around the globe.",
    cityOrCollege: "UCLA",
    interests: ["World Music", "Vinyl Hunting", "Flea Markets", "Roller Skating"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_26",
    name: "Aditya Roy",
    age: 26,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    bio: "Urban planner striving for walkable neighborhoods. Obsessed with transit maps and cycling.",
    cityOrCollege: "IIT Kharagpur",
    interests: ["Urban Planning", "Transit Maps", "Biking", "Brewing"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_27",
    name: "Zoe Kravitz-Lee",
    age: 24,
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    bio: "Screenwriter working on a comedy pilot. Tell me your most embarrassing first date story.",
    cityOrCollege: "USC Cinematic Arts",
    interests: ["Screenwriting", "Stand-up Comedy", "Trivia Nights", "Cinema"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_28",
    name: "Daniel Song",
    age: 25,
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    bio: "Robotics engineer who builds kinetic art sculptures on weekends. Love black coffee and dark synth.",
    cityOrCollege: "MIT",
    interests: ["Kinetic Art", "Robotics", "Darkwave", "Museums"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_29",
    name: "Mira Joshi",
    age: 22,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    bio: "Ceramics artist and avid hiker. Looking for someone to explore mountain trails and thrift stores with.",
    cityOrCollege: "St. Xavier's College",
    interests: ["Ceramics", "Mountain Hiking", "Camping", "Thrifting"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_30",
    name: "Gabriel Santos",
    age: 26,
    photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    bio: "Bossa nova guitarist & sound designer. Believer in long walks with zero destination in mind.",
    cityOrCollege: "Miami, FL",
    interests: ["Bossa Nova", "Guitar", "Sound Design", "Beach Running"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_31",
    name: "Sienna Miller-Ward",
    age: 23,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Printmaker and independent zine publisher. Let's trade favorite essays and iced Americanos.",
    cityOrCollege: "Toronto / NYC",
    interests: ["Zine Publishing", "Printmaking", "Coffee", "Indie Bookstores"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_32",
    name: "Kiran Rao",
    age: 25,
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    bio: "Wilderness paramedic in training. Into bouldering, astrophotography, and campfire stories.",
    cityOrCollege: "Manipal University",
    interests: ["Astrophotography", "Bouldering", "First Aid", "Wilderness Survival"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_33",
    name: "Tara Banerjee",
    age: 23,
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    bio: "UX researcher obsessed with typography and third-wave matcha spots. Weekend baker.",
    cityOrCollege: "SRM University",
    interests: ["Typography", "Matcha", "Baking", "Design Systems"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_34",
    name: "Samir Khan",
    age: 26,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    bio: "Aerospace engineer who builds FPV drones. Big on weekend Formula 1 watch parties.",
    cityOrCollege: "IISc Bangalore",
    interests: ["Formula 1", "FPV Drones", "Aviation", "Rock Climbing"],
    hasLikedCurrentUser: false,
  },
  {
    id: "prof_35",
    name: "Isha Sundaram",
    age: 24,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Architectural conservator. Revitalizing heritage spaces while listening to 70s funk records.",
    cityOrCollege: "CEPT University",
    interests: ["Heritage Architecture", "Funk Records", "Sketching", "Thrifting"],
    hasLikedCurrentUser: false,
  }
];

const LOCAL_BIOS = [
  "Architecture grad student. Coffee snob, 35mm film shooter, and searching for the city's crispest sourdough.",
  "Product designer by day, vinyl DJ by night. Can make a mean bowl of cacio e pepe.",
  "Biotech major into trail running and sci-fi books. Tell me your most controversial hot take.",
  "Software engineer who prefers surfing at sunrise. Always planning the next backpacking trip.",
  "Curator at an independent gallery. Big fan of natural wine, thrift stores, and weekend pottery classes.",
  "Fintech analyst who spends weekends cycling and finding hidden taco and street food spots.",
  "Classical violinist gone electronic. I love vintage synthesizers and rooftop sunsets.",
  "Landscape architect. Passionate about green cities, urban foraging, and good matcha.",
  "Journalism student. Writing about subcultures and indie cinema. Always down for late-night ramen.",
  "Barista turned coffee roaster. Let's debate pour-over versus espresso while listening to jazz.",
  "Aerospace engineer who builds FPV drones. Big on weekend Formula 1 watch parties.",
  "UX researcher obsessed with typography and third-wave matcha spots. Weekend baker.",
  "Printmaker and independent zine publisher. Let's trade favorite essays and iced Americanos.",
  "Wilderness paramedic in training. Into bouldering, astrophotography, and campfire stories."
];

const LOCAL_INTEREST_SETS = [
  ["Architecture", "Film Photography", "Specialty Coffee", "Art Galleries"],
  ["Vinyl Records", "Culinary Arts", "Design", "Indie Rock"],
  ["Trail Running", "Sci-Fi", "Bouldering", "Podcasts"],
  ["Surfing", "Backpacking", "Open Source", "Acoustic Guitar"],
  ["Contemporary Art", "Natural Wine", "Ceramics", "Museums"],
  ["Cycling", "Street Food", "Economics", "Live Music"],
  ["Violin", "Synthesizers", "Sunset Chasing", "Cinema"],
  ["Urban Ecology", "Matcha", "Hiking", "Botany"],
  ["Formula 1", "FPV Drones", "Aviation", "Rock Climbing"],
  ["Typography", "Matcha", "Baking", "Design Systems"],
  ["Coffee Roasting", "Jazz", "Board Games", "Cycling"]
];

// Indices deterministically set to have liked the current user (10 profiles)
const MUTUAL_INDICES = new Set([0, 2, 4, 6, 7, 8, 9, 11, 13, 16]);

export async function fetchWithTimeout(url: string, timeoutMs = 5000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

export async function generateSeededProfiles(): Promise<StoredProfile[]> {
  try {
    console.log('Fetching live profiles from RandomUser API and Universities List API...');
    
    // 1. Fetch from RandomUser API
    const userRes = await fetchWithTimeout(
      'https://randomuser.me/api/?results=35&nat=in,us,gb&seed=coy-discover',
      5000
    );
    if (!userRes.ok) throw new Error(`RandomUser API returned ${userRes.status}`);
    const userData = await userRes.json();
    const rawUsers: any[] = userData.results || [];

    // 2. Fetch colleges from Universities List API
    let colleges: string[] = [];
    try {
      const uniRes = await fetchWithTimeout(
        'http://universities.hipolabs.com/search?country=India',
        5000
      );
      if (uniRes.ok) {
        const uniData = await uniRes.json();
        if (Array.isArray(uniData)) {
          colleges = uniData.map((u: any) => u.name).filter(Boolean);
        }
      }
    } catch {
      console.warn('Universities API unavailable or timed out; using blended defaults.');
      colleges = ['Columbia University', 'IIT Bombay', 'NYU', 'BITS Pilani', 'UC Berkeley', 'Delhi University'];
    }

    if (rawUsers.length < 30) {
      throw new Error('Insufficient profiles returned by RandomUser API');
    }

    const profiles: StoredProfile[] = rawUsers.slice(0, 35).map((user, idx) => {
      const firstName = user.name?.first || 'Friend';
      const lastName = user.name?.last || '';
      const fullName = `${firstName} ${lastName}`.trim();
      
      // Clamp age between 19 and 29
      const rawAge = user.dob?.age || 23;
      const clampedAge = Math.min(Math.max(rawAge, 19), 29);
      
      const city = user.location?.city || 'New York';
      const college = colleges.length > 0 ? colleges[idx % colleges.length] : 'University';
      // Combine or alternate city/college for authentic feel
      const cityOrCollege = idx % 2 === 0 ? college : `${city}, ${user.location?.country || ''}`.replace(/,\s*$/, '');
      
      const photo = user.picture?.large || `https://api.dicebear.com/9.x/notionists/svg?seed=prof_${idx + 1}`;
      const bio = LOCAL_BIOS[idx % LOCAL_BIOS.length];
      const interests = LOCAL_INTEREST_SETS[idx % LOCAL_INTEREST_SETS.length];
      const hasLikedCurrentUser = MUTUAL_INDICES.has(idx);

      return {
        id: `prof_${String(idx + 1).padStart(2, '0')}`,
        name: fullName,
        age: clampedAge,
        photo,
        bio,
        cityOrCollege,
        interests,
        hasLikedCurrentUser,
      };
    });

    console.log(`Successfully generated ${profiles.length} live-seeded profiles.`);
    return profiles;
  } catch (error) {
    console.warn('External seeding API unreachable or offline. Falling back to offline dataset (35 curated profiles):', error);
    return FALLBACK_SEED_PROFILES;
  }
}

// Direct execution when run as standalone script
const isMain = process.argv[1] && (
  process.argv[1].endsWith('seed.ts') || 
  process.argv[1].endsWith('seed.js')
);

if (isMain) {
  (async () => {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const profiles = await generateSeededProfiles();
    
    // Save to data/db.json
    const dbFile = path.join(dataDir, 'db.json');
    const existingDb = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile, 'utf-8')) : {};
    
    const newDb = {
      profiles,
      swipes: existingDb.swipes || [],
      matches: existingDb.matches || [],
    };

    fs.writeFileSync(dbFile, JSON.stringify(newDb, null, 2), 'utf-8');
    console.log(`Seeding complete! Saved ${profiles.length} profiles into ${dbFile}`);
  })();
}
