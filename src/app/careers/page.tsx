'use client';

import React from 'react';
import Link from 'next/link';

interface JobOpening {
  title: string;
  department: string;
  location: string;
  type: string;
}

const JOBS: JobOpening[] = [
  {
    title: 'Lead Machine Learning Engineer - Speech & Audio Processing',
    department: 'Engineering (Core AI)',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Full-time'
  },
  {
    title: 'Healthcare Integration Engineer - FHIR & Epic HL7 APIs',
    department: 'Engineering (Integrations)',
    location: 'Remote (US)',
    type: 'Full-time'
  },
  {
    title: 'Senior Frontend Engineer - Clinical Systems UI/UX',
    department: 'Engineering (Web Platform)',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Full-time'
  }
];

export default function CareersPage() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Join Us</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Build the Future of Clinical Charting
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              Work with elite researchers and software developers to eliminate clinical administrative fatigue globally.
            </p>
          </div>

          {/* Job listings */}
          <div className="space-y-4">
            {JOBS.map((job, index) => (
              <div 
                key={index}
                className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-slate-750 transition-colors"
              >
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-slate-550 uppercase tracking-widest">{job.department}</span>
                  <h3 className="text-base font-bold text-white">{job.title}</h3>
                  <p className="text-xs text-slate-400">{job.location} • {job.type}</p>
                </div>
                <div>
                  <Link 
                    href="/contact"
                    className="inline-block py-2 px-4 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-400 text-xs font-bold border border-cyan-500/20 transition-all text-center"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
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
