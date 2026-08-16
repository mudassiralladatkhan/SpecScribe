'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all clinical credentials.');
      return;
    }
    setError('');
    setLoading(true);
    // Simulate login redirecting to dashboard
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans antialiased items-center justify-center relative overflow-hidden px-4">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-950/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />

      <div className="w-full max-w-md relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl shadow-slate-950/80 glow-teal">
        <div className="relative bg-slate-900/90 rounded-2xl p-8 backdrop-blur-xl border border-slate-800">
          
          {/* Logo */}
          <div className="flex flex-col items-center gap-3 mb-8 text-center">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px]">
                <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                  <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                SpecScribe
              </span>
            </Link>
            <p className="text-xs text-slate-400 mt-2">Clinician Portal Secure Access</p>
          </div>

          <h2 className="text-2xl font-bold text-center text-white mb-6">Welcome Back</h2>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-950/50 border border-red-500/30 text-xs text-red-400">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Work Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.name@practice.com"
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <Link href="/forgot-password" id="forgot-password-link" className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-lg pl-4 pr-10 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500/30 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-xs text-slate-400">
                Remember this clinic device for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              id="login-submit"
              className="w-full py-3.5 px-4 rounded-lg font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-cyan-950/50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authorizing...
                </>
              ) : (
                'Access Account'
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500">
            Don't have an active license?{' '}
            <Link href="/trial" className="text-cyan-400 hover:text-cyan-300 hover:underline font-bold">
              Start 14-Day Free Trial
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
              🛡️ HIPAA Compliant AES-256 Session
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
