'use client';

import React from 'react';
import Link from 'next/link';

export default function SecurityPage() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Technical Safeguards</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              HIPAA-Aligned Security Architecture
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              SpecScribe is designed specifically to meet the strict technical administrative requirements of modern healthcare providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <span className="text-lg">🔒</span>
              <h3 className="text-base font-bold text-white">AES-256 Encryption at Rest</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                All patient identifiers, generated SOAP notes, and database records are encrypted with local AES-256 blocks. Keys are managed dynamically with envelope encryption.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <span className="text-lg">🛰️</span>
              <h3 className="text-base font-bold text-white">TLS 1.3 Encryption in Transit</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Acoustic streams and API transmissions utilize TLS 1.3 connections natively. We reject non-encrypted HTTP protocols automatically at the load balancer.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <span className="text-lg">🚫</span>
              <h3 className="text-base font-bold text-white">Zero Persistence Policy</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Once the audio stream concludes and the clinical note structures, our system deletes the acoustic file from memory instantly. We do not store raw recordings.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <span className="text-lg">📜</span>
              <h3 className="text-base font-bold text-white">BAA-Ready Pilot Workflows</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our architecture and data-handling controls are designed to support Business Associate Agreements (BAAs) as clinics move from pilot evaluation into production.
              </p>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold text-white">Security & Safeguards Checklist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> HIPAA-aligned encryption & transient audio design
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> Zero-persistence audio & least-privilege access controls
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> Single Sign-On (SSO) & SAML support
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> Full audit logs for note exports
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> Penetration tested quarterly
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> Automated database replication
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SpecScribe. HIPAA-Aligned Architecture.</p>
        </div>
      </footer>

    </div>
  );
}
