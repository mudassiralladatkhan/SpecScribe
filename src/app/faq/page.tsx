'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FaqItem {
  q: string;
  a: string;
  category: 'security' | 'integration' | 'accuracy' | 'billing';
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'security',
    q: 'Is SpecScribe fully HIPAA-compliant?',
    a: 'Yes. SpecScribe adheres strictly to HIPAA privacy and security guidelines. We encrypt all data in transit using TLS 1.3 and at rest using AES-256 keys. We execute Business Associate Agreements (BAAs) with all clinics, support SOC2 audits, and do not persist diagnostic voice recordings on our servers once note rendering completes.'
  },
  {
    category: 'security',
    q: 'Where is my patient data stored?',
    a: 'All data is stored in isolated, secure, HIPAA-compliant servers located in United States datacenters. SpecScribe does not sell, transfer, or analyze patient record data for anything other than generating clinical charts.'
  },
  {
    category: 'integration',
    q: 'Which EHR platforms does SpecScribe integrate with?',
    a: 'We integrate with all major EHR platforms supporting FHIR APIs, including Epic, Cerner, Athenahealth, eClinicalWorks, and NextGen. For legacy software, we offer a secure desktop copy-widget and browser extension to paste structured notes in one click.'
  },
  {
    category: 'integration',
    q: 'Do we need IT department support to set up integration?',
    a: 'No, basic setup takes less than five minutes. If you want a deep direct API synchronization with hospital systems, our engineering team handles it directly with your clinical IT manager.'
  },
  {
    category: 'accuracy',
    q: 'How accurate is the ICD-11 diagnosis mapping?',
    a: 'SpecScribe maps diagnostic terms with a 99.2% accuracy rating. Our model cross-references transcript records with standardized WHO ICD-11 coding indices. However, clinicians must verify and sign off on all codes prior to billing.'
  },
  {
    category: 'accuracy',
    q: 'Does it handle accents or background clinic noise?',
    a: 'Yes. The system utilizes neural filtering networks to filter room echoes, telephone clicks, and background noise. The fine-tuned speech-to-text model handles diverse clinician and patient accents.'
  },
  {
    category: 'billing',
    q: 'Can we change or cancel plans at any time?',
    a: 'Absolutely. There are no locking contracts on our monthly plans. You can upgrade, downgrade, or cancel your clinic license directly from your settings console at any time.'
  },
  {
    category: 'billing',
    q: 'Is there a setup fee?',
    a: 'No. SpecScribe has no onboarding or setup fees. Registration includes a 14-day free trial containing full access to specialty presets.'
  }
];

export default function FaqPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const filteredFaqs = activeCategory === 'all' 
    ? FAQ_ITEMS 
    : FAQ_ITEMS.filter(f => f.category === activeCategory);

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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Help Center</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Frequently Asked Questions
            </p>
          </div>

          {/* Category Filter selectors */}
          <div className="flex flex-wrap gap-2 justify-center mb-10 border-b border-slate-900 pb-6">
            {['all', 'security', 'integration', 'accuracy', 'billing'].map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setActiveFaq(null); }}
                id={`faq-filter-${cat}`}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border ${
                  activeCategory === cat 
                    ? 'bg-cyan-950 text-cyan-400 border-cyan-500/30' 
                    : 'bg-slate-900/60 text-slate-400 border-transparent hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat === 'all' ? 'Show All' : cat}
              </button>
            ))}
          </div>

          {/* FAQ list */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div 
                key={index} 
                className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  id={`faq-item-trigger-${index}`}
                  className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`text-cyan-400 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${activeFaq === index ? 'max-h-[300px] opacity-100 border-t border-slate-900 p-5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {faq.a}
                  </p>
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
