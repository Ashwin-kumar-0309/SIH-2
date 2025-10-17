// Example: Enhanced Landing Page with Cybersecurity Theme
// File: src/app/page-enhanced.tsx

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Lock, Zap, Terminal, Upload, ArrowRight } from 'lucide-react';

// Import new cyber components
import { CybersecurityBackground } from '@/components/ui/cybersecurity-background';
import { HexGrid } from '@/components/ui/hex-grid';
import { GlitchText } from '@/components/ui/glitch-text';
import { CyberLoader } from '@/components/ui/cyber-loader';
import { CyberAlert } from '@/components/ui/cyber-alert';
import { SecurityStatCards } from '@/components/ui/cyber-stat-card';

export default function EnhancedPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleFileUpload = () => {
    setIsAnalyzing(true);
    setProgress(0);
    
    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Animated Background */}
      <CybersecurityBackground />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6">
        <HexGrid className="opacity-20" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center space-y-8 max-w-5xl"
        >
          {/* Glitch Title */}
          <GlitchText 
            text="CRYPTO DETECTOR" 
            as="h1" 
            className="text-7xl md:text-8xl font-bold mb-4"
          />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
          >
            Advanced <span className="text-cyan-400 font-semibold">ML-powered</span> binary analysis 
            for detecting cryptographic algorithms and vulnerabilities
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
          >
            <button
              onClick={handleFileUpload}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Analyze Binary
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>

            <button className="px-8 py-4 border-2 border-cyan-500 rounded-lg font-semibold text-lg hover:bg-cyan-500/10 transition-all flex items-center gap-2">
              Learn More
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Security Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/10 border border-emerald-500/50 rounded-full text-emerald-400"
          >
            <Shield className="w-5 h-5" />
            <span className="font-mono text-sm">91.77% Accuracy | 127 Features | 30 Algorithms</span>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-cyan-500 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="relative py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Performance Metrics
          </h2>
          <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
            Industry-leading accuracy with cutting-edge machine learning models
          </p>
          
          <SecurityStatCards />
        </motion.div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="relative py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <GlitchText text="KEY FEATURES" as="h2" />
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Advanced Detection',
                description: 'ML models trained on 127 features for accurate crypto algorithm identification',
                color: 'cyan',
              },
              {
                icon: Zap,
                title: 'Real-time Analysis',
                description: 'Lightning-fast binary processing with results in under 2 seconds',
                color: 'yellow',
              },
              {
                icon: Lock,
                title: '30 Algorithms',
                description: 'Comprehensive coverage of modern cryptographic implementations',
                color: 'purple',
              },
              {
                icon: Terminal,
                title: 'CLI & API',
                description: 'Flexible integration options for automated workflows',
                color: 'emerald',
              },
              {
                icon: Shield,
                title: 'Vulnerability Detection',
                description: 'Identify weak or outdated cryptographic practices',
                color: 'pink',
              },
              {
                icon: Lock,
                title: 'Smart Demo Mode',
                description: 'Intelligent pattern recognition for demo files',
                color: 'blue',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`
                  relative group p-6 rounded-xl
                  bg-gradient-to-br from-slate-800/50 to-slate-900/50
                  border border-${feature.color}-500/30
                  hover:border-${feature.color}-500/60
                  backdrop-blur-sm
                  transition-all duration-300
                `}
              >
                <div className={`inline-flex p-3 rounded-lg bg-${feature.color}-500/10 mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
                </div>
                
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>

                {/* Hover effect */}
                <motion.div
                  className={`absolute inset-0 rounded-xl bg-${feature.color}-500/5 opacity-0 group-hover:opacity-100 transition-opacity`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Modal */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-cyan-500/50 rounded-2xl p-8 max-w-2xl w-full"
          >
            <CyberLoader progress={progress} />
          </motion.div>
        </motion.div>
      )}

      {/* Alerts Demo (Remove or hide in production) */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <h3 className="text-2xl font-bold mb-6 text-center">System Alerts</h3>
          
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
            type="info"
            title="Smart Demo Mode"
            message="Demo file detected - providing optimized predictions"
          />
        </div>
      </section>
    </div>
  );
}
