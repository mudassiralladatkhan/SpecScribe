'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill out all required fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Office & Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Get In Touch</span>
              <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
                Contact SpecScribe Support & Sales
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed">
                Have questions about enterprise deployments, HIPAA compliance auditing, or custom specialty training? Reach out to our technical support and sales divisions.
              </p>

              <div className="space-y-4 text-xs text-slate-350 border-t border-slate-900 pt-6">
                <div>
                  <span className="font-bold text-white block">Email Support</span>
                  <a href="mailto:support@specscribe.com" className="text-cyan-400 hover:underline">support@specscribe.com</a>
                </div>
                <div>
                  <span className="font-bold text-white block">Office Address</span>
                  <p>SpecScribe Inc. <br />500 Healthcare Plaza, Suite 900 <br />San Francisco, CA 94103</p>
                </div>
                <div>
                  <span className="font-bold text-white block">Security & Auditing</span>
                  <Link href="/security" className="text-emerald-400 hover:underline">View Security Disclosures</Link>
                </div>
              </div>
            </div>

            {/* Right Column: Support Ticket Form */}
            <div className="lg:col-span-7">
              <div className="relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl glow-teal">
                <div className="relative bg-slate-900/90 rounded-2xl p-8 backdrop-blur-xl border border-slate-800">
                  
                  {submitted ? (
                    <div className="text-center py-10 space-y-6">
                      <div className="w-16 h-16 rounded-full bg-teal-950/60 border-2 border-teal-500/60 text-teal-400 flex items-center justify-center font-bold text-2xl mx-auto glow-emerald">
                        ✓
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">Ticket Submitted</h2>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-sm mx-auto">
                          Thank you for reaching out. A systems support coordinator will review your clinical ticket and respond within 2 business hours.
                        </p>
                      </div>
                      <Link 
                        href="/" 
                        className="block w-full py-3.5 px-4 rounded-lg font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 text-center"
                      >
                        Return to Home
                      </Link>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="Dr. Jordan Vance"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Clinic Email Address</label>
                          <input 
                            type="email" 
                            required 
                            placeholder="dr.name@practice.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Subject / Clinic Inquiry</label>
                        <input 
                          type="text" 
                          placeholder="e.g. FHIR API epic integration details"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Detailed Message</label>
                        <textarea 
                          rows={5}
                          required
                          placeholder="Explain what help or integration specifications you need..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded-lg p-4 text-xs text-slate-200 outline-none resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        id="contact-submit-btn"
                        className="w-full py-3.5 px-4 rounded-lg font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-cyan-950/40 flex items-center justify-center gap-2"
                      >
                        {loading ? 'Submitting Ticket...' : 'Submit Support Ticket'}
                      </button>
                    </form>
                  )}

                </div>
              </div>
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
