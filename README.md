# SpecScribe — Ambient AI Medical Scribe for Niche Specialists

SpecScribe is an ambient AI clinical documentation platform that listens to patient consultations, drafts structured specialty clinical notes (SOAP), and maps accurate ICD-11 diagnostic billing codes in real-time. Built specifically for cardiologists, dermatologists, pediatricians, and niche healthcare specialists.

## 🚀 Key Features

- **Ambient Acoustic Capture**: Natural conversation listening with background noise filtering.
- **Sub-Specialty Taxonomy Models**: Fine-tuned LLM classification for cardiology, dermatology, pediatrics, and orthopedics.
- **Autonomous ICD-11 Diagnostic Tagging**: Real-time diagnostic mapping to reduce claim denials.
- **FHIR / EHR Interoperability**: Direct integration pathways for Epic, Cerner, and AthenaHealth networks.
- **HIPAA Compliant Architecture**: End-to-end encryption (AES-256 at rest, TLS 1.3 in transit) with transient audio processing.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Components**: React 19, Tailwind CSS v4, Lucide Icons
- **Language**: TypeScript
- **Deployment**: Static Export configured for Netlify & Edge CDN hosting

## 💻 Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build production bundle
npm run build
```

## 🌐 Production Deployment

This repository is pre-configured with `netlify.toml` for zero-config Netlify continuous deployment:
- **Build command**: `npm run build`
- **Publish directory**: `out`

---
© 2026 SpecScribe Inc. HIPAA Compliant Architecture.
