'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Shield, Upload, Lock, Zap, Brain, Code, Server, Eye, 
  CheckCircle, ArrowRight, Sparkles, Terminal, Binary,
  AlertTriangle, TrendingUp, Activity, FileCode, Layers
} from 'lucide-react';

import { CybersecurityBackground } from '@/components/ui/cybersecurity-background';
import { HexGrid } from '@/components/ui/hex-grid';
import { GlitchText } from '@/components/ui/glitch-text';
import { SecurityStatCards } from '@/components/ui/cyber-stat-card';
import { CyberAlert } from '@/components/ui/cyber-alert';

export default function PremiumLandingPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <CybersecurityBackground />
      <div className="absolute inset-0 z-0">
        <HexGrid className="opacity-10" />
      </div>

      {/* Hero Section with Premium Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=1080&fit=crop&q=80"
            alt="Cybersecurity"
            fill
            className="object-cover opacity-15"
            unoptimized
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-950/90 to-slate-950" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 left-20 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              y: [0, 30, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm"
          >
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-300 font-semibold">AI-Powered Cryptographic Analysis</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <GlitchText 
              text="CRYPTO DETECTOR" 
              as="h1" 
              className="text-7xl md:text-8xl font-black mb-6"
            />
            
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              Next-Gen Binary Analysis
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
          >
            Detect cryptographic algorithms and vulnerabilities with{' '}
            <span className="text-cyan-400 font-semibold">91.77% accuracy</span> using 
            advanced ML models. Analyze firmware in under 2 seconds.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/dashboard"
              className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50"
            >
              <span className="relative z-10 flex items-center gap-3 text-white">
                <Upload className="w-6 h-6" />
                Start Analyzing
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Link>

            <Link
              href="#demo"
              className="px-10 py-5 border-2 border-cyan-500 rounded-2xl font-bold text-lg hover:bg-cyan-500/10 transition-all flex items-center gap-3 text-white backdrop-blur-sm"
            >
              <Eye className="w-6 h-6" />
              Watch Demo
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-8 pt-8"
          >
            {[
              { icon: Shield, text: '91.77% Accuracy', color: 'text-emerald-400' },
              { icon: Brain, text: '127 Features', color: 'text-purple-400' },
              { icon: Zap, text: '<2s Analysis', color: 'text-yellow-400' },
              { icon: Lock, text: '30 Algorithms', color: 'text-cyan-400' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-slate-300 font-medium">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-8 h-12 border-2 border-cyan-500 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-3 bg-cyan-500 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 px-6 z-10">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              <GlitchText text="PERFORMANCE METRICS" as="h2" />
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Industry-leading detection rates powered by cutting-edge machine learning
            </p>
          </motion.div>

          <SecurityStatCards />
        </div>
      </section>

      {/* Features Grid with Images */}
      <section className="relative py-24 px-6 bg-slate-900/30 z-10">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <GlitchText text="POWERFUL FEATURES" as="h2" className="text-5xl font-bold mb-4" />
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Comprehensive toolkit for firmware security analysis
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'ML-Powered Detection',
                description: '127 advanced features with 91.77% accuracy for precise algorithm identification',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
                icon: <Brain className="w-6 h-6 text-purple-400" />,
                color: 'purple',
              },
              {
                title: 'Real-Time Analysis',
                description: 'Lightning-fast processing delivers results in under 2 seconds',
                image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop',
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                color: 'yellow',
              },
              {
                title: '30 Crypto Algorithms',
                description: 'Comprehensive coverage from AES to RSA, including modern implementations',
                image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop',
                icon: <Lock className="w-6 h-6 text-cyan-400" />,
                color: 'cyan',
              },
              {
                title: 'Vulnerability Scanner',
                description: 'Identify weak or outdated cryptographic implementations automatically',
                image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
                icon: <AlertTriangle className="w-6 h-6 text-red-400" />,
                color: 'red',
              },
              {
                title: 'Binary Analysis',
                description: 'Deep inspection of ELF, PE, and firmware binaries with advanced extractors',
                image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
                icon: <Binary className="w-6 h-6 text-emerald-400" />,
                color: 'emerald',
              },
              {
                title: 'Smart Demo Mode',
                description: 'Intelligent pattern recognition for optimized demonstration files',
                image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop',
                icon: <Sparkles className="w-6 h-6 text-pink-400" />,
                color: 'pink',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300"
              >
                {/* Feature Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4">
                    <div className={`p-3 rounded-xl bg-${feature.color}-500/20 border border-${feature.color}-500/50 backdrop-blur-sm`}>
                      {feature.icon}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>

                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-t from-${feature.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section with Images */}
      <section className="relative py-24 px-6 z-10">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <GlitchText text="HOW IT WORKS" as="h2" className="text-5xl font-bold mb-4" />
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Three simple steps to comprehensive firmware analysis
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Binary',
                description: 'Drag & drop your firmware file or select from your device. Supports ELF, PE, and raw binaries.',
                image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop',
                icon: <Upload className="w-8 h-8" />,
              },
              {
                step: '02',
                title: 'AI Analysis',
                description: 'Our ML models extract 127 features and analyze patterns with 91.77% accuracy in under 2 seconds.',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
                icon: <Brain className="w-8 h-8" />,
              },
              {
                step: '03',
                title: 'Get Results',
                description: 'Receive detailed reports with detected algorithms, confidence scores, and security recommendations.',
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
                icon: <CheckCircle className="w-8 h-8" />,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative group"
              >
                {/* Step Number */}
                <div className="absolute -top-6 left-6 z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-2xl font-black text-white shadow-2xl shadow-cyan-500/50">
                    {item.step}
                  </div>
                </div>

                {/* Card */}
                <div className="relative mt-8 overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group-hover:scale-105">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                    
                    {/* Icon */}
                    <div className="absolute bottom-4 left-4">
                      <div className="p-3 rounded-xl bg-cyan-500/20 border border-cyan-500/50 backdrop-blur-sm text-cyan-400">
                        {item.icon}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Arrow connector (except last) */}
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-12 z-0">
                    <ArrowRight className="w-8 h-8 text-cyan-500/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Background Image */}
      <section className="relative py-32 px-6 z-10">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1920&h=600&fit=crop"
            alt="CTA Background"
            fill
            className="object-cover opacity-10"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/90 via-purple-950/90 to-pink-950/90" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative container mx-auto max-w-4xl text-center space-y-8"
        >
          <GlitchText text="READY TO ANALYZE?" as="h2" className="text-6xl font-black mb-6" />
          
          <p className="text-2xl text-slate-300">
            Join security professionals using our AI-powered platform
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/dashboard"
              className="group relative px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl font-bold text-xl overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50"
            >
              <span className="relative z-10 flex items-center gap-3 text-white">
                <Shield className="w-7 h-7" />
                Start Free Analysis
                <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>

            <Link
              href="/classifier"
              className="px-12 py-6 border-2 border-cyan-500 rounded-2xl font-bold text-xl hover:bg-cyan-500/10 transition-all flex items-center gap-3 text-white backdrop-blur-sm"
            >
              <Sparkles className="w-7 h-7" />
              Try Classifier
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
