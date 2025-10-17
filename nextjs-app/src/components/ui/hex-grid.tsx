'use client';

import React, { useEffect, useRef } from 'react';

interface HexGridProps {
  className?: string;
}

export const HexGrid: React.FC<HexGridProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    const hexRadius = 30;
    const hexHeight = Math.sqrt(3) * hexRadius;
    const hexWidth = 2 * hexRadius;

    const drawHexagon = (x: number, y: number, opacity: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hx = x + hexRadius * Math.cos(angle);
        const hy = y + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      const rows = Math.ceil(canvas.offsetHeight / hexHeight) + 1;
      const cols = Math.ceil(canvas.offsetWidth / (hexWidth * 0.75)) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * (hexWidth * 0.75);
          const y = row * hexHeight + (col % 2 === 0 ? 0 : hexHeight / 2);
          const distance = Math.sqrt(
            Math.pow(x - canvas.offsetWidth / 2, 2) +
            Math.pow(y - canvas.offsetHeight / 2, 2)
          );
          const maxDistance = Math.sqrt(
            Math.pow(canvas.offsetWidth / 2, 2) +
            Math.pow(canvas.offsetHeight / 2, 2)
          );
          const opacity = Math.max(0.1, 1 - distance / maxDistance) * 0.3;
          drawHexagon(x, y, opacity);
        }
      }
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
      animate();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  );
};
