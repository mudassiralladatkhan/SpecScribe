'use client';

import React from 'react';
import Link from 'next/link';

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  readTime: string;
}

const POSTS: BlogPost[] = [
  {
    title: 'Preventing Medical Burnout: How AI Scribes Reclaim Clinician Hours',
    excerpt: 'Administrative charting is the leading driver of physician career fatigue. We analyze how ambient acoustic technology eliminates pajama charting.',
    date: 'June 01, 2026',
    tag: 'Clinical Life',
    readTime: '6 min read'
  },
  {
    title: 'Optimizing ICD-11 Mapping: Best Practices for Medical Coding',
    excerpt: 'ICD-11 diagnostic classifications are complex. Learn how automated LLM mapping filters diagnostic jargon to reduce billing claim rejections.',
    date: 'May 28, 2026',
    tag: 'Billing & Admin',
    readTime: '8 min read'
  },
  {
    title: 'Understanding FHIR: The Future of Interoperable EHR APIs',
    excerpt: 'Fast Healthcare Interoperability Resources (FHIR) is standardizing electronic health record sync. Discover how SpecScribe connects to Epic networks.',
    date: 'May 15, 2026',
    tag: 'Engineering',
    readTime: '5 min read'
  }
];

export default function BlogPage() {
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Clinical Insights</h1>
            <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              The SpecScribe Blog
            </p>
            <p className="text-slate-400 mt-4 leading-relaxed text-base">
              Latest news, case studies, and engineering updates from the intersection of AI voice tech and clinical medicine.
            </p>
          </div>

          {/* Blog posts list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {POSTS.map((post, idx) => (
              <article key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col justify-between gap-6 hover:border-slate-700 transition-colors">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    <span>{post.tag}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-850 pt-4">
                  <span>{post.date}</span>
                  <span className="text-cyan-400 hover:underline cursor-pointer font-bold">Read Post →</span>
                </div>
              </article>
            ))}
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
