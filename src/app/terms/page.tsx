'use client';

import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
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
            <h1 className="text-3xl font-extrabold text-white">Terms of Service</h1>
            <p className="text-xs text-slate-500 mt-2">Last updated: August 16, 2026</p>
          </div>

          <div className="space-y-6 text-sm text-slate-400 leading-relaxed">
            <p>
              Welcome to SpecScribe. By using our ambient voice AI medical scribe and EHR sync application, you agree to comply with the terms detailed below.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">1. License and Scope</h2>
            <p>
              SpecScribe grants clinical licensees a limited, revocable, non-exclusive license to use the platform. Licensees must be certified healthcare practitioners.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">2. Clinician Responsibility</h2>
            <p>
              SpecScribe generates draft records. It is the sole responsibility of the clinician to review, edit, verify accuracy, and sign off on all SOAP notes and mapped ICD-11 diagnosis codes before pushing to EHR systems or submitting billing claims.
            </p>

            <h2 className="text-lg font-bold text-white mt-8">3. Patient Consent</h2>
            <p>
              Clinicians are responsible for obtaining appropriate verbal or written patient consent before activating ambient recording features in consultation rooms, in compliance with regional healthcare regulations.
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SpecScribe Inc. HIPAA Compliant Hosting.</p>
        </div>
      </footer>

    </div>
  );
}
