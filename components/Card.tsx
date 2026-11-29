'use client';

import React from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { PublicProfile } from '@/lib/db';

interface CardProps {
  profile: PublicProfile;
  onSwipe: (action: 'like' | 'pass') => void;
  isFront: boolean;
}

export const Card: React.FC<CardProps> = ({ profile, onSwipe, isFront }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, -20], [1, 0]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 90;
    const velocityThreshold = 400;

    if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      onSwipe('like');
    } else if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      onSwipe('pass');
    }
  };

  if (!isFront) {
    // Underneath card preview for depth
    return (
      <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl bg-neutral-900 border border-neutral-800 scale-95 translate-y-3 pointer-events-none opacity-60 transition-all">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photo}
          alt={profile.name}
          onError={(e) => {
            e.currentTarget.src = `https://api.dicebear.com/9.x/notionists/svg?seed=${profile.id}`;
          }}
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>
    );
  }

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
      className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl bg-neutral-900 border border-neutral-800 cursor-grab active:cursor-grabbing select-none"
    >
      {/* Background Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={profile.photo}
        alt={profile.name}
        onError={(e) => {
          e.currentTarget.src = `https://api.dicebear.com/9.x/notionists/svg?seed=${profile.id}`;
        }}
        draggable={false}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Gradient Overlay for readable text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

      {/* Dynamic Swipe Feedback Badges */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-8 left-8 border-4 border-emerald-400 bg-emerald-500/20 backdrop-blur-sm text-emerald-400 font-black tracking-widest text-2xl px-4 py-1.5 rounded-xl uppercase rotate-[-15deg] pointer-events-none shadow-lg"
      >
        LIKE
      </motion.div>

      <motion.div
        style={{ opacity: nopeOpacity }}
        className="absolute top-8 right-8 border-4 border-rose-500 bg-rose-500/20 backdrop-blur-sm text-rose-500 font-black tracking-widest text-2xl px-4 py-1.5 rounded-xl uppercase rotate-[15deg] pointer-events-none shadow-lg"
      >
        PASS
      </motion.div>

      {/* Profile Details */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white pointer-events-none">
        {/* Name & Age */}
        <div className="flex items-baseline space-x-3 mb-1">
          <h2 className="text-3xl font-extrabold tracking-tight drop-shadow-md">
            {profile.name}
          </h2>
          <span className="text-2xl font-light text-neutral-300 drop-shadow-md">
            {profile.age}
          </span>
        </div>

        {/* Location / College */}
        <div className="flex items-center text-sm font-medium text-neutral-300 mb-3 space-x-1.5 drop-shadow">
          <MapPin size={16} className="text-rose-400 flex-shrink-0" />
          <span>{profile.cityOrCollege}</span>
        </div>

        {/* Short Bio */}
        <p className="text-sm text-neutral-200 line-clamp-2 mb-4 leading-relaxed font-normal drop-shadow">
          {profile.bio}
        </p>

        {/* Interest Badges */}
        <div className="flex flex-wrap gap-1.5">
          {profile.interests.map((interest, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-xs font-medium bg-white/15 backdrop-blur-md text-white/90 px-2.5 py-1 rounded-full border border-white/10"
            >
              <Sparkles size={11} className="mr-1 text-rose-300" />
              {interest}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
