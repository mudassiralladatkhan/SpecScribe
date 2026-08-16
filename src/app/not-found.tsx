'use client';

import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans antialiased items-center justify-center relative overflow-hidden px-4">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-950/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-md w-full text-center space-y-6">
        {/* Broken Pulse Graphic */}
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-slate-900 border border-slate-800 mx-auto shadow-2xl glow-teal">
          <svg className="w-12 h-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Flatlining / Broken pulse */}
            <path d="M2 12H7L9 16L12 8L14 14L15 12H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40"/>
            <path d="M12 4L12 20M4 12L20 12" stroke="red" strokeWidth="2" strokeLinecap="round" className="animate-pulse"/>
          </svg>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">404 - Record Not Found</h1>
          <p className="text-xs uppercase font-bold text-red-400 tracking-widest">Diagnostic Error Code: ERR_404_PAGE_MISSING</p>
          <p className="text-slate-400 text-sm leading-relaxed pt-2">
            The clinical route or patient directory record you are looking for has been moved, archived, or does not exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link 
            href="/" 
            className="px-6 py-3 rounded-full text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all font-bold"
          >
            Return to Home
          </Link>
          <Link 
            href="/contact" 
            className="px-6 py-3 rounded-full text-xs font-semibold text-slate-400 bg-slate-900 hover:bg-slate-850 border border-slate-800 transition-all"
          >
            Contact Systems Admin
          </Link>
        </div>

        <div className="pt-6 border-t border-slate-900 text-[10px] text-slate-500 font-mono">
          EHR Request Ref: RID-0921-X4
        </div>
      </div>
    </div>
  );
}
