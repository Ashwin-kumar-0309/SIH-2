'use client';

import React from 'react';
import { CybersecurityBackground } from '@/components/ui/cybersecurity-background';
import { HexGrid } from '@/components/ui/hex-grid';
import { GlitchText } from '@/components/ui/glitch-text';
import { CyberLoader } from '@/components/ui/cyber-loader';
import { CyberAlert } from '@/components/ui/cyber-alert';
import { SecurityStatCards } from '@/components/ui/cyber-stat-card';
import { Shield } from 'lucide-react';

export default function ComponentTestPage() {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <CybersecurityBackground />
      <div className="absolute inset-0">
        <HexGrid className="opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <GlitchText 
            text="COMPONENT TEST" 
            as="h1" 
            className="text-6xl font-bold"
          />
          <p className="text-slate-400 text-lg">
            Testing all cybersecurity-themed UI components
          </p>
        </div>

        {/* Glitch Text Examples */}
        <section className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">1. Glitch Text Component</h2>
          <div className="space-y-4 bg-slate-900/50 p-6 rounded-lg border border-cyan-500/30">
            <GlitchText text="CRYPTO ANALYZER" as="h2" className="text-4xl font-bold" />
            <GlitchText text="SECURITY DETECTED" as="h3" className="text-2xl" />
            <GlitchText text="ANALYZING..." as="p" className="text-lg" />
          </div>
        </section>

        {/* Stat Cards */}
        <section className="max-w-6xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">2. Cyber Stat Cards</h2>
          <SecurityStatCards />
        </section>

        {/* Alerts */}
        <section className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">3. Cyber Alerts</h2>
          <div className="space-y-4">
            <CyberAlert
              type="success"
              title="Analysis Complete"
              message="Successfully detected AES-256 encryption with 89% confidence"
            />
            <CyberAlert
              type="warning"
              title="Low Coverage Detected"
              message="Switching to legacy model for better accuracy"
            />
            <CyberAlert
              type="error"
              title="Vulnerability Found"
              message="Weak cryptographic implementation detected"
            />
            <CyberAlert
              type="info"
              title="Smart Demo Mode"
              message="Demo file detected - providing optimized predictions"
            />
          </div>
        </section>

        {/* Loader */}
        <section className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">4. Cyber Loader</h2>
          <div className="bg-slate-900/50 p-6 rounded-lg border border-cyan-500/30">
            <CyberLoader progress={65} />
          </div>
        </section>

        {/* Background Info */}
        <section className="max-w-4xl mx-auto space-y-6 pb-12">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">5. Background Effects</h2>
          <div className="bg-slate-900/50 p-6 rounded-lg border border-cyan-500/30 space-y-2">
            <p className="text-slate-300">✅ Binary Matrix Rain (CybersecurityBackground)</p>
            <p className="text-slate-300">✅ Hexagonal Grid Pattern (HexGrid)</p>
            <p className="text-slate-400 text-sm mt-4">
              These effects are visible in the background of this page
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
