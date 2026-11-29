'use client';

import React, { useState, useEffect } from 'react';
import { HomeView } from '@/components/HomeView';
import { DiscoverDeck } from '@/components/DiscoverDeck';
import { MatchesView } from '@/components/MatchesView';
import { BottomNav, TabType } from '@/components/BottomNav';
import { MatchModal } from '@/components/MatchModal';
import { MatchRecord } from '@/lib/db';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('discover');
  const [matchesCount, setMatchesCount] = useState(0);
  const [activeMatch, setActiveMatch] = useState<MatchRecord | null>(null);

  // Sync matches count on load
  useEffect(() => {
    fetch('/api/matches')
      .then((res) => res.json())
      .then((data) => {
        if (data.matches && Array.isArray(data.matches)) {
          setMatchesCount(data.matches.length);
        }
      })
      .catch((err) => console.error('Failed to sync match count:', err));
  }, []);

  const handleMatchCreated = (newMatch: MatchRecord) => {
    setActiveMatch(newMatch);
    setMatchesCount((prev) => prev + 1);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative select-none">
      {/* Active Tab Screen */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {activeTab === 'home' && (
          <HomeView onGoToDiscover={() => setActiveTab('discover')} />
        )}

        {activeTab === 'discover' && (
          <DiscoverDeck
            onMatch={handleMatchCreated}
            onViewMatches={() => setActiveTab('matches')}
          />
        )}

        {activeTab === 'matches' && (
          <MatchesView
            onGoToDiscover={() => setActiveTab('discover')}
            onMatchesCountChange={setMatchesCount}
          />
        )}
      </main>

      {/* "It's a Match!" Celebration Overlay */}
      <MatchModal
        match={activeMatch}
        onClose={() => setActiveMatch(null)}
        onViewMatches={() => {
          setActiveMatch(null);
          setActiveTab('matches');
        }}
      />

      {/* Persistent Bottom Tab Bar */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        matchesCount={matchesCount}
      />
    </div>
  );
}
