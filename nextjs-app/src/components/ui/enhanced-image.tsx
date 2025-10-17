'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface EnhancedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function EnhancedImage({ src, alt, className = '', priority = false }: EnhancedImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-slate-800/50 animate-pulse" />
      )}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: isLoading ? 0 : 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          onLoad={() => setIsLoading(false)}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </motion.div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
    </div>
  );
}

// Unsplash image categories with specific IDs
export const unsplashImages = {
  hero: [
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80', // Tech abstract blue
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80', // Circuit board
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80', // Code on screen
  ],
  security: [
    'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80', // Lock security
    'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80', // Digital security
    'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=800&q=80', // Fingerprint
  ],
  ai: [
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80', // AI brain
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80', // Neural network
    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80', // AI chip
  ],
  code: [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', // Code editor
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80', // Programming
    'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80', // Code closeup
  ],
  blockchain: [
    'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80', // Blockchain
    'https://images.unsplash.com/photo-1644143379190-08a5f055de1d?w=800&q=80', // Crypto
    'https://images.unsplash.com/photo-1640161704729-cbe966a08476?w=800&q=80', // Network
  ],
  server: [
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80', // Server room
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80', // Data center
    'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80', // Servers
  ],
};

export function getRandomImage(category: keyof typeof unsplashImages): string {
  const images = unsplashImages[category];
  return images[Math.floor(Math.random() * images.length)];
}
