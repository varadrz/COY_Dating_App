'use client';

import React from 'react';
import { Home, Flame, Heart } from 'lucide-react';

export type TabType = 'home' | 'discover' | 'matches';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  matchesCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  matchesCount,
}) => {
  return (
    <nav className="h-16 bg-neutral-900/90 backdrop-blur-md border-t border-neutral-800/80 px-6 flex items-center justify-around z-20">
      {/* Home Tab (Blank Placeholder) */}
      <button
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
          activeTab === 'home' ? 'text-rose-500' : 'text-neutral-400 hover:text-neutral-300'
        }`}
        aria-label="Home Tab"
      >
        <Home size={22} />
        <span className="text-[10px] font-medium mt-1">Home</span>
      </button>

      {/* Discover Tab (Core Swipe Feature) */}
      <button
        onClick={() => onChangeTab('discover')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors relative ${
          activeTab === 'discover' ? 'text-rose-500' : 'text-neutral-400 hover:text-neutral-300'
        }`}
        aria-label="Discover Tab"
      >
        <div className="relative">
          <Flame size={24} />
          {activeTab === 'discover' && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          )}
        </div>
        <span className="text-[10px] font-semibold mt-1">Discover</span>
      </button>

      {/* Matches Tab */}
      <button
        onClick={() => onChangeTab('matches')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors relative ${
          activeTab === 'matches' ? 'text-rose-500' : 'text-neutral-400 hover:text-neutral-300'
        }`}
        aria-label="Matches Tab"
      >
        <div className="relative">
          <Heart size={22} className={activeTab === 'matches' ? 'fill-rose-500' : ''} />
          {matchesCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center border-2 border-neutral-900 shadow-sm">
              {matchesCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium mt-1">Matches</span>
      </button>
    </nav>
  );
};
