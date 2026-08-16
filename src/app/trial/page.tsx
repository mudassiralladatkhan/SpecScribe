'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function FreeTrialPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [practiceName, setPracticeName] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [ehrTarget, setEhrTarget] = useState('Epic');
  const [loading, setLoading] = useState(false);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && (!name || !email || !password)) {
      alert('Please fill out account details.');
      return;
    }
    if (step === 2 && !practiceName) {
      alert('Please enter your practice name.');
      return;
    }
    
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Final step submit
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        window.location.href = '/dashboard';
      }, 1500);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans antialiased items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-950/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />

      <div className="w-full max-w-lg relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl shadow-slate-950/80 glow-teal">
        <div className="relative bg-slate-900/90 rounded-2xl p-8 backdrop-blur-xl border border-slate-800">
          
          {/* Logo & Step indicator */}
          <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px]">
                <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                  <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="text-base font-bold text-white">SpecScribe</span>
            </Link>

            <div className="flex gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 1 ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30' : 'bg-slate-950 text-slate-600'}`}>1</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 2 ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30' : 'bg-slate-950 text-slate-600'}`}>2</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 3 ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30' : 'bg-slate-950 text-slate-600'}`}>3</span>
            </div>
          </div>

          <form onSubmit={handleNextStep} className="space-y-6">
            
            {step === 1 && (
              /* Step 1: Create Account */
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Create Clinician License Account</h2>
                <p className="text-xs text-slate-400">Start your 14-day free trial. No credit card required.</p>
                
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Clinician Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Sarah Lin, MD"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Work Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dr.lin@clinic.com"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Secret Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Practice settings */
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Practice Profile Details</h2>
                <p className="text-xs text-slate-400">Configures specialty presets and dictionary models.</p>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Practice Name / Medical Group</label>
                  <input
                    type="text"
                    required
                    value={practiceName}
                    onChange={(e) => setPracticeName(e.target.value)}
                    placeholder="Metro Dermatology Specialists"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Niche Specialty Fine-Tuned Model</label>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="General">General / Family Practice</option>
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: EHR setup */
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Target EHR Integration Configuration</h2>
                <p className="text-xs text-slate-400">Configure connection to your existing health network.</p>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Target EHR Network API Client</label>
                  <select
                    value={ehrTarget}
                    onChange={(e) => setEhrTarget(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2.5 text-xs text-slate-200 outline-none"
                  >
                    <option value="Epic">Epic Systems (FHIR API)</option>
                    <option value="Cerner">Cerner Millenium</option>
                    <option value="Athenahealth">AthenaHealth Connect</option>
                    <option value="eClinicalWorks">eClinicalWorks v12</option>
                    <option value="Manual">No Sync (Manual copy-paste widget)</option>
                  </select>
                </div>

                <div className="p-3 bg-slate-950 rounded border border-slate-850 text-[10px] text-slate-500 leading-relaxed space-y-1">
                  <p className="font-bold text-cyan-400">✓ Secure sandbox credentials will be deployed</p>
                  <p>Upon registration, SpecScribe binds a secure HIPAA-compliant sandbox credential token so you can verify the integration safely prior to production EHR mapping.</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              id="trial-next-btn"
              className="w-full py-3.5 px-4 rounded-lg font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-cyan-950/40 flex items-center justify-center gap-2"
            >
              {loading ? (
                'Finalizing Sandbox Account...'
              ) : step === 3 ? (
                'Deploy Workspace & Log In'
              ) : (
                'Continue To Next Phase'
              )}
            </button>

            {step === 1 && (
              <div className="text-center text-xs text-slate-500 pt-2">
                Already have a license?{' '}
                <Link href="/login" className="text-cyan-400 hover:underline">
                  Access Portal
                </Link>
              </div>
            )}
          </form>

        </div>
      </div>
    </div>
  );
}
