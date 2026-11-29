'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Sparkles, Heart } from 'lucide-react';
import { MatchRecord } from '@/lib/db';

interface MatchDetailModalProps {
  match: MatchRecord | null;
  onClose: () => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({
  match,
  onClose,
}) => {
  // Listen for Escape key to dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (match) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [match, onClose]);

  if (!match) return null;

  const profile = match.profile;
  const matchDateFormatted = new Date(match.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <AnimatePresence>
      <div className="absolute inset-0 z-50 flex flex-col justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          aria-label="Close match detail overlay"
        />

        {/* Modal / Bottom Sheet */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 260 }}
          className="relative bg-neutral-900 border-t border-neutral-800 rounded-t-3xl max-h-[90%] flex flex-col shadow-2xl z-10 overflow-hidden"
        >
          {/* Top Drag Handle & Close Button */}
          <div className="pt-3 pb-2 px-6 flex items-center justify-between border-b border-neutral-800/60 bg-neutral-900/90 sticky top-0 z-20">
            <div className="w-10 h-1 bg-neutral-700 rounded-full mx-auto absolute left-0 right-0 top-2" />
            <span className="text-xs font-semibold text-neutral-400 tracking-wide uppercase flex items-center space-x-1.5 pt-1">
              <Heart size={13} className="text-rose-500 fill-rose-500" />
              <span>Mutual Match</span>
            </span>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-full bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700 active:scale-90 transition-all ml-auto"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-5 space-y-5">
            {/* Large Photo */}
            <div className="w-full h-72 rounded-2xl overflow-hidden relative shadow-lg border border-neutral-800 bg-neutral-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo}
                alt={profile.name}
                onError={(e) => {
                  e.currentTarget.src = `https://api.dicebear.com/9.x/notionists/svg?seed=${profile.id}`;
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-baseline space-x-2">
                  <h2 className="text-2xl font-black drop-shadow-md">{profile.name}</h2>
                  <span className="text-xl font-light text-neutral-200 drop-shadow-md">{profile.age}</span>
                </div>
                <div className="flex items-center text-xs text-neutral-300 space-x-1 mt-0.5">
                  <MapPin size={13} className="text-rose-400" />
                  <span>{profile.cityOrCollege}</span>
                </div>
              </div>
            </div>

            {/* Match Date Pill */}
            <div className="flex items-center space-x-2 text-xs text-neutral-400 bg-neutral-950 px-3.5 py-2 rounded-xl border border-neutral-800/80">
              <Calendar size={14} className="text-rose-400 flex-shrink-0" />
              <span>Matched on <strong className="text-neutral-200 font-medium">{matchDateFormatted}</strong></span>
            </div>

            {/* Bio Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                About
              </h4>
              <p className="text-sm text-neutral-200 leading-relaxed bg-neutral-950/60 p-3.5 rounded-xl border border-neutral-800/60">
                {profile.bio}
              </p>
            </div>

            {/* Interests Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Interests & Passions
              </h4>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center text-xs font-medium bg-neutral-800 text-neutral-200 px-3 py-1.5 rounded-full border border-neutral-700/60"
                  >
                    <Sparkles size={11} className="mr-1.5 text-rose-400" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Read-Only Notice */}
            <div className="text-center pt-2 pb-1">
              <span className="text-[11px] text-neutral-400">
                Double-blind mutual connection on Coy
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
