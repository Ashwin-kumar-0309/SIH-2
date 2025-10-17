'use client';

import React from 'react';
import Image from 'next/image';

interface CyberImageProps {
  category?: 'security' | 'hacking' | 'code' | 'network' | 'ai' | 'blockchain';
  className?: string;
  width?: number;
  height?: number;
}

// Unsplash source URLs for cybersecurity themes
const imageCategories = {
  security: [
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop', // Cybersecurity lock
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop', // Digital security
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop', // Shield protection
  ],
  hacking: [
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop', // Matrix code
    'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=800&fit=crop', // Hacker keyboard
    'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=1200&h=800&fit=crop', // Code screen
  ],
  code: [
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop', // Code editor
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=1200&h=800&fit=crop', // Programming
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=800&fit=crop', // Coding
  ],
  network: [
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=800&fit=crop', // Server room
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop', // Digital network
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&h=800&fit=crop', // Tech connections
  ],
  ai: [
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop', // AI brain
    'https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=1200&h=800&fit=crop', // Neural network
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&h=800&fit=crop', // AI technology
  ],
  blockchain: [
    'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&h=800&fit=crop', // Blockchain
    'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=1200&h=800&fit=crop', // Crypto tech
    'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200&h=800&fit=crop', // Digital crypto
  ],
};

export const CyberImage: React.FC<CyberImageProps> = ({
  category = 'security',
  className = '',
  width = 1200,
  height = 800,
}) => {
  const images = imageCategories[category];
  const randomImage = images[Math.floor(Math.random() * images.length)];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={randomImage}
        alt={`Cybersecurity ${category}`}
        width={width}
        height={height}
        className="object-cover w-full h-full"
        unoptimized
      />
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
    </div>
  );
};

// Hero background with parallax effect
export const HeroBackgroundImage = () => {
  return (
    <div className="absolute inset-0 z-0">
      <div className="relative w-full h-full">
        <Image
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=1080&fit=crop"
          alt="Cybersecurity background"
          fill
          className="object-cover opacity-20"
          unoptimized
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950" />
      </div>
    </div>
  );
};

// Feature card with image
interface FeatureImageCardProps {
  title: string;
  description: string;
  imageUrl: string;
  icon?: React.ReactNode;
}

export const FeatureImageCard: React.FC<FeatureImageCardProps> = ({
  title,
  description,
  imageUrl,
  icon,
}) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          width={400}
          height={300}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
      </div>
      
      <div className="p-6">
        {icon && (
          <div className="inline-flex p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 mb-4">
            {icon}
          </div>
        )}
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400">{description}</p>
      </div>
      
      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

// Cybersecurity icons from Unsplash
export const SecurityIcons = {
  shield: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&h=200&fit=crop',
  lock: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=200&h=200&fit=crop',
  code: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=200&h=200&fit=crop',
  ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop',
  network: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=200&h=200&fit=crop',
  blockchain: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop',
};
