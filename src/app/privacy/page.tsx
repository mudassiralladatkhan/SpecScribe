'use client';

import React from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div>
            <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-slate-500 mt-2">Last updated: August 16, 2026</p>
          </div>

          <div className="space-y-6 text-sm text-slate-400 leading-relaxed">
            <p>
              At SpecScribe, we prioritize the confidentiality of patient data and medical records. This Privacy Policy details how we handle information in compliance with HIPAA and healthcare guidelines.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">1. Information We Collect</h2>
            <p>
              We collect clinician account credentials (name, clinic email, and practice profile) to verify licensing. We process ambient audio feeds strictly in real-time memory to generate SOAP summaries. We do not store raw soundwaves or audio transcripts permanently once note rendering concludes.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">2. HIPAA Data Integrity</h2>
            <p>
              Patient information processed by our integration API is architected around HIPAA Administrative Safeguards, with workflows designed to support BAA requirements for covered entities during clinical pilots and onboarding.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">3. Security Operations</h2>
            <p>
              We employ full AES-256 local database encryption and TLS 1.3 encrypted data transit pipelines. Access logs are archived to prevent unauthorized modifications to client records.
            </p>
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
