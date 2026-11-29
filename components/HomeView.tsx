'use client';

import React from 'react';
import { User, Phone, Share2, ShieldCheck } from 'lucide-react';

export const HomeView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-neutral-950 text-neutral-400 select-none">
      {/* Read-Only Demo Placeholder Card */}
      <div className="w-full max-w-xs bg-neutral-900 border border-neutral-800 rounded-2xl p-5 shadow-xl text-center space-y-4">
        {/* Placeholder Avatar */}
        <div className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-neutral-700 mx-auto flex items-center justify-center text-rose-500 shadow-md">
          <User size={30} />
        </div>

        {/* Demo Details */}
        <div>
          <div className="inline-flex items-center space-x-1 text-[11px] font-semibold text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20 mb-2">
            <ShieldCheck size={12} />
            <span>Profile Preview (Placeholder)</span>
          </div>
          <h3 className="text-lg font-bold text-white">Demo User</h3>
          <p className="text-xs text-neutral-400 flex items-center justify-center space-x-1.5 mt-1">
            <Phone size={12} className="text-neutral-400" />
            <span>+91 98765 43210</span>
          </p>
        </div>

        {/* Fake Invite Link Container (Read-Only) */}
        <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800/80 text-left">
          <span className="text-[10px] text-neutral-400 uppercase font-semibold tracking-wider block mb-1">
            Invite Link
          </span>
          <div className="flex items-center justify-between text-xs font-mono text-neutral-300 truncate">
            <span className="truncate">https://app.getcoy.com/i/demo123</span>
            <Share2 size={13} className="text-neutral-400 flex-shrink-0 ml-1.5" />
          </div>
        </div>

        {/* Assignment Spec Note */}
        <p className="text-[11px] text-neutral-400 leading-relaxed pt-1 border-t border-neutral-800/60">
          The Home tab is kept as a minimal placeholder container per assignment specifications. Core functionality is built in the <strong>Discover</strong> tab.
        </p>
      </div>
    </div>
  );
};
