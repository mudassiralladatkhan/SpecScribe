'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Define specialty interface for interactive dashboard
interface SpecialtyData {
  name: string;
  icon: string;
  consultation: string;
  soapNote: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  icd11Codes: Array<{ code: string; title: string }>;
}

const SPECIALTIES: Record<string, SpecialtyData> = {
  Cardiology: {
    name: 'Cardiology',
    icon: '❤️',
    consultation: '"I have been experiencing a squeezing feeling in my chest when I climb the stairs, and it seems to get better when I rest for a few minutes."',
    soapNote: {
      subjective: '54yo male reports exertional chest discomfort (squeezing sensation) radiating to left shoulder, provoked by climbing stairs, relieved by rest. Patient denies diaphoresis or nausea.',
      objective: 'BP: 138/84 mmHg, HR: 76 bpm. Chest: Clear. Heart: Normal S1/S2, no murmurs, rubs, or gallops. ECG shows normal sinus rhythm without acute ST-T wave changes.',
      assessment: 'Exertional angina pectoris, stable. Suspected underlying coronary artery disease.',
      plan: 'Schedule outpatient myocardial perfusion imaging (stress test). Initiate Aspirin 81mg daily. Prescribe sublingual Nitroglycerin 0.4mg PRN. Return clinic post-stress test.'
    },
    icd11Codes: [
      { code: 'I20.9', title: 'Angina pectoris, stable' },
      { code: 'Z03.89', title: 'Observation for suspected cardiovascular disease' }
    ]
  },
  Dermatology: {
    name: 'Dermatology',
    icon: '✨',
    consultation: '"There is a dry, red patch on my elbow that is extremely itchy and has been spreading over the last three weeks, especially after using a new body soap."',
    soapNote: {
      subjective: '29yo female presents with persistent, intensely pruritic erythematous rash on left forearm and elbow. Symptoms worsened following introduction of a new fragranced body wash.',
      objective: 'Skin exam: Well-demarcated, dry, scaly erythematous plaques on the flexural aspect of left elbow. Evident excoriations with minimal serous crusting. No signs of secondary infection.',
      assessment: 'Atopic dermatitis, localized flare. Irritant contact dermatitis secondary to soap usage.',
      plan: 'Discontinue fragranced soap. Apply Hydrocortisone cream 2.5% to affected area BID for 10 days. Emollients daily. Follow up in 2 weeks or if symptoms worsen.'
    },
    icd11Codes: [
      { code: 'EK30.0', title: 'Atopic dermatitis, localized' },
      { code: '1D30', title: 'Pruritus of skin' }
    ]
  },
  Pediatrics: {
    name: 'Pediatrics',
    icon: '🧸',
    consultation: '"My four-year-old has had a persistent dry cough and a low fever since yesterday evening. He is a bit sluggish and is refusing to eat his solid foods."',
    soapNote: {
      subjective: '4yo male brought in by mother with 24-hr history of dry, hacking cough and low-grade fever. Mother reports patient is lethargic and refusing solid foods, but tolerating clear liquids.',
      objective: 'Temp: 100.8°F (rectal), HR: 110 bpm, RR: 22 bpm. ENT: Mild pharyngeal injection, tonsils normal. Lungs: Clear bilaterally, no wheezes or crackles. Good skin turgor.',
      assessment: 'Acute upper respiratory infection (URI). Mild fever of unknown origin.',
      plan: 'Supportive care. Rest and adequate hydration with oral rehydration solution. Administer Acetaminophen 120mg/5mL suspension PRN for fever. Advise return if respiratory distress.'
    },
    icd11Codes: [
      { code: 'CA40.0', title: 'Acute upper respiratory infection' },
      { code: 'MB40.0', title: 'Fever of unknown origin' }
    ]
  }
};

