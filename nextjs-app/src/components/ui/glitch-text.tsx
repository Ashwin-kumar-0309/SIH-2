'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  className = '',
  as: Component = 'span'
}) => {
  return (
    <Component className={`relative inline-block ${className}`}>
      {/* Main text - clean white */}
      <span className="relative z-10 text-white">
        {text}
      </span>

      {/* Light gray glitch layer */}
      <motion.span
        className="absolute inset-0 text-slate-400 opacity-70"
        animate={{
          clipPath: [
            'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
            'polygon(0 60%, 100% 60%, 100% 100%, 0 100%)',
            'polygon(0 20%, 100% 20%, 100% 60%, 0 60%)',
            'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          ],
          x: [-4, 4, -4, 4, -4],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 1.5,
        }}
      >
        {text}
      </motion.span>

      {/* Dark gray glitch layer */}
      <motion.span
        className="absolute inset-0 text-slate-600 opacity-70"
        animate={{
          clipPath: [
            'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
            'polygon(0 0, 100% 0, 100% 40%, 0 40%)',
            'polygon(0 40%, 100% 40%, 100% 80%, 0 80%)',
            'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          ],
          x: [4, -4, 4, -4, 4],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 1.5,
          delay: 0.15,
        }}
      >
        {text}
      </motion.span>
    </Component>
  );
};


