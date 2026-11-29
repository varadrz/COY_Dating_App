'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, RefreshCw, Compass, RotateCcw } from 'lucide-react';
import { Card } from './Card';
import { PublicProfile, MatchRecord } from '@/lib/db';

interface DiscoverDeckProps {
  onMatch: (match: MatchRecord) => void;
  onViewMatches: () => void;
}

export const DiscoverDeck: React.FC<DiscoverDeckProps> = ({
  onMatch,
  onViewMatches,
}) => {
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [isSwiping, setIsSwiping] = useState(false);

  const fetchFeed = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/feed');
      if (!res.ok) throw new Error('Failed to fetch profiles');
      const data = await res.json();
      setProfiles(data.profiles || []);
      setCurrentIndex(0);
    } catch (err: unknown) {
      console.error(err);
      setError('Unable to load discovery feed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  const handleSwipe = async (action: 'like' | 'pass') => {
    if (!currentProfile || isSwiping) return;

    setIsSwiping(true);
    setSwipeDirection(action === 'like' ? 'right' : 'left');

    const targetProfileId = currentProfile.id;

    try {
      const response = await fetch('/api/swipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetProfileId, action }),
      });

      const data = await response.json();

      // Wait for fly-out transition before updating index
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setSwipeDirection(null);
        setIsSwiping(false);

        if (data.matched && data.match) {
          onMatch(data.match);
        }
      }, 260);
    } catch (err) {
      console.error('Swipe recording error:', err);
      setIsSwiping(false);
      setSwipeDirection(null);
    }
  };

  const handleResetData = async () => {
    try {
      setLoading(true);
      // Optional convenience trigger to reload fresh feed
      const res = await fetch('/api/feed');
      const data = await res.json();
      setProfiles(data.profiles || []);
      setCurrentIndex(0);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-neutral-950 text-neutral-400">
        <div className="relative mb-4">
          <div className="w-16 h-16 rounded-full border-4 border-rose-500/20 border-t-rose-500 animate-spin" />
          <Compass className="absolute inset-0 m-auto text-rose-500 animate-pulse" size={24} />
        </div>
        <p className="text-sm font-medium text-neutral-300">Finding people nearby...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-neutral-950 text-center">
        <p className="text-sm text-rose-400 mb-4">{error}</p>
        <button
          onClick={fetchFeed}
          className="px-5 py-2.5 rounded-full bg-neutral-800 text-white text-xs font-semibold hover:bg-neutral-700 active:scale-95 transition-all flex items-center space-x-2"
        >
          <RefreshCw size={14} />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const isExhausted = !currentProfile || currentIndex >= profiles.length;

  if (isExhausted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-neutral-950">
        {/* Radar Wave Empty State Animation */}
        <div className="relative mb-6 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-rose-500/10 animate-ping absolute" />
          <div className="w-20 h-20 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-rose-500 shadow-xl z-10">
            <Compass size={36} />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
          You&apos;re All Caught Up
        </h3>
        <p className="text-xs text-neutral-400 max-w-xs mb-8 leading-relaxed">
          You have swiped through all available profiles for now. Check your mutual matches or return later for more members.
        </p>

        <div className="flex flex-col space-y-3 w-full max-w-xs">
          <button
            onClick={onViewMatches}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-xs shadow-lg shadow-rose-500/30 hover:opacity-95 active:scale-95 transition-transform"
          >
            View My Matches
          </button>

          <button
            onClick={fetchFeed}
            className="w-full py-3 px-6 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 font-medium text-xs hover:text-white hover:bg-neutral-800 active:scale-95 transition-all flex items-center justify-center space-x-1.5"
          >
            <RotateCcw size={13} />
            <span>Refresh Feed</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-neutral-950 p-4">
      {/* Top App Header */}
      <div className="flex items-center justify-between pb-3 px-2">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400">
            COY
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded-full border border-neutral-800">
            Discover
          </span>
        </div>
        <div className="text-xs text-neutral-500 font-mono">
          {currentIndex + 1} / {profiles.length}
        </div>
      </div>

      {/* Card Deck Viewport */}
      <div className="flex-1 relative w-full my-1">
        {nextProfile && (
          <Card
            key={nextProfile.id}
            profile={nextProfile}
            onSwipe={() => {}}
            isFront={false}
          />
        )}

        <AnimatePresence>
          {currentProfile && (
            <motion.div
              key={currentProfile.id}
              className="absolute inset-0"
              animate={
                swipeDirection === 'right'
                  ? { x: 500, rotate: 25, opacity: 0 }
                  : swipeDirection === 'left'
                  ? { x: -500, rotate: -25, opacity: 0 }
                  : { x: 0, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <Card
                profile={currentProfile}
                onSwipe={handleSwipe}
                isFront={true}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Controls (Desktop / Touch Buttons) */}
      <div className="h-20 flex items-center justify-center space-x-8 pt-2 pb-1">
        {/* Pass Button */}
        <button
          onClick={() => handleSwipe('pass')}
          disabled={isSwiping}
          aria-label="Pass Profile"
          className="w-14 h-14 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-rose-500 hover:border-rose-500/50 hover:bg-neutral-800 active:scale-90 transition-all shadow-lg"
        >
          <X size={26} strokeWidth={2.5} />
        </button>

        {/* Like Button */}
        <button
          onClick={() => handleSwipe('like')}
          disabled={isSwiping}
          aria-label="Like Profile"
          className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-rose-500/40 hover:opacity-95 active:scale-90 transition-all"
        >
          <Heart size={30} className="fill-white" />
        </button>
      </div>
    </div>
  );
};
