'use client';

import React from 'react';

export const HomeView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-neutral-950 text-neutral-600">
      {/* Kept intentionally blank as specified in assignment requirements */}
      <div className="w-12 h-1 rounded-full bg-neutral-800/60 mb-2" />
      <span className="text-xs uppercase tracking-widest text-neutral-500 font-mono">
        Home
      </span>
    </div>
  );
};
