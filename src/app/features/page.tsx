'use client';

import React from 'react';
import Link from 'next/link';

export default function FeaturesPage() {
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
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Deep Tech Breakdown</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              SpecScribe Advanced Scribe Capabilities
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              Explore the advanced proprietary voice AI models, neural filtering networks, and healthcare integrations driving SpecScribe.
            </p>
          </div>

          <div className="space-y-24">
            
            {/* Feature 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2.5 py-1 rounded inline-block">
                  Proprietary Models
                </div>
                <h2 className="text-3xl font-extrabold text-white">Niche Specialty Vocabulary Models</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Unlike general medical models that hallucinate terms in orthopedics, cardiology, or dermatology, SpecScribe employs sub-specialty fine-tuned models. We train each model on millions of specialty consultation transcriptions.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Precise dermatological lesion descriptions and scales.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Deep understanding of cardiac murmur grades and ECG vectors.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Pediatric immunization and developmental milestone tracking.
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl glow-teal relative overflow-hidden">
                <div className="h-48 w-full bg-slate-950/80 rounded-xl p-4 flex flex-col gap-3 font-mono text-[10px] text-cyan-400">
                  <p className="text-slate-500">// Specialized Dictionary Loaded...</p>
                  <p><span className="text-slate-200">Term:</span> "Erythematous plaque" → <span className="text-emerald-400">Validated [Derm]</span></p>
                  <p><span className="text-slate-200">Term:</span> "Holosystolic murmur" → <span className="text-emerald-400">Validated [Cardio]</span></p>
                  <p><span className="text-slate-200">Term:</span> "Pharyngeal injection" → <span className="text-emerald-400">Validated [Ped]</span></p>
                  <div className="border-t border-slate-800 pt-2 text-[9px] text-slate-500">
                    Confidence: 99.86% | Hallucination rate: &lt; 0.04%
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
              <div className="md:order-2 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-1 rounded inline-block">
                  Neural Filtration
                </div>
                <h2 className="text-3xl font-extrabold text-white">Ambient Noise & Fluff Filtering</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Clinical environments are noisy. Children crying, computer typing clicks, and diagnostic equipment hums are filtered natively. SpecScribe isolates physician and patient vocal frequencies and filters fluff chatter.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span> Multi-speaker diarization isolates doctor and patient.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span> Filters "small talk" unrelated to clinical symptoms.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span> Dynamic noise profiling adjusts to ambient clinic acoustics.
                  </li>
                </ul>
              </div>
              <div className="md:order-1 p-6 bg-slate-900 border border-slate-800 rounded-2xl glow-emerald">
                <div className="h-48 w-full bg-slate-950/80 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] text-slate-400">
                  <div>
                    <p className="text-slate-500">// Speaker Diarization Stream</p>
                    <p className="mt-2 text-cyan-400"><span className="font-bold text-white">[SPK-1, MD]:</span> "Let's check your lungs."</p>
                    <p className="text-emerald-400"><span className="font-bold text-white">[SPK-2, PT]:</span> "Okay, they have been heavy."</p>
                    <p className="text-slate-650 italic"><span className="font-bold text-slate-500">[FILTERED NOISE]:</span> *Keyboard clacking 45dB*</p>
                  </div>
                  <div className="border-t border-slate-800 pt-2 text-[9px] text-slate-500">
                    Acoustic isolation status: Optimal
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2.5 py-1 rounded inline-block">
                  Automated Billing
                </div>
                <h2 className="text-3xl font-extrabold text-white">Native ICD-11 Mapping</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  SpecScribe directly parses clinical transcripts to map diagnosed conditions to standard diagnostic codes. Avoid billing delays caused by coding inaccuracies.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Continuous mapping to updated ICD-11 criteria.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Cross-links procedures with billing categories natively.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">✓</span> Reduces claim feedback cycles from weeks to hours.
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl glow-teal">
                <div className="h-48 w-full bg-slate-950/80 rounded-xl p-4 flex flex-col gap-2.5 text-xs text-slate-300">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Auto ICD-11 Matches:</span>
                  <div className="p-2 rounded bg-teal-950/40 border border-teal-500/20 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-teal-400 font-bold">EK30.0</span>
                    <span className="text-slate-300">Atopic Dermatitis</span>
                    <span className="text-slate-500">Matches: "dry red rash"</span>
                  </div>
                  <div className="p-2 rounded bg-teal-950/40 border border-teal-500/20 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-teal-400 font-bold">1D30</span>
                    <span className="text-slate-300">Pruritus</span>
                    <span className="text-slate-500">Matches: "itchy skin"</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* CTA Panel */}
          <div className="mt-24 p-8 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-800 text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">Experience Clinician Charting Freedom</h3>
            <p className="text-slate-400 text-xs max-w-xl mx-auto">
              Eliminate daily manual data inputs. Build notes instantly, tag correct diagnostics, and sync directly to your health record suite.
            </p>
            <Link 
              href="/trial" 
              id="features-cta-trial"
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-full transition-all duration-300 hover:scale-[1.02] shadow-md shadow-cyan-950/40"
            >
              Start Free Trial
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SpecScribe Inc. HIPAA Compliant Cloud.</p>
        </div>
      </footer>

    </div>
  );
}
