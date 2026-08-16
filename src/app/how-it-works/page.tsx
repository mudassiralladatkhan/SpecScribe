'use client';

import React from 'react';
import Link from 'next/link';

export default function HowItWorksPage() {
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
          
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link 
              href="/trial" 
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full font-bold transition-all hover:scale-[1.02]"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Operational Workflow</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              How SpecScribe Works
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              From natural voice dialogue to structured clinical records in your EHR. Learn how SpecScribe automates your charting cycle.
            </p>
          </div>

          {/* Workflow Steps layout */}
          <div className="space-y-16 relative">
            {/* Center line decoration */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/30 via-emerald-500/30 to-slate-900 z-0 -translate-x-1/2" />

            {/* Step 1 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 md:text-right space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Phase 01</span>
                <h3 className="text-2xl font-extrabold text-white">Ambient Conversation Capture</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Start the session via any clinical device. SpecScribe captures the natural diagnostic conversation between you and your patient. There is no need for dictation macros or voice command structures.
                </p>
              </div>
              <div className="md:col-span-2 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-cyan-500/60 text-cyan-400 flex items-center justify-center font-bold text-sm glow-teal">
                  01
                </div>
              </div>
              <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                🎙️ Mic Sensitivity: Active <br />
                🔊 Input Signal: 48kHz Stereo <br />
                🛰️ Stream: Encrypted WebRTC WebSocket
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 md:order-3 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Phase 02</span>
                <h3 className="text-2xl font-extrabold text-white">Neural Voice Processing</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our custom multi-channel filter isolates clinician and patient voices. SpecScribe ignores background noises (such as keyboard typing, telephone rings, and crying children) to feed clean, isolated speech files to the transcription engine.
                </p>
              </div>
              <div className="md:col-span-2 md:order-2 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-emerald-500/60 text-emerald-400 flex items-center justify-center font-bold text-sm glow-emerald">
                  02
                </div>
              </div>
              <div className="md:col-span-5 md:order-1 p-4 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                ⚙️ Isolating speaker frequencies... <br />
                🔇 Typing clicks: -32dB (suppressed) <br />
                🔊 Audio gain: Normalized
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 md:text-right space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Phase 03</span>
                <h3 className="text-2xl font-extrabold text-white">Intelligent SOAP Structuring</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our specialized models structure the dialogue text into clinical SOAP format. The system filters out non-medical chat (e.g. discussions about weather or vacation) and formats the medical data into Subjective, Objective, Assessment, and Plan fields.
                </p>
              </div>
              <div className="md:col-span-2 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-cyan-500/60 text-cyan-400 flex items-center justify-center font-bold text-sm glow-teal">
                  03
                </div>
              </div>
              <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                📝 Mapping Subjective criteria... <br />
                📝 Structuring physical exam details... <br />
                🛡️ Output filtering complete
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 md:order-3 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Phase 04</span>
                <h3 className="text-2xl font-extrabold text-white">ICD-11 Ontology Matching</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The clinical terms and symptoms are instantly analyzed against the WHO ICD-11 database. SpecScribe highlights and maps correct diagnostic classification codes directly inside the note sidebar, ready for approval.
                </p>
              </div>
              <div className="md:col-span-2 md:order-2 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-emerald-500/60 text-emerald-400 flex items-center justify-center font-bold text-sm glow-emerald">
                  04
                </div>
              </div>
              <div className="md:col-span-5 md:order-1 p-4 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                🔍 Parsing text for clinical markers... <br />
                🏷️ Term: "Exertional chest discomfort" <br />
                🏷️ Map: ICD-11 Code I20.9 (99% confidence)
              </div>
            </div>

            {/* Step 5 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 md:text-right space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Phase 05</span>
                <h3 className="text-2xl font-extrabold text-white">Secure FHIR EHR Sync</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  With a single click, push the finalized SOAP record and billing codes directly to Epic, Cerner, AthenaHealth, or other platforms. No copy-pasting is required.
                </p>
              </div>
              <div className="md:col-span-2 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-cyan-500/60 text-cyan-400 flex items-center justify-center font-bold text-sm glow-teal">
                  05
                </div>
              </div>
              <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                🛰️ FHIR Endpoint: https://api.epic.ehr/v1/patient/visit <br />
                🔒 Signature: TLS 1.3 AES-256 <br />
                ✓ Response: HTTP 201 Created
              </div>
            </div>

          </div>

          {/* Call to Action */}
          <div className="mt-24 text-center">
            <Link 
              href="/demo" 
              className="inline-flex items-center justify-center px-8 py-4 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-full transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-cyan-950/40"
            >
              Book Technical Demo
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SpecScribe Inc. Safe & HIPAA Compliant.</p>
        </div>
      </footer>

    </div>
  );
}
