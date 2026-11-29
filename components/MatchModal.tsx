'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, MessageCircleHeart } from 'lucide-react';
import { MatchRecord } from '@/lib/db';

interface MatchModalProps {
  match: MatchRecord | null;
  onClose: () => void;
  onViewMatches: () => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({
  match,
  onClose,
  onViewMatches,
}) => {
  if (!match) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 bg-black/95 backdrop-blur-xl"
      >
        {/* Floating Sparkles & Heart Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
          className="relative mb-6"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-500/40">
            <Heart size={44} className="text-white fill-white" />
          </div>
          <Sparkles
            size={28}
            className="text-amber-300 absolute -top-2 -right-2 animate-bounce"
          />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-amber-200 mb-2 text-center"
        >
          It&apos;s a Match!
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-neutral-300 text-center text-sm mb-8 px-4 font-normal"
        >
          You and <span className="font-semibold text-white">{match.profile.name}</span> liked each other.
        </motion.p>

        {/* Matched Profile Avatar */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="relative mb-10"
        >
          <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-rose-500 shadow-2xl shadow-rose-500/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={match.profile.photo}
              alt={match.profile.name}
              onError={(e) => {
                e.currentTarget.src = `https://api.dicebear.com/9.x/notionists/svg?seed=${match.profile.id}`;
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-rose-600 text-white rounded-full p-2 border-2 border-neutral-900 shadow-md">
            <MessageCircleHeart size={20} />
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="w-full space-y-3 max-w-xs"
        >
          <button
            onClick={() => {
              onClose();
              onViewMatches();
            }}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-rose-500/30 hover:opacity-95 active:scale-95 transition-transform"
          >
            View Matches
          </button>

          <button
            onClick={onClose}
            className="w-full py-3 px-6 rounded-full bg-neutral-800 text-neutral-300 font-medium text-sm hover:bg-neutral-700 active:scale-95 transition-transform"
          >
            Keep Swiping
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
