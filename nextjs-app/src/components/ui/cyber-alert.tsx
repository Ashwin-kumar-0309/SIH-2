'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, XCircle, Info } from 'lucide-react';

type AlertType = 'success' | 'warning' | 'error' | 'info';

interface CyberAlertProps {
  type: AlertType;
  title: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

const alertConfig = {
  success: {
    icon: Shield,
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/50',
    iconColor: 'text-emerald-400',
    titleColor: 'text-emerald-300',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/50',
    iconColor: 'text-yellow-400',
    titleColor: 'text-yellow-300',
  },
  error: {
    icon: XCircle,
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/50',
    iconColor: 'text-red-400',
    titleColor: 'text-red-300',
  },
  info: {
    icon: Info,
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/50',
    iconColor: 'text-cyan-400',
    titleColor: 'text-cyan-300',
  },
};

export const CyberAlert: React.FC<CyberAlertProps> = ({
  type,
  title,
  message,
  onClose,
  className = '',
}) => {
  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`
        relative overflow-hidden rounded-lg border
        ${config.bgColor} ${config.borderColor}
        backdrop-blur-sm p-4
        ${className}
      `}
    >
      {/* Animated border glow */}
      <motion.div
        className={`absolute inset-0 opacity-20 ${config.borderColor.replace('border', 'bg')}`}
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />

      <div className="relative flex items-start space-x-3">
        {/* Icon */}
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <Icon className={`w-6 h-6 ${config.iconColor}`} />
        </motion.div>

        {/* Content */}
        <div className="flex-1 space-y-1">
          <h4 className={`font-semibold ${config.titleColor}`}>{title}</h4>
          <p className="text-sm text-slate-300">{message}</p>
        </div>

        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition-colors"
          >
            <XCircle className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Scan line effect */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"
        animate={{
          y: [0, 80, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.div>
  );
};
