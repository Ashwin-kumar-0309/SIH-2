'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Cpu, Activity } from 'lucide-react';

interface StatCardProps {
  icon: React.ElementType;
  value: string;
  label: string;
  trend?: string;
  color: 'cyan' | 'emerald' | 'purple' | 'pink' | 'yellow';
}

const colorConfig = {
  cyan: {
    bg: 'from-cyan-500/20 to-cyan-600/10',
    border: 'border-cyan-500/50',
    icon: 'text-cyan-400',
    glow: 'shadow-cyan-500/50',
    text: 'text-cyan-300',
  },
  emerald: {
    bg: 'from-emerald-500/20 to-emerald-600/10',
    border: 'border-emerald-500/50',
    icon: 'text-emerald-400',
    glow: 'shadow-emerald-500/50',
    text: 'text-emerald-300',
  },
  purple: {
    bg: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/50',
    icon: 'text-purple-400',
    glow: 'shadow-purple-500/50',
    text: 'text-purple-300',
  },
  pink: {
    bg: 'from-pink-500/20 to-pink-600/10',
    border: 'border-pink-500/50',
    icon: 'text-pink-400',
    glow: 'shadow-pink-500/50',
    text: 'text-pink-300',
  },
  yellow: {
    bg: 'from-yellow-500/20 to-yellow-600/10',
    border: 'border-yellow-500/50',
    icon: 'text-yellow-400',
    glow: 'shadow-yellow-500/50',
    text: 'text-yellow-300',
  },
};

export const CyberStatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  value,
  label,
  trend,
  color,
}) => {
  const config = colorConfig[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`
        relative group overflow-hidden
        bg-gradient-to-br ${config.bg}
        border ${config.border}
        rounded-xl p-6
        backdrop-blur-sm
        hover:${config.glow} hover:shadow-xl
        transition-all duration-300
      `}
    >
      {/* Animated border glow */}
      <motion.div
        className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r ${config.bg}`}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className={`
              p-3 rounded-lg
              bg-slate-900/50 border ${config.border}
              ${config.icon}
            `}
          >
            <Icon className="w-6 h-6" />
          </motion.div>

          {trend && (
            <span className={`text-xs font-mono ${config.text}`}>
              {trend}
            </span>
          )}
        </div>

        <div>
          <motion.div
            className={`text-3xl font-bold ${config.text} font-mono`}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            {value}
          </motion.div>
          <p className="text-sm text-slate-400 mt-1">{label}</p>
        </div>
      </div>

      {/* Scan line effect */}
      <motion.div
        className={`absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-${color}-400 to-transparent opacity-50`}
        animate={{
          y: [0, 100, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Corner decorations */}
      <div className={`absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 ${config.border} opacity-20`} />
      <div className={`absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 ${config.border} opacity-20`} />
    </motion.div>
  );
};

// Preset Stat Cards
export const SecurityStatCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <CyberStatCard
        icon={Shield}
        value="89%"
        label="Detection Accuracy"
        trend="+19%"
        color="cyan"
      />
      <CyberStatCard
        icon={Cpu}
        value="127"
        label="ML Features"
        trend="+73"
        color="purple"
      />
      <CyberStatCard
        icon={Lock}
        value="30"
        label="Algorithms Detected"
        trend="Full"
        color="emerald"
      />
      <CyberStatCard
        icon={Activity}
        value="<2s"
        label="Analysis Time"
        trend="Fast"
        color="pink"
      />
    </div>
  );
};
