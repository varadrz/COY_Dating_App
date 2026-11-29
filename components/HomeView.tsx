'use client';

import React, { useState, useEffect } from 'react';
import { User, Phone, Mail, Copy, Check, ArrowRight, Shield } from 'lucide-react';

interface HomeViewProps {
  onGoToDiscover?: () => void;
}

interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Demo User',
  phone: '+91 98765 43210',
  email: '',
};

const STORAGE_KEY = 'coy_user_profile';
const INVITE_LINK = 'https://app.getcoy.com/i/demo123';

export const HomeView: React.FC<HomeViewProps> = ({ onGoToDiscover }) => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [editingField, setEditingField] = useState<'name' | 'phone' | 'email' | null>(null);
  const [tempValue, setTempValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saveSuccessField, setSaveSuccessField] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProfile({
          name: parsed.name || DEFAULT_PROFILE.name,
          phone: parsed.phone || DEFAULT_PROFILE.phone,
          email: parsed.email || '',
        });
      }
    } catch (e) {
      console.warn('Failed to read profile from localStorage:', e);
    }
  }, []);

  const handleStartEdit = (field: 'name' | 'phone' | 'email') => {
    setEditingField(field);
    setTempValue(profile[field]);
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setTempValue('');
    setError(null);
  };

  const handleSave = (field: 'name' | 'phone' | 'email') => {
    const trimmed = tempValue.trim();

    if (field === 'name') {
      if (!trimmed) {
        setError('First name cannot be empty');
        return;
      }
    } else if (field === 'phone') {
      if (!trimmed) {
        setError('Phone number cannot be empty');
        return;
      }
    } else if (field === 'email') {
      if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        setError('Please enter a valid email address');
        return;
      }
    }

    const updated: UserProfile = {
      ...profile,
      [field]: trimmed,
    };

    setProfile(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save profile to localStorage:', e);
    }

    setEditingField(null);
    setError(null);
    setSaveSuccessField(field);
    setTimeout(() => {
      setSaveSuccessField(null);
    }, 2000);
  };

  const handleCopyInvite = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(INVITE_LINK);
      } else {
        // Fallback for older browsers
        const input = document.createElement('input');
        input.value = INVITE_LINK;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy invite link:', err);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-neutral-950">
      {/* 1. Top Header Matching Coy Discover */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-neutral-800/80 bg-neutral-900/60 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400">
            COY
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded-full border border-neutral-800">
            Home
          </span>
        </div>
        <div className="flex items-center text-xs text-neutral-400 font-medium">
          <Shield size={13} className="text-emerald-400 mr-1" />
          <span>Double-blind</span>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Profile Avatar Header */}
        <div className="flex flex-col items-center pt-2 pb-1">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 border-2 border-neutral-700 flex items-center justify-center text-rose-400 shadow-xl relative mb-3">
            <User size={38} />
            <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-rose-500 border-2 border-neutral-900 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">✓</span>
            </div>
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            {profile.name}
          </h2>
          <p className="text-xs text-neutral-400 mt-0.5">
            Your personal discovery account
          </p>
        </div>

        {/* 2 & 3. Editable Profile Fields Card */}
        <div className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-800/60 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Account Details
            </span>
            <span className="text-[10px] text-neutral-400">
              Saved locally
            </span>
          </div>

          {/* First Name Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-400 flex items-center space-x-1.5">
                <User size={13} className="text-rose-400" />
                <span>First Name</span>
              </label>
              {saveSuccessField === 'name' ? (
                <span className="text-[11px] font-medium text-emerald-400 flex items-center space-x-1">
                  <Check size={12} />
                  <span>Saved</span>
                </span>
              ) : editingField !== 'name' ? (
                <button
                  onClick={() => handleStartEdit('name')}
                  className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  Change
                </button>
              ) : null}
            </div>

            {editingField === 'name' ? (
              <div className="space-y-2 pt-1">
                <input
                  type="text"
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  autoFocus
                  placeholder="Enter your first name"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500 transition-colors"
                />
                {error && <p className="text-[11px] text-rose-400">{error}</p>}
                <div className="flex items-center space-x-2 justify-end">
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSave('name')}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm font-semibold text-white pl-4">
                {profile.name}
              </p>
            )}
          </div>

          <div className="border-t border-neutral-800/40" />

          {/* Phone Number Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-400 flex items-center space-x-1.5">
                <Phone size={13} className="text-rose-400" />
                <span>Phone Number</span>
              </label>
              {saveSuccessField === 'phone' ? (
                <span className="text-[11px] font-medium text-emerald-400 flex items-center space-x-1">
                  <Check size={12} />
                  <span>Saved</span>
                </span>
              ) : editingField !== 'phone' ? (
                <button
                  onClick={() => handleStartEdit('phone')}
                  className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  Change
                </button>
              ) : null}
            </div>

            {editingField === 'phone' ? (
              <div className="space-y-2 pt-1">
                <input
                  type="text"
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  autoFocus
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500 transition-colors"
                />
                {error && <p className="text-[11px] text-rose-400">{error}</p>}
                <div className="flex items-center space-x-2 justify-end">
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSave('phone')}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm font-semibold text-white pl-4 font-mono">
                {profile.phone}
              </p>
            )}
          </div>

          <div className="border-t border-neutral-800/40" />

          {/* Email Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-400 flex items-center space-x-1.5">
                <Mail size={13} className="text-rose-400" />
                <span>Email Address</span>
              </label>
              {saveSuccessField === 'email' ? (
                <span className="text-[11px] font-medium text-emerald-400 flex items-center space-x-1">
                  <Check size={12} />
                  <span>Saved</span>
                </span>
              ) : editingField !== 'email' ? (
                <button
                  onClick={() => handleStartEdit('email')}
                  className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  {profile.email ? 'Change' : 'Add'}
                </button>
              ) : null}
            </div>

            {editingField === 'email' ? (
              <div className="space-y-2 pt-1">
                <input
                  type="email"
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  autoFocus
                  placeholder="name@example.com"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500 transition-colors"
                />
                {error && <p className="text-[11px] text-rose-400">{error}</p>}
                <div className="flex items-center space-x-2 justify-end">
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSave('email')}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : profile.email ? (
              <p className="text-sm font-semibold text-white pl-4">
                {profile.email}
              </p>
            ) : (
              <p className="text-xs text-neutral-400 italic pl-4 leading-relaxed">
                Add it so people who only have your email can find you.
              </p>
            )}
          </div>
        </div>

        {/* 4. Interactive Invite Link Container */}
        <div className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Personal Invite Link
            </span>
            <span className="text-[10px] text-neutral-400">Share anywhere</span>
          </div>

          <div className="flex items-center justify-between bg-neutral-950 px-3.5 py-2.5 rounded-xl border border-neutral-800/80">
            <span className="text-xs font-mono text-neutral-300 truncate mr-2 select-all">
              {INVITE_LINK}
            </span>
            <button
              onClick={handleCopyInvite}
              className={`flex-shrink-0 inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-neutral-800 text-neutral-200 hover:text-white hover:bg-neutral-700 active:scale-95'
              }`}
            >
              {copied ? (
                <>
                  <Check size={12} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-neutral-400 leading-relaxed px-1">
            Friends who join via your invite automatically skip the waiting list.
          </p>
        </div>

        {/* Primary CTA: Explore Discover */}
        {onGoToDiscover && (
          <div className="pt-2 pb-4">
            <button
              onClick={onGoToDiscover}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 hover:opacity-95 active:scale-95 transition-transform flex items-center justify-center space-x-2"
            >
              <span>Explore Discover</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
