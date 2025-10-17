'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Zap, Terminal, Binary, Bug, AlertTriangle, CheckCircle2 } from 'lucide-react';

const securityMessages = [
  { icon: Shield, text: 'Analyzing binary signatures...', color: 'text-cyan-400' },
  { icon: Lock, text: 'Detecting cryptographic algorithms...', color: 'text-emerald-400' },
  { icon: Zap, text: 'Processing instruction patterns...', color: 'text-yellow-400' },
  { icon: Terminal, text: 'Extracting features...', color: 'text-purple-400' },
  { icon: Binary, text: 'Running ML inference...', color: 'text-blue-400' },
  { icon: Bug, text: 'Scanning for vulnerabilities...', color: 'text-orange-400' },
  { icon: AlertTriangle, text: 'Validating security metrics...', color: 'text-red-400' },
  { icon: CheckCircle2, text: 'Finalizing analysis...', color: 'text-green-400' },
];

interface CyberLoaderProps {
  progress?: number;
  message?: string;
}

export const CyberLoader: React.FC<CyberLoaderProps> = ({ progress, message }) => {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % securityMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = securityMessages[currentMessage].icon;

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      {/* Animated Hexagon Spinner */}
      <div className="relative w-32 h-32">
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="cyberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="none"
              stroke="url(#cyberGradient)"
              strokeWidth="2"
              opacity="0.8"
            />
            <polygon
              points="50,15 85,32.5 85,67.5 50,85 15,67.5 15,32.5"
              fill="none"
              stroke="url(#cyberGradient)"
              strokeWidth="1.5"
              opacity="0.6"
            />
          </svg>
        </motion.div>

        {/* Center Icon */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <CurrentIcon className={`w-12 h-12 ${securityMessages[currentMessage].color}`} />
        </motion.div>

        {/* Pulse Effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-cyan-500/20"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Animated Message */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMessage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-2"
        >
          <p className={`text-lg font-mono ${securityMessages[currentMessage].color}`}>
            {message || securityMessages[currentMessage].text}
          </p>
          
          {/* Binary Code Animation */}
          <div className="flex justify-center space-x-1 font-mono text-xs text-cyan-400/50">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              >
                {Math.random() > 0.5 ? '1' : '0'}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Bar */}
      {progress !== undefined && (
        <div className="w-full max-w-md space-y-2">
          <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              className="absolute inset-y-0 left-0 bg-white/30"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ width: '50%' }}
            />
          </div>
          <p className="text-center text-sm text-slate-400 font-mono">
            {progress.toFixed(0)}% Complete
          </p>
        </div>
      )}

      {/* Scanning Effect */}
      <div className="flex space-x-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 h-8 bg-cyan-500 rounded"
            animate={{
              height: [8, 24, 8],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    </div>
  );
};
