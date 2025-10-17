'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { EnhancedImage } from './enhanced-image';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  imageSrc: string;
  index: number;
}

export function FeatureCard({ title, description, icon: Icon, imageSrc, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <div className="relative h-64 rounded-2xl overflow-hidden mb-4">
        <EnhancedImage
          src={imageSrc}
          alt={title}
          className="w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Icon overlay */}
        <div className="absolute top-4 left-4 p-3 bg-blue-500/20 backdrop-blur-xl rounded-xl border border-blue-400/30">
          <Icon className="w-6 h-6 text-blue-400" />
        </div>

        {/* Scan line effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent"
          animate={{
            y: ['-100%', '200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 1,
          }}
          style={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-500/0 group-hover:border-blue-500/50 transition-colors rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500/0 group-hover:border-blue-500/50 transition-colors rounded-br-2xl" />
    </motion.div>
  );
}
