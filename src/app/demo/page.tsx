'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

export default function BookDemoPage() {
  const [name, setName] = useState('');
  const [practice, setPractice] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [email, setEmail] = useState('');
  
  // Real dynamic calendar state (defaults to current date in August 2026)
  const today = useMemo(() => new Date('2026-08-16T12:00:00Z'), []);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(7); // 0-indexed: 7 = August
  const [selectedFullDate, setSelectedFullDate] = useState<string>('2026-08-18');
  const [selectedTime, setSelectedTime] = useState<string | null>('10:30 AM');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const timeSlots = ['09:00 AM', '10:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'];

  // Month navigation
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (viewYear === 2026 && viewMonth <= 7) return; // Don't navigate into past months
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  // Calendar calculations
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay(); // 0 is Sunday

  const daysArray = useMemo(() => {
    const arr = [];
    for (let i = 0; i < firstDayIndex; i++) {
      arr.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      arr.push(day);
    }
    return arr;
  }, [viewYear, viewMonth, daysInMonth, firstDayIndex]);

  const isDateDisabled = (day: number | null) => {
    if (!day) return true;
    const dateObj = new Date(viewYear, viewMonth, day, 23, 59, 59);
    // Disable past dates before today (Aug 16, 2026)
    if (dateObj < today) return true;
    // Disable Sundays (0) for medical consultation demos
    const dayOfWeek = new Date(viewYear, viewMonth, day).getDay();
    return dayOfWeek === 0;
  };

  const formatDateStr = (year: number, month: number, day: number) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const handleSelectDay = (day: number) => {
    if (isDateDisabled(day)) return;
    const dateStr = formatDateStr(viewYear, viewMonth, day);
    setSelectedFullDate(dateStr);
  };

  const handleDirectDateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val) {
      setSelectedFullDate(val);
      const [y, m] = val.split('-').map(Number);
      setViewYear(y);
      setViewMonth(m - 1);
    }
  };

  const formattedSelectedDateDisplay = useMemo(() => {
    if (!selectedFullDate) return '';
    const [y, m, d] = selectedFullDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }, [selectedFullDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !practice || !email || !selectedFullDate || !selectedTime) {
      alert('Please complete your details and select a consultation date and time.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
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
      <main className="flex-1 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Demo Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Technical Overview</span>
              <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
                Request a Custom SpecScribe Demo
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed">
                During this 15-minute consultation, our systems engineer will demonstrate live ambient charting on your specialty:
              </p>
              
              <ul className="space-y-4 text-xs text-slate-350">
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold shrink-0">✓</span>
                  <div>
                    <span className="font-bold text-white block">Specialty Custom Presets</span>
                    Dermatology, cardiology, pediatrics, or orthopedics vocabulary configurations.
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold shrink-0">✓</span>
                  <div>
                    <span className="font-bold text-white block">Direct EHR API Integration</span>
                    How we map note data and diagnostics directly to Epic, Cerner, or AthenaHealth.
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold shrink-0">✓</span>
                  <div>
                    <span className="font-bold text-white block">HIPAA-Aligned Security &amp; Pilot Onboarding</span>
                    Overview of data retention policies and technical safeguard details.
                  </div>
                </li>
              </ul>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <p className="text-xs text-slate-400 italic">
                  "The 1-on-1 demo was incredibly useful. The systems engineer set up our Epic sandbox credentials in under 10 minutes."
                </p>
                <p className="text-[10px] font-bold text-cyan-400 mt-2">— Clinic Manager, Metro Cardiology</p>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Systems Engineers Available • Real-Time Calendar Booking</span>
              </div>
            </div>

            {/* Right Column: Interactive Scheduler form */}
            <div className="lg:col-span-7">
              <div className="relative p-[1px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl glow-teal">
                <div className="relative bg-slate-900/90 rounded-2xl p-6 sm:p-8 backdrop-blur-xl border border-slate-800">
                  
                  {submitted ? (
                    <div className="text-center py-10 space-y-6">
                      <div className="w-16 h-16 rounded-full bg-teal-950/60 border-2 border-teal-500/60 text-teal-400 flex items-center justify-center font-bold text-2xl mx-auto glow-emerald">
                        ✓
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">Demo Scheduled Successfully</h2>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-sm mx-auto">
                          We have sent a calendar invite containing a secure video conference link to <strong className="text-slate-200">{email}</strong>.
                        </p>
                      </div>
                      <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 inline-block font-mono text-xs text-cyan-300">
                        🗓️ {formattedSelectedDateDisplay} | ⏰ {selectedTime} EST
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
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Clinician Name</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="Dr. Jordan Vance"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Practice Name</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="Metro Health Clinic"
                            value={practice}
                            onChange={(e) => setPractice(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Niche Specialty</label>
                          <select 
                            value={specialty}
                            onChange={(e) => setSpecialty(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          >
                            <option value="Cardiology">Cardiology</option>
                            <option value="Dermatology">Dermatology</option>
                            <option value="Pediatrics">Pediatrics</option>
                            <option value="Orthopedics">Orthopedics</option>
                            <option value="Other">Other / General</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Work Email Address</label>
                          <input 
                            type="email" 
                            required 
                            placeholder="dr.name@practice.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg p-2.5 text-xs text-slate-200 outline-none"
                          />
                        </div>
                      </div>

                      {/* Interactive Calendar Date Picker */}
                      <div className="space-y-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                            <span>📅 Select Date from Calendar</span>
                          </label>

                          {/* Quick native date input */}
                          <input 
                            type="date"
                            min="2026-08-16"
                            value={selectedFullDate}
                            onChange={handleDirectDateInput}
                            aria-label="Select date from native calendar"
                            className="bg-slate-900 border border-slate-700 text-xs text-cyan-400 px-2 py-1 rounded outline-none cursor-pointer"
                          />
                        </div>

                        {/* Calendar Navigation Header */}
                        <div className="flex items-center justify-between px-1 pt-1">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            disabled={viewYear === 2026 && viewMonth <= 7}
                            className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold"
                          >
                            ← Prev
                          </button>
                          <span className="text-xs font-bold text-white tracking-wide">
                            {monthNames[viewMonth]} {viewYear}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1 rounded text-slate-400 hover:text-white text-xs font-bold"
                          >
                            Next →
                          </button>
                        </div>

                        {/* Days of Week Header */}
                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-500 uppercase tracking-wider py-1 border-b border-slate-900">
                          <span>Su</span>
                          <span>Mo</span>
                          <span>Tu</span>
                          <span>We</span>
                          <span>Th</span>
                          <span>Fr</span>
                          <span>Sa</span>
                        </div>

                        {/* Dynamic Days Matrix */}
                        <div className="grid grid-cols-7 gap-1 text-center text-xs">
                          {daysArray.map((day, idx) => {
                            if (day === null) {
                              return <div key={`empty-${idx}`} className="p-2" />;
                            }
                            const dateStr = formatDateStr(viewYear, viewMonth, day);
                            const isSelected = selectedFullDate === dateStr;
                            const disabled = isDateDisabled(day);

                            return (
                              <button
                                type="button"
                                key={`day-${day}`}
                                disabled={disabled}
                                onClick={() => handleSelectDay(day)}
                                id={`cal-day-${day}`}
                                className={`p-2 rounded-lg transition-all text-xs font-medium ${
                                  isSelected
                                    ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold shadow-md shadow-cyan-950/50 scale-105'
                                    : disabled
                                    ? 'text-slate-700 cursor-not-allowed opacity-40'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>

                        {/* Selected Date Summary Tag */}
                        {selectedFullDate && (
                          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-900">
                            <span>Selected Consultation Date:</span>
                            <span className="font-semibold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                              {formattedSelectedDateDisplay}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Time Slots */}
                      {selectedFullDate && (
                        <div className="space-y-3">
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Select Time Slot (EST)
                          </label>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-[10px]">
                            {timeSlots.map((time) => (
                              <button
                                type="button"
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                id={`demo-time-${time.replace(/\s+/g, '-').toLowerCase()}`}
                                className={`p-2 rounded-lg border transition-colors ${
                                  selectedTime === time 
                                    ? 'bg-cyan-950 text-cyan-400 border-cyan-500 font-bold shadow-sm' 
                                    : 'bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-350'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        id="demo-submit-btn"
                        className="w-full py-3.5 px-4 rounded-lg font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-cyan-950/40 flex items-center justify-center gap-2"
                      >
                        {loading ? 'Confirming Invite...' : 'Confirm Demo Session'}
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
          <p>© {new Date().getFullYear()} SpecScribe. HIPAA-Aligned Hosting.</p>
        </div>
      </footer>

    </div>
  );
}
