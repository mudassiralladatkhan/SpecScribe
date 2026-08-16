'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface VisitRecord {
  id: string;
  patientName: string;
  specialty: string;
  date: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  icdCodes: string[];
}

const INITIAL_VISITS: VisitRecord[] = [
  {
    id: 'v-1',
    patientName: 'Arthur Dent',
    specialty: 'Cardiology',
    date: '2026-06-02',
    subjective: '54yo male reports exertional chest discomfort provoked by climbing stairs, relieved by rest. No nausea or diaphoresis.',
    objective: 'BP: 138/84 mmHg, HR: 76 bpm. Heart: Normal S1/S2, no murmurs.',
    assessment: 'Stable angina pectoris. R/O coronary artery disease.',
    plan: 'Schedule myocardial perfusion stress test. Begin Aspirin 81mg daily.',
    icdCodes: ['I20.9', 'Z03.89']
  },
  {
    id: 'v-2',
    patientName: 'Tricia McMillan',
    specialty: 'Dermatology',
    date: '2026-06-01',
    subjective: '29yo female presents with dry, red, itchy rash on left elbow and forearm that has been spreading for three weeks.',
    objective: 'Skin exam: Well-demarcated dry plaques on flexural left elbow. Evident excoriations.',
    assessment: 'Atopic dermatitis localized flare.',
    plan: 'Apply Hydrocortisone cream 2.5% BID for 10 days. Advise daily emollients.',
    icdCodes: ['EK30.0', '1D30']
  }
];

