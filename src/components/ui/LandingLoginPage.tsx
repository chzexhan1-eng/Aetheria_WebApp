import React, { useState } from 'react';
import { useAetheriaStore } from '../../lib/store';
import { Role } from '../../types';
import { Box, Lock, Mail, User as UserIcon, ArrowRight } from 'lucide-react';


interface LandingLoginPageProps {
  onLoginSuccess: () => void;
}

export const LandingLoginPage: React.FC<LandingLoginPageProps> = ({ onLoginSuccess }) => {
  const { setCurrentUser, showToast } = useAetheriaStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<Role>('BUYER');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newUser = {
        id: `user-${Date.now()}`,
        email,
        fullName: fullName || (email.split('@')[0] ? email.split('@')[0] : 'Explorer User'),
        role: role,
        avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
        createdAt: new Date().toISOString(),
      };

      setCurrentUser(newUser, `mock-jwt-token-${newUser.id}`);
      setIsSubmitting(false);
      showToast(`Welcome, ${newUser.fullName}! Logged in as ${newUser.role}.`);
      onLoginSuccess();
    }, 600);
  };

  // Quick Demo Login helper
  const handleQuickDemo = (demoRole: Role) => {
    const demoUser = {
      id: `user-demo-${demoRole.toLowerCase()}`,
      email: `${demoRole.toLowerCase()}@aetheria.realestate`,
      fullName: demoRole === 'SELLER' ? 'Elena Vance' : demoRole === 'AGENT' ? 'Marcus Sterling' : 'Alex Mercer',
      role: demoRole,
      avatarUrl: demoRole === 'SELLER'
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(demoUser, `mock-jwt-${demoUser.id}`);
    showToast(`Logged in as Demo ${demoRole}: ${demoUser.fullName}`);
    onLoginSuccess();
  };

  return (
    <div className="relative w-screen h-screen bg-[#090a0f] flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none font-sans">
      
      {/* Ambient Atmospheric Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Glassmorphic Auth Card */}
      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-slate-950/80 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.9)] text-slate-100">
        
        {/* Left Side: Brand Visual & Spatial Showcase */}
        <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-indigo-950/80 via-slate-950 to-slate-900 border-r border-white/10 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Box className="w-5 h-5 text-cyan-400 animate-pulse-glow" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-wider text-white font-mono">
                AETHERIA
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-white leading-tight mb-4">
              Enter the Next-Gen 3D Real Estate Marketplace
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Explore 3D architectural real estate visualizers in real-time. Buy, list, and interact with peer sellers across an immersive spatial canvas.
            </p>


          </div>

          {/* Quick Demo Access Bar */}
          <div className="relative z-10 mt-8 pt-4 border-t border-white/10">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Instant Quick Demo Access:
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleQuickDemo('BUYER')}
                className="py-2 px-1 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-[11px] font-medium text-slate-300 hover:text-white transition-all text-center"
              >
                As Buyer
              </button>
              <button
                onClick={() => handleQuickDemo('SELLER')}
                className="py-2 px-1 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/40 text-[11px] font-semibold text-indigo-300 hover:text-white transition-all text-center"
              >
                As Seller
              </button>
              <button
                onClick={() => handleQuickDemo('AGENT')}
                className="py-2 px-1 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-[11px] font-medium text-slate-300 hover:text-white transition-all text-center"
              >
                As Agent
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Form Inputs */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-white">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <div className="flex items-center bg-slate-900 border border-white/10 p-1 rounded-xl text-xs font-semibold">
                <button
                  onClick={() => setMode('login')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    mode === 'login' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setMode('register')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    mode === 'register' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Register
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="Elena Vance"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Account Role *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['BUYER', 'SELLER', 'AGENT'] as Role[]).map((r) => (
                        <button
                          type="button"
                          key={r}
                          onClick={() => setRole(r)}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                            role === r
                              ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                              : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="user@aetheria.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-400 text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <span>{isSubmitting ? 'Authenticating...' : mode === 'login' ? 'Sign In & Launch AETHERIA' : 'Create & Launch Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="md:hidden mt-6 pt-4 border-t border-white/10">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2">Or Quick Demo:</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleQuickDemo('BUYER')}
                className="py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300"
              >
                Demo Buyer
              </button>
              <button
                onClick={() => handleQuickDemo('SELLER')}
                className="py-1.5 rounded-lg bg-indigo-950 border border-indigo-500/40 text-xs text-indigo-300"
              >
                Demo Seller
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
