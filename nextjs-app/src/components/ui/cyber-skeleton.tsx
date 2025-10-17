'use client';

import React from 'react';
import ContentLoader from 'react-content-loader';

interface CyberSkeletonProps {
  className?: string;
}

export const CyberSkeleton: React.FC<CyberSkeletonProps> = ({ className = '' }) => {
  return (
    <div className={`w-full ${className}`}>
      <ContentLoader
        speed={2}
        backgroundColor="rgba(6, 182, 212, 0.1)"
        foregroundColor="rgba(6, 182, 212, 0.2)"
        className="w-full h-full"
      >
        <rect x="0" y="0" rx="4" ry="4" width="100%" height="100%" />
      </ContentLoader>
    </div>
  );
};

export const AnalysisResultSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <ContentLoader
        speed={2}
        width="100%"
        height={400}
        backgroundColor="rgba(6, 182, 212, 0.1)"
        foregroundColor="rgba(6, 182, 212, 0.2)"
      >
        {/* Header */}
        <rect x="0" y="0" rx="4" ry="4" width="200" height="24" />
        <rect x="0" y="40" rx="4" ry="4" width="150" height="16" />
        
        {/* Stats Grid */}
        <rect x="0" y="80" rx="8" ry="8" width="23%" height="100" />
        <rect x="25%" y="80" rx="8" ry="8" width="23%" height="100" />
        <rect x="50%" y="80" rx="8" ry="8" width="23%" height="100" />
        <rect x="75%" y="80" rx="8" ry="8" width="23%" height="100" />
        
        {/* Chart placeholder */}
        <rect x="0" y="200" rx="8" ry="8" width="100%" height="180" />
      </ContentLoader>
    </div>
  );
};
