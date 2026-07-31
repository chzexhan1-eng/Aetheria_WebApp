import React, { useState } from 'react';
import { useAetheriaStore } from '../../lib/store';
import {
  Box,
  LayoutGrid,
  Sun,
  Sunrise,
  Moon,
  Search,
  User as UserIcon,
  LogOut,
  Building2,
  SunMedium,
} from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenDashboard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onOpenDashboard }) => {
  const {
    currentUser,
    logout,
    viewMode,
    setViewMode,
    lightingPreset,
    setLightingPreset,
    themeMode,
    toggleThemeMode,
    searchQuery,
    setSearchQuery,
    locationFilter,
    setLocationFilter,
    inquiries,
  } = useAetheriaStore();

  const sellerInquiriesCount = currentUser
    ? inquiries.filter((inq) => inq.property?.sellerId === currentUser.id).length
    : 0;

  const isLight = themeMode === 'light';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 pointer-events-auto">
      <div className={`max-w-7xl mx-auto flex items-center justify-between gap-4 p-3 rounded-2xl backdrop-blur-xl border transition-colors duration-300 ${
        isLight
          ? 'bg-white/80 border-slate-200 shadow-xl text-slate-800'
          : 'bg-slate-950/70 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-slate-100'
      }`}>
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className={`w-full h-full rounded-[10px] flex items-center justify-center ${isLight ? 'bg-white' : 'bg-slate-950'}`}>
              <Box className="w-5 h-5 text-indigo-600 animate-pulse-glow" />
            </div>
          </div>
          <div>
            <span className={`text-xl font-bold tracking-wider font-mono ${
              isLight ? 'text-slate-900' : 'bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-300'
            }`}>
              AETHERIA
            </span>
            <span className="hidden sm:block text-[10px] text-indigo-500 font-semibold tracking-widest uppercase">
              Spatial P2P Marketplace
            </span>
          </div>
        </div>

        {/* Search & Location Bar */}
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search properties, luxury villas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full border rounded-xl pl-9 pr-4 py-2 text-sm transition-all focus:outline-none focus:border-indigo-500 ${
                isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-400'
                  : 'bg-slate-900/80 border-white/10 text-slate-100 placeholder-slate-400'
              }`}
            />
          </div>
          <input
            type="text"
            placeholder="Location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className={`w-32 border rounded-xl px-3 py-2 text-sm transition-all focus:outline-none focus:border-indigo-500 ${
              isLight
                ? 'bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-400'
                : 'bg-slate-900/80 border-white/10 text-slate-100 placeholder-slate-400'
            }`}
          />
        </div>

        {/* Controls: Theme Mode, Lighting, View Mode, Auth */}
        <div className="flex items-center gap-3">
          
          {/* Dark / Light Theme Toggle Button */}
          <button
            onClick={toggleThemeMode}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
              isLight
                ? 'bg-slate-100 border-slate-300 text-amber-600 hover:bg-slate-200'
                : 'bg-slate-900 border-white/10 text-indigo-400 hover:bg-slate-800'
            }`}
          >
            {isLight ? <SunMedium className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden sm:inline">{isLight ? 'Light' : 'Dark'}</span>
          </button>

          {/* 3D Lighting Presets */}
          <div className={`flex items-center border rounded-xl p-1 gap-1 ${isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900/90 border-white/10'}`}>
            <button
              onClick={() => setLightingPreset('day')}
              title="Day Light"
              className={`p-1.5 rounded-lg transition-all ${
                lightingPreset === 'day' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-indigo-500'
              }`}
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLightingPreset('golden')}
              title="Golden Hour"
              className={`p-1.5 rounded-lg transition-all ${
                lightingPreset === 'golden' ? 'bg-amber-500 text-white shadow-md' : 'text-slate-400 hover:text-amber-500'
              }`}
            >
              <Sunrise className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLightingPreset('night')}
              title="Night Mode"
              className={`p-1.5 rounded-lg transition-all ${
                lightingPreset === 'night' ? 'bg-indigo-900 text-cyan-300 shadow-md' : 'text-slate-400 hover:text-indigo-500'
              }`}
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          {/* View Switcher: 3D Spatial Canvas vs Grid View */}
          <div className={`flex items-center border rounded-xl p-1 gap-1 ${isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900/90 border-white/10'}`}>
            <button
              onClick={() => setViewMode('3d')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === '3d'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              <Box className="w-4 h-4" />
              <span className="hidden sm:inline">3D Spatial</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>

          {/* Auth / Dashboard Controls */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenDashboard}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  isLight
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                    : 'bg-slate-900 border-indigo-500/30 text-indigo-300 hover:bg-slate-800'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span className="hidden md:inline">
                  {currentUser.role === 'SELLER' || currentUser.role === 'AGENT' ? 'Seller Hub' : 'Dashboard'}
                </span>
                {sellerInquiriesCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
                    {sellerInquiriesCount}
                  </span>
                )}
              </button>

              <div className={`flex items-center gap-2 pl-2 border-l ${isLight ? 'border-slate-300' : 'border-white/10'}`}>
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt={currentUser.fullName}
                  className="w-8 h-8 rounded-full border border-indigo-500 object-cover"
                />
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium ${isLight ? 'text-slate-700 hover:text-slate-900' : 'text-slate-300 hover:text-white'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all"
              >
                Get Started
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
