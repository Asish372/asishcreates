'use client';

import { useEffect, useRef, useState } from 'react';

export default function AmbientBackground() {
  const blobRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device to disable heavy mouse-tracking logic
    const touchCheck = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    setIsTouchDevice(touchCheck);

    if (touchCheck) return;

    let animationFrameId: number;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const smoothMove = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      if (blobRef.current) {
        blobRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(smoothMove);
    };

    smoothMove();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-primary">
      {/* Dynamic glow tracking mouse - Disabled on mobile for performance */}
      {!isTouchDevice && (
        <div 
          ref={blobRef}
          className="absolute w-[600px] h-[600px] -left-[300px] -top-[300px] rounded-full blur-[120px] bg-accent/20 dark:bg-accent/15 mix-blend-screen transition-opacity duration-1000 will-change-transform hidden lg:block opacity-50"
        />
      )}

      {/* Static gradient meshes - contain their repaint area to avoid full-page invalidation */}
      <div className="absolute -top-[10%] -right-[10%] w-[80vw] h-[80vw] min-w-[300px] min-h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-accent/5 to-transparent blur-[80px] md:blur-[100px] opacity-60 md:opacity-70 mix-blend-screen" style={{ willChange: 'auto', contain: 'paint layout' }} />
      <div className="absolute -bottom-[10%] -left-[10%] w-[70vw] h-[70vw] min-w-[250px] min-h-[250px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-accent/5 to-transparent blur-[100px] md:blur-[120px] opacity-50 md:opacity-60 mix-blend-screen" style={{ willChange: 'auto', contain: 'paint layout' }} />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)]" />

      {/* Fine Noise - Hidden on mobile to save power/GPU */}
      <div 
        className="absolute inset-0 opacity-[0.25] dark:opacity-[0.15] mix-blend-overlay pointer-events-none hidden md:block" 
        style={{backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')"}} 
      />
    </div>
  );
}