const SPECIALTY_PRESETS = {
  Cardiology: {
    transcription: 'Patient reports squeezing chest pain when climbing stairs, resolving after rest. No radiation to neck. BP is stable at 138/84. Normal heart sounds upon examination. Diagnostic ECG shows normal sinus rhythm.',
    subjective: '54yo male reports exertional chest discomfort (squeezing) provoked by stairs, relieved by rest.',
    objective: 'BP: 138/84 mmHg. Chest: Clear. Heart: Normal S1/S2. ECG: Normal sinus rhythm.',
    assessment: 'Stable angina pectoris.',
    plan: 'Outpatient myocardial perfusion stress test. Aspirin 81mg daily. Nitroglycerin 0.4mg PRN.',
    icdCodes: ['I20.9', 'Z03.89']
  },
  Dermatology: {
    transcription: 'Patient has an intensely itchy red patch on her left forearm spreading for three weeks. Using a new fragranced body wash. Dry plaques on elbow flexor with excoriations, no infection signs.',
    subjective: '29yo female with persistent pruritic rash on left forearm. Worsened by fragranced soap.',
    objective: 'Dry, scaly erythematous plaques on flexural left elbow. Excoriations present.',
    assessment: 'Atopic dermatitis. Contact irritant dermatitis.',
    plan: 'Stop fragranced soap. Hydrocortisone cream 2.5% BID for 10 days. Daily moisturizing.',
    icdCodes: ['EK30.0', '1D30']
  },
  Pediatrics: {
    transcription: 'Mother reports 4yo child has dry cough and low fever (100.8 F) since yesterday. Sluggish, refusing solid food but drinking water. Lungs clear, throat shows mild pharyngeal injection.',
    subjective: '4yo male with dry cough and mild fever (100.8 F) for 24 hours. Sluggish, refusing solids.',
    objective: 'Temp: 100.8°F (rectal). Throat: Mild pharyngeal injection. Lungs: Clear bilaterally.',
    assessment: 'Acute upper respiratory infection (URI). Low grade fever.',
    plan: 'Supportive care, hydration, rest. Acetaminophen 120mg/5mL suspension PRN for fever.',
    icdCodes: ['CA40.0', 'MB40.0']
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'subjective' | 'objective' | 'assessment' | 'plan'>('subjective');
  const [selectedSpecialty, setSelectedSpecialty] = useState<'Cardiology' | 'Dermatology' | 'Pediatrics'>('Cardiology');
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [soapNotes, setSoapNotes] = useState({ subjective: '', objective: '', assessment: '', plan: '' });
  const [icdCodes, setIcdCodes] = useState<string[]>([]);
  const [patientName, setPatientName] = useState('');
  const [visits, setVisits] = useState<VisitRecord[]>(INITIAL_VISITS);
  const [activeSubView, setActiveSubView] = useState<'record' | 'history'>('record');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success'>('idle');
  
  // Custom ICD Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ code: string; title: string }[]>([]);
  
  const transcriptionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle Recording simulation
  const startRecording = () => {
    setIsRecording(true);
    setTranscription('');
    setSoapNotes({ subjective: '', objective: '', assessment: '', plan: '' });
    setIcdCodes([]);
    setSyncStatus('idle');

    let charIndex = 0;
    const preset = SPECIALTY_PRESETS[selectedSpecialty];
    const fullText = preset.transcription;

    transcriptionTimerRef.current = setInterval(() => {
      if (charIndex < fullText.length) {
        setTranscription((prev) => prev + fullText.charAt(charIndex));
        charIndex++;
      } else {
        clearInterval(transcriptionTimerRef.current!);
        setIsRecording(false);
        // Autofill SOAP notes
        setSoapNotes({
          subjective: preset.subjective,
          objective: preset.objective,
          assessment: preset.assessment,
          plan: preset.plan
        });
        setIcdCodes(preset.icdCodes);
      }
    }, 40);
  };

  const stopRecording = () => {
    if (transcriptionTimerRef.current) clearInterval(transcriptionTimerRef.current);
    setIsRecording(false);
    // Fill remaining immediately
    const preset = SPECIALTY_PRESETS[selectedSpecialty];
    setTranscription(preset.transcription);
    setSoapNotes({
      subjective: preset.subjective,
      objective: preset.objective,
      assessment: preset.assessment,
      plan: preset.plan
    });
    setIcdCodes(preset.icdCodes);
  };

  const resetWorkspace = () => {
    if (transcriptionTimerRef.current) clearInterval(transcriptionTimerRef.current);
    setIsRecording(false);
    setTranscription('');
    setSoapNotes({ subjective: '', objective: '', assessment: '', plan: '' });
    setIcdCodes([]);
    setPatientName('');
    setSyncStatus('idle');
  };

  // Save active note to history log
  const handleSaveVisit = () => {
    if (!patientName) {
      alert('Please provide a patient name before saving.');
      return;
    }
    const newVisit: VisitRecord = {
      id: `v-${Date.now()}`,
      patientName,
      specialty: selectedSpecialty,
      date: new Date().toISOString().split('T')[0],
      subjective: soapNotes.subjective,
      objective: soapNotes.objective,
      assessment: soapNotes.assessment,
      plan: soapNotes.plan,
      icdCodes
    };
    setVisits([newVisit, ...visits]);
    resetWorkspace();
    setActiveSubView('history');
  };

  const handleDeleteVisit = (id: string) => {
    setVisits(visits.filter(v => v.id !== id));
  };

  const handleSyncEHR = () => {
    if (!soapNotes.subjective && !soapNotes.assessment) {
      alert('No clinical note data to sync.');
      return;
    }
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('success');
    }, 1500);
  };

  // ICD-11 manual search simulation
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const allCodes = [
        { code: 'I20.9', title: 'Angina pectoris, stable' },
        { code: 'Z03.89', title: 'Suspected cardiovascular disease' },
        { code: 'EK30.0', title: 'Atopic dermatitis, localized' },
        { code: '1D30', title: 'Pruritus of skin' },
        { code: 'CA40.0', title: 'Acute upper respiratory infection' },
        { code: 'MB40.0', title: 'Fever of unknown origin' },
        { code: 'I21.9', title: 'Acute myocardial infarction' },
        { code: 'J45.9', title: 'Asthma, unspecified' },
        { code: 'E11.9', title: 'Type 2 diabetes mellitus' },
        { code: 'I10', title: 'Essential hypertension' }
      ];
      const filtered = allCodes.filter(c => 
        c.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const addIcdCode = (code: string) => {
    if (!icdCodes.includes(code)) {
      setIcdCodes([...icdCodes, code]);
    }
    setSearchQuery('');
    setSearchResults([]);
  };

  const removeIcdCode = (code: string) => {
    setIcdCodes(icdCodes.filter(c => c !== code));
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-slate-800">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1.5px]">
                <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-[7px]">
                  <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 12H7L10 4L14 20L17 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                SpecScribe
              </span>
            </Link>
            <div className="mt-1.5 px-2 py-0.5 inline-block text-[9px] bg-cyan-950/60 text-cyan-400 rounded border border-cyan-500/20 font-semibold tracking-wider uppercase">
              Clinical Workspace
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <button 
              onClick={() => setActiveSubView('record')} 
              id="sidebar-record"
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeSubView === 'record' 
                  ? 'bg-slate-850 text-cyan-400 border border-slate-800' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-850/50'
              }`}
            >
              🎙️ Ambient Scribe
            </button>
            <button 
              onClick={() => setActiveSubView('history')} 
              id="sidebar-history"
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeSubView === 'history' 
                  ? 'bg-slate-850 text-cyan-400 border border-slate-800' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-850/50'
              }`}
            >
              📂 Patient Visits Log
            </button>
            <div className="pt-4 border-t border-slate-800 mt-4 px-4">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Integrations</span>
            </div>
            <a 
              href="#integrations"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
            >
              🔄 EHR Sync (Connected)
            </a>
            <a 
              href="#templates"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
            >
              📄 SOAP Custom Templates
            </a>
          </nav>
        </div>

        {/* Clinician Profile Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-400 text-xs shrink-0">
              SL
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">Dr. Sarah Lin, MD</h4>
              <p className="text-[10px] text-slate-500 truncate">Dermatology Specialist</p>
            </div>
          </div>
          <Link 
            href="/" 
            id="logout-btn"
            className="w-full text-center py-2 px-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded text-xs text-slate-400 hover:text-white transition-all font-semibold"
          >
            Logout Securely
          </Link>
        </div>
      </aside>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header status */}
        <header className="h-16 border-b border-slate-900 bg-slate-900/40 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-bold text-white">
            {activeSubView === 'record' ? 'Ambient Recording Session' : 'Visits History Database'}
          </h2>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block"></span>
              <span>FHIR Server: Epic Sync Active</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              HIPAA ID: BAA-2918-09
            </div>
          </div>
        </header>

        {/* Content Panel */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {activeSubView === 'record' ? (
            /* Ambient Scribe Sub-View */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Scribe Capture & Note Input Form */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Active Controls Card */}
                <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-1 text-center md:text-left">
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Patient Name / Identifier</label>
                    <input 
                      type="text" 
                      placeholder="Enter patient name..." 
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      id="patient-name-input"
                      className="block w-64 bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-700 outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1 text-center md:text-left">
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Specialty Model</label>
                    <select 
                      value={selectedSpecialty} 
                      onChange={(e) => setSelectedSpecialty(e.target.value as any)}
                      id="specialty-select"
                      className="block w-48 bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-sm text-slate-100 outline-none transition-colors"
                    >
                      <option value="Cardiology">❤️ Cardiology</option>
                      <option value="Dermatology">✨ Dermatology</option>
                      <option value="Pediatrics">🧸 Pediatrics</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3">
                    {isRecording ? (
                      <button 
                        onClick={stopRecording} 
                        id="btn-stop-recording"
                        className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-semibold text-xs transition-all shadow-md shadow-red-950/20 flex items-center gap-1.5 animate-pulse"
                      >
                        ⏹️ Stop & Auto-Draft
                      </button>
                    ) : (
                      <button 
                        onClick={startRecording} 
                        id="btn-start-recording"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-950/30 flex items-center gap-1.5"
                      >
                        🎙️ Start Ambient Record
                      </button>
                    )}
                    <button 
                      onClick={resetWorkspace} 
                      id="btn-reset-workspace"
                      className="px-4 py-2.5 rounded-full bg-slate-950 hover:bg-slate-850 border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white transition-all"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Live Transcription Box */}
                <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Live Ambient Dialogue Capture</span>
                    {isRecording && (
                      <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></span>
                        Listening...
                      </span>
                    )}
                  </div>
                  <div className="bg-slate-950/60 rounded-lg p-4 border border-slate-850 min-h-[100px] max-h-[150px] overflow-y-auto">
                    {transcription ? (
                      <p className="text-xs text-slate-300 leading-relaxed italic">{transcription}</p>
                    ) : (
                      <p className="text-xs text-slate-650 leading-relaxed italic text-center py-6">
                        No audio feed. Click "Start Ambient Record" to capture patient discussion.
                      </p>
                    )}
                  </div>
                </div>

                {/* Editable SOAP Note Tabs Container */}
                <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
                  
                  {/* Tab selectors */}
                  <div className="flex border-b border-slate-800 bg-slate-950/50">
                    {(['subjective', 'objective', 'assessment', 'plan'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        id={`tab-soap-${tab}`}
                        className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                          activeTab === tab 
                            ? 'text-cyan-400 border-cyan-500 bg-slate-900' 
                            : 'text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/30'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Tab Text Editors */}
                  <div className="p-6">
                    {(['subjective', 'objective', 'assessment', 'plan'] as const).map((tab) => {
                      if (activeTab !== tab) return null;
                      return (
                        <div key={tab} className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                            Edit {tab} details
                          </label>
                          <textarea
                            value={soapNotes[tab]}
                            onChange={(e) => setSoapNotes({ ...soapNotes, [tab]: e.target.value })}
                            id={`textarea-soap-${tab}`}
                            rows={6}
                            placeholder={`Generated ${tab} information will appear here once audio concludes...`}
                            className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded-lg p-4 text-xs text-slate-200 placeholder-slate-700 outline-none leading-relaxed resize-none focus:ring-1 focus:ring-cyan-500/20"
                          />
                        </div>
                      );
                    })}

                    {/* Quick Save Actions */}
                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-800">
                      <p className="text-[10px] text-slate-500">
                        You can manually edit this note or sync it to the patient's EHR records on the right.
                      </p>
                      <button 
                        onClick={handleSaveVisit}
                        id="btn-save-patient-visit"
                        className="px-4 py-2 rounded bg-cyan-950 text-cyan-400 hover:bg-cyan-900 border border-cyan-500/20 text-xs font-bold transition-colors"
                      >
                        💾 Save & Record Visit
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column: ICD Mappings & EHR Sync Panel */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* ICD-11 Diagnosis Codes Panel */}
                <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="border-b border-slate-850 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Diagnostic Codes (ICD-11)</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Identified symptoms and classification mappings</p>
                  </div>

                  {/* Active List */}
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                    {icdCodes.length > 0 ? (
                      icdCodes.map((code) => (
                        <div key={code} className="flex justify-between items-center p-2 rounded bg-slate-950 border border-slate-850 text-xs">
                          <div className="flex items-center gap-2 font-mono">
                            <span className="px-1.5 py-0.5 rounded bg-teal-950 border border-teal-500/30 text-teal-400 font-bold">{code}</span>
                            <span className="text-slate-300 truncate max-w-[120px] inline-block">
                              {code === 'I20.9' ? 'Angina pectoris' : 
                               code === 'Z03.89' ? 'Cardio observation' :
                               code === 'EK30.0' ? 'Atopic dermatitis' :
                               code === '1D30' ? 'Pruritus' :
                               code === 'CA40.0' ? 'Acute URI' :
                               code === 'MB40.0' ? 'Fever unspecified' : 'Manual code'}
                            </span>
                          </div>
                          <button 
                            onClick={() => removeIcdCode(code)}
                            className="text-red-400 hover:text-red-300 font-bold px-1.5 py-0.5 text-[10px] bg-red-950/20 border border-red-500/20 rounded"
                          >
                            Remove
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-[10px] text-slate-650 italic text-center py-4">No diagnostic codes tagged.</p>
                    )}
                  </div>

                  {/* Manual search and add */}
                  <div className="space-y-2 relative">
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Search Code manually</label>
                    <input 
                      type="text" 
                      placeholder="Search ICD-11 or diagnosis..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/50 rounded p-2 text-xs text-slate-300 placeholder-slate-700 outline-none"
                    />

                    {/* Search Results drop */}
                    {searchResults.length > 0 && (
                      <div className="absolute left-0 bottom-full mb-1 w-full bg-slate-900 border border-slate-850 rounded shadow-xl z-20 max-h-[150px] overflow-y-auto p-1.5 space-y-1">
                        {searchResults.map((r) => (
                          <button
                            key={r.code}
                            onClick={() => addIcdCode(r.code)}
                            className="w-full text-left p-1.5 rounded hover:bg-slate-800 text-[10px] flex justify-between items-center"
                          >
                            <span className="font-mono font-bold text-teal-400">{r.code}</span>
                            <span className="text-slate-300 truncate max-w-[150px]">{r.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* EHR Sync Actions Panel */}
                <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="border-b border-slate-850 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">EHR Server Sync</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Push completed SOAP records directly</p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Target Integration Client</label>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400">
                      <span className="p-2 rounded bg-slate-950 border border-cyan-500/20 text-cyan-400 font-bold text-center">Epic FHIR</span>
                      <span className="p-2 rounded bg-slate-950 border border-slate-850 text-center opacity-40">Cerner API</span>
                      <span className="p-2 rounded bg-slate-950 border border-slate-850 text-center opacity-40">AthenaHealth</span>
                      <span className="p-2 rounded bg-slate-950 border border-slate-850 text-center opacity-40">eClinicalWorks</span>
                    </div>
                  </div>

                  <button
                    onClick={handleSyncEHR}
                    id="btn-sync-ehr"
                    disabled={syncStatus === 'syncing'}
                    className="w-full py-2.5 px-4 rounded font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all flex items-center justify-center gap-1.5"
                  >
                    {syncStatus === 'syncing' ? (
                      <>
                        <svg className="animate-spin h-3 w-3 text-slate-950" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Syncing API...
                      </>
                    ) : syncStatus === 'success' ? (
                      '✓ Note Pushed to Epic'
                    ) : (
                      '🔄 Sync Note to EHR Client'
                    )}
                  </button>

                  {syncStatus === 'success' && (
                    <div className="p-2.5 rounded bg-teal-950/40 border border-teal-500/20 text-[10px] text-teal-300 text-center">
                      Success: Patient visit note pushed and logged under EHR record reference ID: **Epic-S-9018**
                    </div>
                  )}
                </div>

              </div>

            </div>
          ) : (
            /* Patient Visits History Sub-View */
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">Patient Visits Log</h3>
                  <p className="text-xs text-slate-500 mt-1">Archived generated SOAP notes from past consultations</p>
                </div>
                <button
                  onClick={() => setActiveSubView('record')}
                  className="px-4 py-2 bg-cyan-950 text-cyan-400 hover:bg-cyan-900 rounded text-xs font-bold border border-cyan-500/20 transition-all"
                >
                  + New Record Session
                </button>
              </div>

              {visits.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-widest text-[9px] font-bold">
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Patient ID/Name</th>
                        <th className="py-3 px-4">Specialty</th>
                        <th className="py-3 px-4">ICD-11 Mappings</th>
                        <th className="py-3 px-4">Clinical Note Summary</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {visits.map((v) => (
                        <tr key={v.id} className="hover:bg-slate-850/40 text-slate-300">
                          <td className="py-4 px-4 font-mono font-medium text-slate-500">{v.date}</td>
                          <td className="py-4 px-4 font-bold text-white">{v.patientName}</td>
                          <td className="py-4 px-4">{v.specialty}</td>
                          <td className="py-4 px-4">
                            <div className="flex gap-1">
                              {v.icdCodes.map(code => (
                                <span key={code} className="px-1.5 py-0.5 rounded bg-teal-950 border border-teal-500/20 text-teal-400 font-mono text-[9px] font-bold">
                                  {code}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-4 px-4 max-w-xs truncate text-slate-400">
                            {v.subjective}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => {
                                setSoapNotes({
                                  subjective: v.subjective,
                                  objective: v.objective,
                                  assessment: v.assessment,
                                  plan: v.plan
                                });
                                setIcdCodes(v.icdCodes);
                                setPatientName(v.patientName);
                                setSelectedSpecialty(v.specialty as any);
                                setActiveSubView('record');
                              }}
                              className="text-cyan-400 hover:text-cyan-300 mr-4 font-semibold"
                            >
                              Load Scribe
                            </button>
                            <button
                              onClick={() => handleDeleteVisit(v.id)}
                              className="text-red-400 hover:text-red-300 font-semibold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-600">
                  📁 No saved clinical visit history found in this session database.
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
