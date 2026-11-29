'use client';

import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, RefreshCw, Flame, ChevronRight } from 'lucide-react';
import { MatchRecord } from '@/lib/db';
import { MatchDetailModal } from './MatchDetailModal';

interface MatchesViewProps {
  onGoToDiscover: () => void;
  onMatchesCountChange?: (count: number) => void;
}

export const MatchesView: React.FC<MatchesViewProps> = ({
  onGoToDiscover,
  onMatchesCountChange,
}) => {
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState<MatchRecord | null>(null);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/matches');
      const data = await res.json();
      const list = data.matches || [];
      setMatches(list);
      if (onMatchesCountChange) {
        onMatchesCountChange(list.length);
      }
    } catch (err) {
      console.error('Failed to load matches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-neutral-950 relative">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-neutral-800/80 bg-neutral-900/60 backdrop-blur-md">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
            <span>Matches</span>
            <span className="text-xs bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded-full font-semibold">
              {matches.length}
            </span>
          </h1>
          <p className="text-xs text-neutral-400 mt-0.5">
            Mutual connections on Coy (tap to view profile)
          </p>
        </div>
        <button
          onClick={fetchMatches}
          disabled={loading}
          aria-label="Refresh matches"
          className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading && matches.length === 0 ? (
          <div className="flex-1 h-full flex flex-col items-center justify-center p-8 text-center text-neutral-400">
            <RefreshCw size={28} className="animate-spin text-rose-400 mb-3" />
            <p className="text-sm">Loading matches...</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-neutral-800/80 border border-neutral-700/60 flex items-center justify-center mb-4 text-neutral-500">
              <Heart size={28} />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">No Matches Yet</h3>
            <p className="text-xs text-neutral-400 max-w-xs mb-6 leading-relaxed">
              When someone you like also likes you back, they will appear here. No one will ever know you liked them unless it is mutual!
            </p>
            <button
              onClick={onGoToDiscover}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-xs shadow-lg shadow-rose-500/20 hover:opacity-95 active:scale-95 transition-transform"
            >
              <Flame size={16} />
              <span>Start Swiping</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {matches.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMatch(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedMatch(item);
                  }
                }}
                className="flex items-center p-3 rounded-2xl bg-neutral-900 border border-neutral-800/80 hover:border-rose-500/40 hover:bg-neutral-850 active:scale-[0.98] transition-all shadow-sm cursor-pointer group"
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative border border-neutral-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.profile.photo}
                    alt={item.profile.name}
                    onError={(e) => {
                      e.currentTarget.src = `https://api.dicebear.com/9.x/notionists/svg?seed=${item.profile.id}`;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-neutral-900" />
                </div>

                {/* Details */}
                <div className="ml-3.5 flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-0.5">
                    <h4 className="text-sm font-bold text-white truncate group-hover:text-rose-400 transition-colors">
                      {item.profile.name}, {item.profile.age}
                    </h4>
                    <span className="text-[10px] text-neutral-400 flex-shrink-0">
                      {new Date(item.createdAt).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 truncate mb-1.5">
                    {item.profile.cityOrCollege}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {item.profile.interests.slice(0, 2).map((interest, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-md border border-neutral-700/50 flex items-center"
                      >
                        <Sparkles size={9} className="mr-1 text-rose-400" />
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="ml-2 text-neutral-600 group-hover:text-neutral-300 transition-colors flex-shrink-0">
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Match Detail Modal / Bottom Sheet */}
      <MatchDetailModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />
    </div>
  );
};
