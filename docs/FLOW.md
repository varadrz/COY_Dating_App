# System Architecture & Flow Documentation

## 1. System & Tab Flow
The application follows a mobile-first interface design featuring a bottom navigation bar with a blank `Home` placeholder tab, the core `Discover` tab (swipe cards deck), and a dedicated `Matches` view.

```mermaid
flowchart TD
    App["Coy Standalone App Container"] --> BottomNav["Bottom Navigation Bar"]
    
    BottomNav -->|"Tab: Home"| HomeView["Home View<br/>(Clean Placeholder Container)"]
    BottomNav -->|"Tab: Discover"| DiscoverView["Discover View<br/>(Swipe Card Deck)"]
    BottomNav -->|"Tab: Matches"| MatchesView["Matches View<br/>(List of Mutual Matches)"]
    
    DiscoverView -->|"Mutual Like Event"| MatchModal["'It's a match!' Screen/Modal"]
    MatchModal -->|"Continue Swiping"| DiscoverView
    MatchModal -->|"View Matches"| MatchesView
    DiscoverView -->|"All Profiles Swiped"| EmptyState["Empty State<br/>('You're all caught up')"]
```

---

## 2. Swipe & Double-Blind Matching Flowchart
This chart details the end-to-end lifecycle of a profile card from initial retrieval to swipe resolution, mutual match detection, and local state transitions.

```mermaid
sequenceDiagram
    autonumber
    actor User as User (Client)
    participant UI as Discover View
    participant API as Backend (/api)
    participant DB as Persistence Layer (db.json)

    User->>UI: Opens Discover Tab
    UI->>API: GET /api/feed
    API->>DB: Read profiles & user's swipes
    DB-->>API: Profiles list + prior swipes
    Note over API: Filter out already swiped profiles.<br/>Strip 'hasLikedCurrentUser' to guarantee privacy!
    API-->>UI: 200 OK: PublicProfile[] (no incoming like flags)
    UI->>User: Renders top card in deck

    alt User Swipes Left (Pass)
        User->>UI: Swipes left or clicks 'Pass' (X)
        UI->>API: POST /api/swipe { targetProfileId, action: 'pass' }
        API->>DB: Record swipe (pass)
        API-->>UI: 200 OK: { matched: false }
        UI->>UI: Advance to next card
    else User Swipes Right (Like)
        User->>UI: Swipes right or clicks 'Like' (Heart)
        UI->>API: POST /api/swipe { targetProfileId, action: 'like' }
        API->>DB: Check if targetProfile hasLikedCurrentUser
        alt Target also liked User (Mutual Match)
            API->>DB: Record swipe (like) + Record match
            API-->>UI: 200 OK: { matched: true, match: { profile, createdAt } }
            UI->>User: Display "'It's a match!'" screen
        else Target has NOT liked User
            API->>DB: Record swipe (like)
            API-->>UI: 200 OK: { matched: false }
            UI->>UI: Advance silently to next card
        end
    end
```

---

## 3. Data & Privacy Boundary Diagram
This diagram illustrates the core promise of Coy: **Double-Blind Discovery**. The client NEVER receives information on whether another user has liked them until both users have independently swiped right.

```mermaid
flowchart LR
    subgraph Client ["Client Device (Browser)"]
        UIFeed["Feed Deck State"]
        NoSecret["No knowledge of incoming likes<br/>(Encrypted / Non-Existent in payload)"]
    end

    subgraph BackendBoundary ["Backend & Database Boundary (Zero Trust)"]
        FeedHandler["GET /api/feed Handler"]
        SwipeHandler["POST /api/swipe Handler"]
        Storage[("Persistent Storage<br/>(db.json)")]
    end

    Storage -->|"StoredProfile with<br/>hasLikedCurrentUser: true/false"| FeedHandler
    FeedHandler --x|"BLOCKED: Strips hasLikedCurrentUser"| UIFeed
    FeedHandler -->|"Sanitized PublicProfile[]<br/>(id, name, age, bio, city, photo, interests)"| UIFeed
    
    UIFeed -->|"User Swipes Right (like)"| SwipeHandler
    SwipeHandler -->|"Internal evaluation of mutual like"| Storage
    Storage -->|"Match record generated ONLY on mutual like"| SwipeHandler
    SwipeHandler -->|"Returns match payload ONLY after mutual like"| Client
```
