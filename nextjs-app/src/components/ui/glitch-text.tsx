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
      <motion.span
        className="relative z-10"
        animate={{
          textShadow: [
            '0 0 0px rgba(6, 182, 212, 0)',
            '2px 2px 4px rgba(6, 182, 212, 0.8), -2px -2px 4px rgba(236, 72, 153, 0.8)',
            '0 0 0px rgba(6, 182, 212, 0)',
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      >
        {text}
      </motion.span>
      <span
        className="absolute inset-0 opacity-70 text-cyan-500"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          transform: 'translateX(-2px)',
        }}
      >
        {text}
      </span>
      <span
        className="absolute inset-0 opacity-70 text-pink-500"
        style={{
          clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          transform: 'translateX(2px)',
        }}
      >
        {text}
      </span>
    </Component>
  );
};
