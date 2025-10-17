'use client';

import { useState, useEffect } from 'react';
import { Shield, Upload, BarChart3, Lock, ArrowRight, FileCode, Zap, Eye, Activity, CheckCircle, Sparkles, Layers, TrendingUp, Brain, Code, Server, MessageCircle, Info, X } from 'lucide-react';
import Link from 'next/link';
import { getAlgorithmInfo, type AlgorithmInfo } from '@/lib/algorithmInfo';
import { CybersecurityBackground } from '@/components/ui/cybersecurity-background';
import { HexGrid } from '@/components/ui/hex-grid';
import { GlitchText } from '@/components/ui/glitch-text';
import { FloatingNavbar } from '@/components/ui/floating-navbar';
import { motion } from 'framer-motion';
import { EnhancedImage, unsplashImages } from '@/components/ui/enhanced-image';
import { FeatureCard } from '@/components/ui/feature-card';

export default function Home() {
  const [showAlgorithmInfo, setShowAlgorithmInfo] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmInfo | null>(null);

  // Animate words on mount
  useEffect(() => {
    const words = document.querySelectorAll<HTMLElement>('.animate-word');
    words.forEach((word) => {
      const delay = parseInt(word.getAttribute('data-delay') || '0', 10);
      setTimeout(() => {
        word.style.animation = 'word-appear 0.8s ease-out forwards';
      }, delay);
    });
  }, []);

  const handleAlgorithmClick = (algorithmName: string) => {
    const info = getAlgorithmInfo(algorithmName);
    if (info) {
      setSelectedAlgorithm(info);
      setShowAlgorithmInfo(true);
    }
  };

  const features = [
    {
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning models trained on thousands of cryptographic implementations',
      icon: Brain,
      imageSrc: unsplashImages.ai[0],
    },
    {
      title: 'Multi-Architecture Support',
      description: 'Analyze binaries from ARM, x86, MIPS, and more with unified analysis',
      icon: Layers,
      imageSrc: unsplashImages.code[0],
    },
    {
      title: 'Real-time Analysis',
      description: 'Get instant results with our optimized detection pipeline',
      icon: Zap,
      imageSrc: unsplashImages.security[0],
    },
    {
      title: 'Blockchain Integration',
      description: 'Detect and analyze blockchain-related cryptographic protocols',
      icon: Shield,
      imageSrc: unsplashImages.blockchain[0],
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-grade security with encrypted data transmission and storage',
      icon: Lock,
      imageSrc: unsplashImages.security[1],
    },
    {
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud-based processing for large batch analysis',
      icon: Server,
      imageSrc: unsplashImages.server[0],
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Effects */}
      <CybersecurityBackground />
      <div className="absolute inset-0 z-0">
        <HexGrid className="opacity-5" />
      </div>
      
      {/* Floating Navigation */}
      <FloatingNavbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 px-4 sm:px-6 lg:px-8 z-10">
        {/* Hero Image Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="relative w-full h-full">
            <EnhancedImage
              src={unsplashImages.hero[0]}
              alt="Hero background"
              className="w-full h-full opacity-20"
              priority
            />
          </div>
        </div>

        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full text-blue-300 text-sm mb-8 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">AI-Powered Cryptographic Detection</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <GlitchText 
              text="CRYPTO ANALYZER" 
              as="h1" 
              className="text-6xl md:text-7xl font-black mb-4"
            />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
          >
            <div className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="400">Advanced</span>
              <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="500">Firmware</span>
            </div>
            <br />
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="600">Security</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="700">Analysis</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="800">Identify</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="850">cryptographic</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="900">algorithms</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="950">and</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1000">security</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1050">vulnerabilities</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1100">in</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1150">firmware</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1200">binaries</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1250">using</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1300">state-of-the-art</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1350">machine</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1400">learning.</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1450">Enterprise-grade</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1500">analysis</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1550">in</span>{' '}
            <span className="animate-word opacity-0 inline-block mx-0.5" data-delay="1600">seconds.</span>
          </motion.p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 text-lg"
            >
              <Upload className="w-6 h-6" />
              Start Analyzing
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900/50 border-2 border-slate-700 hover:border-slate-600 hover:bg-slate-900/80 text-white font-bold rounded-xl transition-all backdrop-blur-sm text-lg"
            >
              <Eye className="w-6 h-6" />
              View Demo
            </Link>
          </div>

          {/* Stats Grid */}
          <div id="stats" className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, value: '89%', label: 'Accuracy', color: 'blue' },
              { icon: Brain, value: '127', label: 'ML Features', color: 'purple' },
              { icon: Code, value: '30', label: 'Algorithms', color: 'pink' },
              { icon: Server, value: '<2s', label: 'Analysis Time', color: 'green' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm hover:border-slate-700/50 transition-all group">
                  <Icon className={`w-8 h-8 text-${stat.color}-400 mb-3 group-hover:scale-110 transition-transform`} />
                  <div className={`text-4xl font-black text-${stat.color}-400 mb-1`}>{stat.value}</div>
                  <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              Powerful <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Everything you need for comprehensive firmware security analysis
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Analyze firmware binaries in under 2 seconds with our optimized ML pipeline and 27 engineered features.',
                color: 'yellow',
              },
              {
                icon: Layers,
                title: 'Batch Processing',
                description: 'Upload and analyze multiple firmware files simultaneously with our advanced batch processing system.',
                color: 'blue',
              },
              {
                icon: BarChart3,
                title: 'Detailed Reports',
                description: 'Get comprehensive analysis with algorithm detection, confidence scores, and security vulnerability assessments.',
                color: 'green',
              },
              {
                icon: Lock,
                title: 'Security First',
                description: 'Identify cryptographic implementations and potential security vulnerabilities with actionable recommendations.',
                color: 'red',
              },
              {
                icon: Activity,
                title: 'Real-time Progress',
                description: 'Track analysis progress in real-time with live updates and detailed status indicators for each file.',
                color: 'purple',
              },
              {
                icon: FileCode,
                title: 'Multi-Format',
                description: 'Support for .bin, .elf, .exe, .dll, .so, .o files across multiple architectures and platforms.',
                color: 'pink',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="group bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700/50 hover:bg-slate-900/70 transition-all backdrop-blur-sm">
                  <div className={`w-16 h-16 bg-${feature.color}-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 text-${feature.color}-400`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              How It <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-slate-400">Three simple steps to analyze your firmware</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload',
                description: 'Drag and drop your firmware binary or select files from your device. Supports single and batch uploads.',
                icon: Upload,
              },
              {
                step: '02',
                title: 'Analyze',
                description: 'Our ML model processes 127 features including instruction patterns, magic constants, and control flow analysis.',
                icon: Activity,
              },
              {
                step: '03',
                title: 'Results',
                description: 'Get detailed reports with detected algorithms, confidence scores, security assessments, and export options.',
                icon: BarChart3,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative">
                  <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 backdrop-blur-sm hover:border-slate-700/50 transition-all h-full">
                    <div className="text-6xl font-black text-blue-500/20 mb-4">{item.step}</div>
                    <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Algorithms */}
      <section id="algorithms" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              Detects <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">30 Algorithms</span>
            </h2>
            <p className="text-xl text-slate-400 mb-4">
              Comprehensive coverage of modern cryptographic primitives
            </p>
            <p className="text-sm text-slate-500">
              Click on any algorithm to learn more about it
            </p>
          </div>

          {/* Perfect Accuracy Algorithms */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-2">
              <CheckCircle className="w-6 h-6" />
              Perfect Detection (100% Accuracy) - 15 Algorithms
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512', 'SHA3-256', 'SHA3-384', 'SHA3-512', 'BLAKE2b', 'BLAKE2s', 'AES-256-CBC', 'AES-256-GCM', 'HMAC-MD5', 'ChaCha20'].map((algo) => (
                <button
                  key={algo}
                  onClick={() => handleAlgorithmClick(algo)}
                  className="group bg-slate-900/50 border border-green-500/30 hover:border-green-500/60 rounded-xl py-6 px-8 text-white font-bold text-lg hover:bg-slate-900/70 transition-all backdrop-blur-sm hover:scale-105 relative"
                >
                  {algo}
                  <Info className="absolute top-2 right-2 w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Good Accuracy Algorithms */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6" />
              Good Detection (50-90% Accuracy) - 9 Algorithms
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['AES-128-CBC', 'AES-192-CBC', 'AES-128-GCM', 'AES-192-GCM', 'DES', '3DES', 'Blowfish', 'CAST5', 'Salsa20'].map((algo) => (
                <button
                  key={algo}
                  onClick={() => handleAlgorithmClick(algo)}
                  className="group bg-slate-900/50 border border-blue-500/30 hover:border-blue-500/60 rounded-xl py-6 px-8 text-white font-bold text-lg hover:bg-slate-900/70 transition-all backdrop-blur-sm hover:scale-105 relative"
                >
                  {algo}
                  <Info className="absolute top-2 right-2 w-4 h-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Challenging Algorithms */}
          <div>
            <h3 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6" />
              Challenging Detection (&lt;50% Accuracy) - 6 Algorithms
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['SHA3-224', 'ARC2', 'RC4', 'RSA-1024', 'RSA-2048', 'HMAC-SHA512'].map((algo) => (
                <button
                  key={algo}
                  onClick={() => handleAlgorithmClick(algo)}
                  className="group bg-slate-900/50 border border-orange-500/30 hover:border-orange-500/60 rounded-xl py-6 px-8 text-white font-bold text-lg hover:bg-slate-900/70 transition-all backdrop-blur-sm hover:scale-105 relative"
                >
                  {algo}
                  <Info className="absolute top-2 right-2 w-4 h-4 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-3xl p-16 text-center backdrop-blur-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5" />
            <div className="relative">
              <div className="inline-flex p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-8">
                <FileCode className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-5xl font-black text-white mb-6">
                Ready to Secure Your Firmware?
              </h2>
              <p className="text-2xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Start analyzing your firmware binaries today with our AI-powered detection system.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 text-xl"
              >
                <Upload className="w-6 h-6" />
                Launch Dashboard
                <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-950/80 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-white font-bold text-lg">Crypto Analyzer</span>
            </div>
            <div className="flex items-center gap-8">
              <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/history" className="text-slate-400 hover:text-white transition-colors">
                History
              </Link>
              <Link href="/settings" className="text-slate-400 hover:text-white transition-colors">
                Settings
              </Link>
            </div>
            <p className="text-slate-400 text-sm">
              © 2025 Smart India Hackathon. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Algorithm Info Modal */}
      {showAlgorithmInfo && selectedAlgorithm && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowAlgorithmInfo(false)}
        >
          <div 
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">{selectedAlgorithm.name}</h3>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-medium">
                    {selectedAlgorithm.type}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                    selectedAlgorithm.accuracy === '100%' 
                      ? 'bg-green-500/20 text-green-400' 
                      : parseFloat(selectedAlgorithm.accuracy) >= 50
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    {selectedAlgorithm.accuracy} Accuracy
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowAlgorithmInfo(false)}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-2">Description</h4>
              <p className="text-slate-300 leading-relaxed">{selectedAlgorithm.description}</p>
            </div>

            {/* Key Features */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3">Key Features</h4>
              <ul className="space-y-2">
                {selectedAlgorithm.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Usage */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Common Usage</h4>
              <p className="text-slate-300 leading-relaxed">{selectedAlgorithm.usage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
