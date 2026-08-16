'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Transparent Plans</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Simple, Predictable Pricing
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              No hidden fees. Every plan includes our HIPAA-compliant data security protocol and full BAA documentation.
            </p>

            {/* Toggle Switch */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <span className={`text-xs font-semibold transition-colors ${!isAnnual ? 'text-cyan-400 font-bold' : 'text-slate-500'}`}>Monthly Billing</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                id="billing-toggle-btn"
                className="w-12 h-6 rounded-full bg-slate-800 p-1 flex items-center relative transition-colors"
                aria-label="Toggle billing frequency"
              >
                <div className={`w-4 h-4 rounded-full bg-cyan-400 transition-all ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
              <span className={`text-xs font-semibold transition-colors ${isAnnual ? 'text-cyan-400 font-bold' : 'text-slate-500'}`}>
                Annual Billing <span className="ml-1.5 px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 text-[10px] font-bold">Save 20%</span>
              </span>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-24">
            
            {/* Plan 1: Solo */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col gap-6 relative">
              <div>
                <h3 className="text-lg font-bold text-white">Solo Practitioner</h3>
                <p className="text-xs text-slate-500 mt-1">For independent specialist practices.</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">${isAnnual ? '159' : '199'}</span>
                <span className="text-slate-500 text-xs">/ month</span>
              </div>
              <p className="text-xs text-slate-400">Includes 500 clinical note generations per month with standard templates.</p>
              <Link 
                href="/trial" 
                id="plan-btn-solo"
                className="w-full text-center py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-slate-850 border border-slate-800 text-xs text-slate-200 font-semibold transition-all"
              >
                Start 14-Day Free Trial
              </Link>
              <ul className="space-y-2.5 text-xs text-slate-400 border-t border-slate-800 pt-6">
                <li className="flex items-center gap-2">✓ Ambient capture mic feed</li>
                <li className="flex items-center gap-2">✓ Standard SOAP structuring</li>
                <li className="flex items-center gap-2">✓ 1-Click text copy option</li>
                <li className="flex items-center gap-2">✓ HIPAA Compliant Data architecture</li>
                <li className="flex items-center gap-2 text-slate-650">✗ Automated ICD-11 coding</li>
                <li className="flex items-center gap-2 text-slate-650">✗ Direct EHR API Sync</li>
              </ul>
            </div>

            {/* Plan 2: Professional - Popular */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-cyan-500/30 flex flex-col gap-6 relative shadow-xl shadow-cyan-950/20 glow-teal">
              <div className="absolute -top-3 right-6 px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 text-[10px] font-bold border border-cyan-500/20">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Specialist Clinic</h3>
                <p className="text-xs text-cyan-400 mt-1">For high-volume specialists.</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">${isAnnual ? '319' : '399'}</span>
                <span className="text-slate-500 text-xs">/ month</span>
              </div>
              <p className="text-xs text-slate-300 font-medium">Unlimited note generation + full diagnostic ICD-11 coding integrations.</p>
              <Link 
                href="/trial" 
                id="plan-btn-pro"
                className="w-full text-center py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-950/40"
              >
                Start 14-Day Free Trial
              </Link>
              <ul className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-6">
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Unlimited note generations</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Fine-tuned Specialty AI Models</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Auto-Generated ICD-11 coding</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Epic / Cerner Direct EHR Integration</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Custom SOAP Template builders</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✓</span> Dedicated BAA Signed Contracts</li>
              </ul>
            </div>

            {/* Plan 3: Enterprise */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col gap-6 relative">
              <div>
                <h3 className="text-lg font-bold text-white">Health System</h3>
                <p className="text-xs text-slate-500 mt-1">For hospital networks and multi-site clinics.</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">Custom</span>
              </div>
              <p className="text-xs text-slate-400">Enterprise security, dedicated hosting, and custom EHR API mapping workflows.</p>
              <Link 
                href="/demo" 
                id="plan-btn-enterprise"
                className="w-full text-center py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-slate-850 border border-slate-800 text-xs text-slate-200 font-semibold transition-all"
              >
                Contact Sales
              </Link>
              <ul className="space-y-2.5 text-xs text-slate-400 border-t border-slate-800 pt-6">
                <li className="flex items-center gap-2">✓ Multi-site clinic billing integration</li>
                <li className="flex items-center gap-2">✓ Custom on-premise local deployments</li>
                <li className="flex items-center gap-2">✓ Dedicated AI model fine-tuning support</li>
                <li className="flex items-center gap-2">✓ SOC2 Type II custom compliance audit</li>
                <li className="flex items-center gap-2">✓ Dedicated SLA Support Account managers</li>
              </ul>
            </div>

          </div>

          {/* Feature Matrix Table */}
          <div className="border border-slate-900 bg-slate-950 p-6 rounded-xl space-y-6">
            <h3 className="text-xl font-bold text-white">Features Comparison Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-widest text-[10px] font-bold">
                    <th className="py-3">Features Matrix</th>
                    <th className="py-3">Solo</th>
                    <th className="py-3 text-cyan-400">Professional</th>
                    <th className="py-3">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-slate-300">
                  <tr>
                    <td className="py-3 font-semibold text-white">Ambient consultation record</td>
                    <td className="py-3">Yes</td>
                    <td className="py-3 text-cyan-400">Yes</td>
                    <td className="py-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white">Specialty vocabulary presets</td>
                    <td className="py-3">Basic</td>
                    <td className="py-3 text-cyan-400">All Presets</td>
                    <td className="py-3">Custom Built</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white">Auto ICD-11 coding mappings</td>
                    <td className="py-3">No</td>
                    <td className="py-3 text-cyan-400">Yes</td>
                    <td className="py-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white">Epic/Cerner EHR direct API</td>
                    <td className="py-3">No</td>
                    <td className="py-3 text-cyan-400">Yes (FHIR)</td>
                    <td className="py-3">Custom endpoints</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white">HIPAA compliance & BAA</td>
                    <td className="py-3">Yes</td>
                    <td className="py-3 text-cyan-400">Yes</td>
                    <td className="py-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white">Support channel</td>
                    <td className="py-3">Email</td>
                    <td className="py-3 text-cyan-400">Priority Slack/Chat</td>
                    <td className="py-3">24/7 Phone SLA</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