export default function Home() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('Cardiology');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [typedNotes, setTypedNotes] = useState({ subjective: '', objective: '', assessment: '', plan: '' });
  const [typingIndex, setTypingIndex] = useState(0);

  const specialty = SPECIALTIES[selectedSpecialty];

  // Typing effect simulation when specialty changes
  useEffect(() => {
    setTypedNotes({ subjective: '', objective: '', assessment: '', plan: '' });
    setTypingIndex(0);
  }, [selectedSpecialty]);

  useEffect(() => {
    const fullText = `${specialty.soapNote.subjective} ${specialty.soapNote.objective} ${specialty.soapNote.assessment} ${specialty.soapNote.plan}`;
    if (typingIndex < fullText.length) {
      const timeout = setTimeout(() => {
        // Distribute text to appropriate SOAP categories
        const subjLen = specialty.soapNote.subjective.length;
        const objLen = specialty.soapNote.objective.length;
        const assessLen = specialty.soapNote.assessment.length;

        const currentPos = typingIndex + 2; // Speed up typing speed by processing 2 chars at a time
        
        let newSubjective = '';
        let newObjective = '';
        let newAssessment = '';
        let newPlan = '';

        if (currentPos <= subjLen) {
          newSubjective = specialty.soapNote.subjective.substring(0, currentPos);
        } else {
          newSubjective = specialty.soapNote.subjective;
          const remaining1 = currentPos - subjLen;
          if (remaining1 <= objLen) {
            newObjective = specialty.soapNote.objective.substring(0, remaining1);
          } else {
            newObjective = specialty.soapNote.objective;
            const remaining2 = remaining1 - objLen;
            if (remaining2 <= assessLen) {
              newAssessment = specialty.soapNote.assessment.substring(0, remaining2);
            } else {
              newAssessment = specialty.soapNote.assessment;
              const remaining3 = remaining2 - assessLen;
              newPlan = specialty.soapNote.plan.substring(0, remaining3);
            }
          }
        }

        setTypedNotes({
          subjective: newSubjective,
          objective: newObjective,
          assessment: newAssessment,
          plan: newPlan
        });
        setTypingIndex(currentPos);
      }, 10);
      return () => clearTimeout(timeout);
    }
  }, [typingIndex, selectedSpecialty, specialty]);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden">
      
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-950/80 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px] glow-teal">
              <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              SpecScribe
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How It Works</Link>
            <Link href="/pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/faq" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">FAQ</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/login"
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/demo" 
              id="nav-cta-desktop"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-cyan-400 hover:text-white border border-cyan-500/30 hover:border-cyan-400 rounded-full bg-cyan-950/20 backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] shadow-md shadow-cyan-950/20"
            >
              Book a Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            id="mobile-menu-btn"
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden border-b border-slate-900 bg-slate-950/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-3">
            <Link href="/features" onClick={() => setIsMenuOpen(false)} className="block py-2 text-base font-medium text-slate-400 hover:text-white transition-colors">Features</Link>
            <Link href="/how-it-works" onClick={() => setIsMenuOpen(false)} className="block py-2 text-base font-medium text-slate-400 hover:text-white transition-colors">How It Works</Link>
            <Link href="/pricing" onClick={() => setIsMenuOpen(false)} className="block py-2 text-base font-medium text-slate-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/faq" onClick={() => setIsMenuOpen(false)} className="block py-2 text-base font-medium text-slate-400 hover:text-white transition-colors">FAQ</Link>
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="block py-2 text-base font-medium text-slate-400 hover:text-white transition-colors">Sign In</Link>
            <div className="pt-2">
              <Link 
                href="/demo" 
                id="nav-cta-mobile"
                onClick={() => setIsMenuOpen(false)} 
                className="w-full text-center block py-2.5 px-4 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-full transition-all duration-300 shadow-lg shadow-cyan-950/30"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 md:py-32 overflow-hidden">
          {/* Decorative Background Gradients */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-900/10 rounded-full filter blur-[100px] pointer-events-none -z-10" />
          <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-emerald-950/10 rounded-full filter blur-[120px] pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Copy & Actions */}
              <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
                <div className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/30 text-xs font-semibold text-cyan-400">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  Ambient AI Medical Scribe for Niche Practices
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Stop Fighting Your EHR. <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    Let AI Handle Charting.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  SpecScribe is the ambient AI voice assistant that listens to patient consultations, drafts perfectly structured specialty clinical notes, and maps accurate ICD-11 codes instantly. Built for specialists who want to go home on time.
                </p>

                {/* CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mt-2">
                  <Link 
                    href="/trial" 
                    id="hero-cta-trial"
                    className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-full shadow-lg shadow-cyan-900/40 hover:shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.03] text-center"
                  >
                    Start Free Trial
                  </Link>
                  <Link 
                    href="/demo" 
                    id="hero-cta-demo"
                    className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-slate-200 border border-slate-800 hover:border-slate-600 hover:text-white rounded-full bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] text-center"
                  >
                    Watch 2-Min Demo
                  </Link>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    HIPAA Compliant
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    No Credit Card Required
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Mock Dashboard */}
              <div className="lg:col-span-6">
                <div className="relative p-0.5 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl shadow-slate-950/80 glow-teal">
                  <div className="relative bg-slate-900/90 rounded-2xl p-6 backdrop-blur-xl border border-slate-800">
                    
                    {/* Specialty Switcher */}
                    <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Simulator:</span>
                        <div className="flex gap-1.5">
                          {Object.keys(SPECIALTIES).map((spec) => (
                            <button
                              key={spec}
                              onClick={() => setSelectedSpecialty(spec)}
                              id={`tab-specialty-${spec.toLowerCase()}`}
                              className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-300 ${
                                selectedSpecialty === spec 
                                  ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30' 
                                  : 'text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent'
                              }`}
                            >
                              {SPECIALTIES[spec].icon} {spec}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950 px-2 py-1 rounded-full border border-slate-800">
                        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></div>
                        <span className="font-semibold text-slate-300">Live Note Generation</span>
                      </div>
                    </div>

                    {/* Dashboard Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[300px]">
                      
                      {/* Left Block: Audio & Ambient Capture */}
                      <div className="md:col-span-5 flex flex-col gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Audio Feed</span>
                          <span className="text-[10px] text-cyan-400 font-medium">Capture ON</span>
                        </div>

                        {/* Consultation Audio Stream Graphic */}
                        <div className="flex flex-col items-center justify-center flex-1 py-4">
                          {/* Animated Soundwave bars */}
                          <div className="flex items-end justify-center gap-1.5 h-16 w-full px-4 mb-4">
                            <span className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full animate-wave-1 transform origin-bottom" style={{ height: '40%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full animate-wave-2 transform origin-bottom" style={{ height: '65%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full animate-wave-3 transform origin-bottom" style={{ height: '90%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-full animate-wave-4 transform origin-bottom" style={{ height: '55%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-full animate-wave-5 transform origin-bottom" style={{ height: '75%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full animate-wave-6 transform origin-bottom" style={{ height: '35%' }}></span>
                            <span className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full animate-wave-7 transform origin-bottom" style={{ height: '80%' }}></span>
                          </div>
                          
                          <div className="text-center">
                            <p className="text-[10px] font-bold text-slate-400">Ambient Recording...</p>
                            <p className="text-[9px] text-slate-500 mt-0.5">Capturing doctor-patient dialogue</p>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1.5 tracking-wider">Patient Voice Snippet</p>
                          <p className="text-xs italic text-slate-300 leading-relaxed">
                            {specialty.consultation}
                          </p>
                        </div>
                      </div>

                      {/* Right Block: Live Generated Medical Note */}
                      <div className="md:col-span-7 flex flex-col gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SOAP Note Output</span>
                          <span className="text-[10px] text-emerald-400 font-medium">99.2% Accuracy</span>
                        </div>

                        {/* Note Fields */}
                        <div className="flex-1 flex flex-col gap-3 overflow-y-auto text-[11px] leading-relaxed max-h-[220px] pr-1">
                          <div>
                            <span className="font-bold text-cyan-400 block mb-0.5">SUBJECTIVE:</span>
                            <p className="text-slate-300 min-h-[16px]">
                              {typedNotes.subjective}
                              {typingIndex <= specialty.soapNote.subjective.length && (
                                <span className="inline-block w-1.5 h-3 bg-cyan-400 ml-0.5 animate-cursor"></span>
                              )}
                            </p>
                          </div>

                          {typedNotes.objective && (
                            <div>
                              <span className="font-bold text-cyan-400 block mb-0.5">OBJECTIVE:</span>
                              <p className="text-slate-300 min-h-[16px]">
                                {typedNotes.objective}
                                {typingIndex > specialty.soapNote.subjective.length && 
                                 typingIndex <= (specialty.soapNote.subjective.length + specialty.soapNote.objective.length) && (
                                  <span className="inline-block w-1.5 h-3 bg-cyan-400 ml-0.5 animate-cursor"></span>
                                )}
                              </p>
                            </div>
                          )}

                          {typedNotes.assessment && (
                            <div>
                              <span className="font-bold text-cyan-400 block mb-0.5">ASSESSMENT:</span>
                              <p className="text-slate-300 min-h-[16px]">
                                {typedNotes.assessment}
                                {typingIndex > (specialty.soapNote.subjective.length + specialty.soapNote.objective.length) && 
                                 typingIndex <= (specialty.soapNote.subjective.length + specialty.soapNote.objective.length + specialty.soapNote.assessment.length) && (
                                  <span className="inline-block w-1.5 h-3 bg-cyan-400 ml-0.5 animate-cursor"></span>
                                )}
                              </p>
                            </div>
                          )}

                          {typedNotes.plan && (
                            <div>
                              <span className="font-bold text-cyan-400 block mb-0.5">PLAN:</span>
                              <p className="text-slate-300 min-h-[16px]">
                                {typedNotes.plan}
                                {typingIndex > (specialty.soapNote.subjective.length + specialty.soapNote.objective.length + specialty.soapNote.assessment.length) && (
                                  <span className="inline-block w-1.5 h-3 bg-cyan-400 ml-0.5 animate-cursor"></span>
                                )}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Automatic ICD-11 codes */}
                        <div className="border-t border-slate-900 pt-3 mt-auto">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Auto-Generated ICD-11 Mappings</p>
                          <div className="flex flex-wrap gap-2">
                            {specialty.icd11Codes.map((c) => (
                              <div 
                                key={c.code} 
                                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-teal-950/60 border border-teal-500/30 text-[10px] text-teal-300 font-mono shadow-sm"
                              >
                                <span className="font-bold bg-teal-400/20 px-1 py-0.5 rounded text-teal-400">{c.code}</span>
                                <span>{c.title}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="py-24 bg-slate-950 border-t border-slate-900 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full filter blur-[120px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Core Pillars</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Designed for Specialty Medical Workflows
              </p>
              <p className="text-slate-400 mt-4 leading-relaxed">
                Generalist medical scribes fail when hit with specialty taxonomies. SpecScribe is engineered specifically for complex clinical fields.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Card 1: Niche Specialty Context */}
              <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-cyan-500/50 hover:to-emerald-500/50 transition-all duration-500 hover:scale-[1.02] shadow-xl hover:shadow-cyan-950/20">
                <div className="h-full bg-slate-900/90 rounded-[15px] p-8 flex flex-col gap-5 border border-slate-800 group-hover:border-transparent transition-all">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xl font-bold glow-teal">
                    🩺
                  </div>
                  <h3 className="text-xl font-bold text-white">Niche Specialty Context</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    AI models custom fine-tuned for specialized terminology like cardiology, pediatrics, and dermatology. Bypasses rigid templates to capture granular clinical nuances natively.
                  </p>
                </div>
              </div>

              {/* Card 2: Autonomous ICD-11 Tagging */}
              <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-cyan-500/50 hover:to-emerald-500/50 transition-all duration-500 hover:scale-[1.02] shadow-xl hover:shadow-cyan-950/20">
                <div className="h-full bg-slate-900/90 rounded-[15px] p-8 flex flex-col gap-5 border border-slate-800 group-hover:border-transparent transition-all">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 text-xl font-bold glow-emerald">
                    🏷️
                  </div>
                  <h3 className="text-xl font-bold text-white">Autonomous ICD-11 Tagging</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Accelerates billing cycles by matching spoken patient symptoms and physician procedures directly to verified diagnostic billing codes natively in real-time, reducing claim rejections.
                  </p>
                </div>
              </div>

              {/* Card 3: Enterprise EHR Integration */}
              <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-cyan-500/50 hover:to-emerald-500/50 transition-all duration-500 hover:scale-[1.02] shadow-xl hover:shadow-cyan-950/20">
                <div className="h-full bg-slate-900/90 rounded-[15px] p-8 flex flex-col gap-5 border border-slate-800 group-hover:border-transparent transition-all">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xl font-bold glow-teal">
                    🔀
                  </div>
                  <h3 className="text-xl font-bold text-white">Enterprise EHR Integration</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    One-click secure synchronization to legacy electronic health record networks (Epic, Cerner, Athenahealth) using FHIR APIs, maintaining your current daily workflow.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* The Workflow ("How It Works") Timeline */}
        <section id="how-it-works" className="py-24 bg-slate-900/40 border-t border-slate-900 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Seamless Process</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Three Steps to EHR Freedom
              </p>
              <p className="text-slate-400 mt-4 leading-relaxed">
                Get up and running instantly. SpecScribe sits quietly in the background, working while you focus on patient care.
              </p>
            </div>

            {/* Workflow Timeline Layout */}
            <div className="relative">
              {/* Connector line (desktop only) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/50 via-emerald-500/50 to-cyan-500/50 -translate-y-1/2 z-0" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-950 border-2 border-cyan-500/60 text-cyan-400 text-2xl font-black mb-6 glow-teal transition-all duration-300 group-hover:scale-110">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Ambient Record</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    Place your mobile device or tablet down. Let the AI capture the organic, natural doctor-patient conversation seamlessly in the background.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-950 border-2 border-emerald-500/60 text-emerald-400 text-2xl font-black mb-6 glow-emerald transition-all duration-300 group-hover:scale-110">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Intelligent Structuring</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    SpecScribe filters background noise, discards conversational fluff, and drafts structured SOAP clinical notes tailored to your specialty.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-950 border-2 border-cyan-500/60 text-cyan-400 text-2xl font-black mb-6 glow-teal transition-all duration-300 group-hover:scale-110">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">One-Click Verification</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    Review the automatically suggested ICD-11 codes and sync the complete SOAP note directly to your EHR with zero manual entry.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Proof Banner */}
        <section id="testimonials" className="py-24 bg-slate-950 border-t border-slate-900 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Clinician Feedback</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Trusted by Specialists Nationwide
              </p>
              <p className="text-slate-400 mt-4 leading-relaxed">
                See how specialized practices are utilizing SpecScribe to combat medical burnout and regain personal hours.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Testimonial 1 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-col justify-between gap-6 hover:border-slate-700 transition-colors">
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "As a dermatologist, general scribes never capture the nuances of morphologic skin descriptions. SpecScribe drafts incredibly descriptive physical exams and automatically maps the correct ICD-11 tags instantly. I save 2 hours every day."
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-400 text-sm">
                    SL
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Dr. Sarah Lin, MD</h4>
                    <p className="text-xs text-slate-500">Dermatologist • Lin Dermatology Group</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-col justify-between gap-6 hover:border-slate-700 transition-colors">
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "I was highly skeptical about acoustic capture during cardiac consultations. SpecScribe filters out murmurs description perfectly and generates a structured clinical plan. ICD-11 coding saves our billing coordinator hours of correction work."
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center font-bold text-emerald-400 text-sm">
                    DV
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Dr. David Vance, MD</h4>
                    <p className="text-xs text-slate-500">Cardiologist • Metro Heart Specialists</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-col justify-between gap-6 hover:border-slate-700 transition-colors">
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "Pediatric visits are chaotic, noisy, and dynamic. SpecScribe isolates our conversations, discards child play sounds, and captures the exact symptoms. Direct integration to our Epic EHR was completed in a single afternoon."
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-400 text-sm">
                    ET
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Dr. Emily Taylor, MD</h4>
                    <p className="text-xs text-slate-500">Pediatrician • Oakridge Pediatrics</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Accordion Component */}
        <section id="faq" className="py-24 bg-slate-900/40 border-t border-slate-900 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Common Inquiries</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Frequently Asked Questions
              </p>
            </div>

            <div className="space-y-4">
              
              {/* FAQ 1 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(0)}
                  id="faq-btn-0"
                  className="w-full flex items-center justify-between p-5 text-left text-base font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  <span>Is SpecScribe HIPAA-compliant?</span>
                  <span className={`text-cyan-400 transition-transform duration-300 ${activeFaq === 0 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${activeFaq === 0 ? 'max-h-40 opacity-100 border-t border-slate-900 p-5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Yes, absolutely. SpecScribe deploys end-to-end encryption (AES-256 for data-at-rest and TLS 1.3 for data-in-transit). We sign formal Business Associate Agreements (BAAs) with all medical practices, maintain SOC2 compliance audits, and do not persist patient audio recordings after note generation.
                  </p>
                </div>
              </div>

              {/* FAQ 2 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(1)}
                  id="faq-btn-1"
                  className="w-full flex items-center justify-between p-5 text-left text-base font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  <span>How does it learn specific specialty coding?</span>
                  <span className={`text-cyan-400 transition-transform duration-300 ${activeFaq === 1 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${activeFaq === 1 ? 'max-h-40 opacity-100 border-t border-slate-900 p-5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Our models are custom fine-tuned on anonymized medical datasets specific to clinical fields (like dermatology, cardiology, orthopedics, etc.). They map complex anatomical names, diagnostic indicators, and procedural terms directly to corresponding standardized ICD-11 categories.
                  </p>
                </div>
              </div>

              {/* FAQ 3 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(2)}
                  id="faq-btn-2"
                  className="w-full flex items-center justify-between p-5 text-left text-base font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  <span>Does it integrate with my existing EHR?</span>
                  <span className={`text-cyan-400 transition-transform duration-300 ${activeFaq === 2 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${activeFaq === 2 ? 'max-h-40 opacity-100 border-t border-slate-900 p-5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Yes. SpecScribe connects securely with major EHR providers including Epic, Cerner, Athenahealth, eClinicalWorks, and others via direct FHIR API channels, as well as a lightweight, secure browser extension that injects text fields directly.
                  </p>
                </div>
              </div>

              {/* FAQ 4 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(3)}
                  id="faq-btn-3"
                  className="w-full flex items-center justify-between p-5 text-left text-base font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  <span>What is the setup time for a clinic?</span>
                  <span className={`text-cyan-400 transition-transform duration-300 ${activeFaq === 3 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${activeFaq === 3 ? 'max-h-40 opacity-100 border-t border-slate-900 p-5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Zero local deployment is required. Doctors can log in to our secure web application, mobile app, or tablet interface and immediately begin dictations or ambient sessions within five minutes. Integration setup takes less than an hour.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Conversion CTA Banner */}
        <section id="demo" className="py-24 relative overflow-hidden">
          {/* Radial Gradient Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan-950/40 via-transparent to-transparent pointer-events-none -z-10" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative p-[1px] rounded-3xl bg-gradient-to-tr from-slate-800 via-slate-900 to-cyan-500/30 overflow-hidden shadow-2xl">
              
              <div className="bg-slate-950/90 rounded-[23px] px-8 py-16 sm:px-16 text-center flex flex-col items-center gap-6 border border-slate-900">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl leading-tight">
                  Ready to reclaim <br className="sm:hidden" />
                  <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    2 hours every single day?
                  </span>
                </h2>
                
                <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
                  Join hundreds of clinical specialists who have eliminated pajama charting and optimized billing cycles. Start your 14-day free trial.
                </p>

                <div className="mt-4">
                  <Link 
                    href="/trial" 
                    id="banner-cta"
                    className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-full shadow-xl shadow-cyan-950/50 hover:shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.03]"
                  >
                    Get Started with SpecScribe
                  </Link>
                </div>

                <p className="text-xs text-slate-500 mt-2">
                  No credit card required. Cancel anytime. Full BAA provided upon registration.
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer Layout */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-900">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px]">
                <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                  <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                SpecScribe
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <Link href="/features" className="hover:text-white transition-colors">Features</Link>
              <Link href="/how-it-works" className="hover:text-white transition-colors">How it Works</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>

            {/* Compliance Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-950/40 border border-emerald-500/30 text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
              🛡️ HIPAA Compliant Data Architecture
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500 text-center sm:text-left">
            <p>© {new Date().getFullYear()} SpecScribe Inc. All rights reserved.</p>
            <p className="max-w-md">
              Disclaimer: SpecScribe is an ambient charting assistant. All generated notes and ICD-11 diagnostic classifications must be reviewed and signed off by a licensed medical practitioner prior to clinical and billing submission.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
