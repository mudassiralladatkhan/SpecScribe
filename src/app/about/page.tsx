'use client';

import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden">
      
      {/* Mini header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px]">
              <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">SpecScribe</span>
          </Link>
          <Link href="/login" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors">
            Sign In
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Our Mission</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Combating Medical Burnout Through Ambient Voice AI
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              SpecScribe was founded by clinicians and systems engineers frustrated by the administrative burdens of electronic health record logging.
            </p>
          </div>

          {/* Core values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <h3 className="text-lg font-bold text-white">Focus on Patients First</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                By taking note-taking out of the clinical equation, we help doctors focus entirely on face-to-face patient interactions, improving diagnostics.
              </p>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <h3 className="text-lg font-bold text-white">Specialty Fine-Tuning</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We believe generic medical AI fails specialists. We build models fine-tuned to capture cardiology, dermatology, and pediatric nuances.
              </p>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <h3 className="text-lg font-bold text-white">Technical Excellence</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Security and integrations are key. We deliver FHIR API synchronization platforms with enterprise security structures natively.
              </p>
            </div>
          </div>

          {/* Metrics */}
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-black text-cyan-400">1.2M+</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Visits Charted</p>
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-400">2 Hours</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Saved Daily Per Doctor</p>
            </div>
            <div>
              <p className="text-3xl font-black text-cyan-400">99.2%</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Coding Accuracy</p>
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-400">100%</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">HIPAA-Aligned Architecture</p>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SpecScribe. HIPAA-Aligned Hosting.</p>
        </div>
      </footer>

    </div>
  );
}
