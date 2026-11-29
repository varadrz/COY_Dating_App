# COY — Dating Discovery & Double-Blind Matching

A sleek, mobile-first swipe discovery feature built for **Coy** with double-blind matching and strict privacy controls.

> **Live Architecture & Flow Diagrams**: See [`docs/FLOW.md`](docs/FLOW.md) for Mermaid sequence charts of the swipe lifecycle, tab routing, and privacy boundaries.

---

## Key Highlights & Core Guarantees

1. **Strict Privacy (Double-Blind Discovery)**:
   - The backend guarantees that whether another user has already liked the current user is **never** revealed in the feed payload (`GET /feed` or `GET /api/feed`).
   - A match occurs **only** when both users have independently swiped right. At that exact moment, the celebration screen is triggered.
2. **Mobile-First Gestures & Fluid Feedback**:
   - Swipe right to like, swipe left to pass using physics-based drag gestures on mobile and tactile action buttons on desktop.
   - Dynamic animated badges (`LIKE` in green, `PASS` in red) with real-time opacity proportional to drag distance and velocity.
   - Smooth card transitions, realistic stack depth, and an interactive **"It's a match!"** modal.
3. **Persistent State & Exclusion**:
   - Swiped profiles **never reappear** in the feed.
   - Swipes and mutual matches persist across browser reloads and server restarts.
   - Full empty state when all profiles have been swiped.
4. **Resilient Seeding Strategy**:
   - Seeded with 35 diverse young-adult profiles populated at seed-time via public APIs and curated local prompts.
   - **Seed-time only, never on request**: External APIs are never called inside the feed API.

---

## Tech Stack

- **Frontend**: Next.js 14 (App Router, React 18, TypeScript)
- **Styling**: Tailwind CSS (mobile-first container with max-w-md centered layout)
- **Gestures & Motion**: Framer Motion
- **Icons**: Lucide React
- **Persistence**: File-backed atomic JSON database (`data/db.json` via `lib/db.ts`)
- **Testing**: Node.js Native Test Runner (`node:test`, `node:assert/strict`)

---

## Data Seeding & API Credits

- **[RandomUser API](https://randomuser.me/)**: Populates realistic names, photos, age (clamped 19–29), and geographic locations.
- **[Universities List API](http://universities.hipolabs.com/)**: Populates collegiate affiliations for authentic campus culture.
- **[Dicebear Avatars](https://api.dicebear.com/)**: Provides SVG fallback avatars (`notionists` style) via `onError` handlers so no profile ever renders a broken image.
- **Offline Resilience**: External seed requests are wrapped with a 5-second timeout and automatically fall back to 35 curated static profiles when offline or behind restricted CI networks.

---

## Architecture & API Contracts

Both standard root endpoints and `/api/*` routes are supported:

| Method | Endpoint | Description | Privacy Guarantee |
|---|---|---|---|
| `GET` | `/feed` (`/api/feed`) | Retrieves unswiped profiles for the active user | `hasLikedCurrentUser` is strictly stripped |
| `POST` | `/swipe` (`/api/swipe`) | Records `like` or `pass`, checks mutual like | Returns `{ matched: boolean, match?: MatchRecord }` |
| `GET` | `/matches` (`/api/matches`) | Lists all mutual matches | Ordered most recent first |

---

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── feed/route.ts      # GET /feed (unswiped sanitized profiles)
│   │   ├── swipe/route.ts     # POST /swipe (idempotent swipe & mutual match check)
│   │   └── matches/route.ts   # GET /matches (mutual matches)
│   ├── globals.css            # Custom theme and animations
│   ├── layout.tsx             # Root mobile container wrapper
│   └── page.tsx               # Tab controller (Home, Discover, Matches)
├── components/
│   ├── BottomNav.tsx          # Bottom tab navigation bar with match count badge
│   ├── Card.tsx               # Swipe card with drag physics & visual badges
│   ├── DiscoverDeck.tsx       # Core card stack, swipe logic & empty state
│   ├── HomeView.tsx           # Blank placeholder container as specified
│   ├── MatchesView.tsx        # Mutual matches list & empty states
│   └── MatchModal.tsx         # "It's a Match!" celebration modal
├── data/
│   ├── db.json                # Persistent JSON storage (swipes, matches, profiles)
│   └── seedProfiles.ts        # Seed profiles configuration
├── docs/
│   └── FLOW.md                # System flow, sequence diagrams & privacy boundary
├── lib/
│   └── db.ts                  # Atomic storage engine & double-blind privacy logic
├── scripts/
│   └── seed.ts                # Standalone seeding script with public API integration
├── tests/
│   └── api.test.ts            # Automated QA tests (privacy, idempotency, persistence)
├── next.config.mjs            # Next.js config & endpoint rewrites
├── tailwind.config.ts         # Tailwind theme configuration
└── tsconfig.json              # Strict TypeScript settings
```

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node 20 & 24)
- npm

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/COY_Dating_App.git
cd COY_Dating_App

# Install dependencies
npm install
```

### Running Seeding (Optional)
The project comes pre-seeded with 35 profiles. To re-fetch fresh profiles from the public APIs:
```bash
npm run seed
```

### Running the App
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Automated Tests
```bash
npm test
```
Verifies:
- `GET /feed` never returns already-swiped profiles
- `GET /feed` never leaks `hasLikedCurrentUser`
- `POST /swipe` creates matches **only** on mutual likes
- `POST /swipe` safely handles duplicate swipes (idempotency)
- `GET /matches` persists across reloads

### Production Build
```bash
npm run build
npm start
```
