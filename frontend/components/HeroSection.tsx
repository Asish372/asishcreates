'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { lazy, Suspense } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

function HeroSplineBackground() {
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    if (prefersReducedMotion || isMobile) {
      return;
    }

    const loadSpline = () => setShouldLoadSpline(true);
    const idleWindow = window as Window & typeof globalThis & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    let cancelLoad = () => {};

    if (idleWindow.requestIdleCallback && idleWindow.cancelIdleCallback) {
      const idleCallbackId = idleWindow.requestIdleCallback(loadSpline, { timeout: 1200 });
      cancelLoad = () => idleWindow.cancelIdleCallback?.(idleCallbackId);
    } else {
      const timeoutId = globalThis.setTimeout(loadSpline, 500);
      cancelLoad = () => globalThis.clearTimeout(timeoutId);
    }

    return () => {
      cancelLoad();
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      pointerEvents: 'auto',
      overflow: 'hidden',
    }}>
      {shouldLoadSpline ? (
        <Suspense fallback={<div className="w-full h-full bg-primary" />}>
          <Spline
            style={{
              width: '100%',
              height: '100vh',
              pointerEvents: 'auto',
            }}
            scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
          />
        </Suspense>
      ) : (
        <div className="h-full w-full bg-[radial-gradient(circle_at_65%_40%,rgba(232,213,163,0.12),transparent_40%),radial-gradient(circle_at_20%_60%,rgba(255,255,255,0.05),transparent_30%)]" />
      )}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--primary)_80%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(0,0,0,0.8),transparent_30%,transparent_70%,rgba(0,0,0,0.8)),linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.95))]" />
    </div>
  );
}


export default function HeroSection() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    // Fetch settings on mount
    import('@/lib/api').then(({ apiFetch }) => {
      apiFetch('/api/settings').then(data => setSettings(data || {}));
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-primary px-6 pt-32 pb-24">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <HeroSplineBackground />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto z-10 w-full flex text-left gap-8 pointer-events-none"
      >
        <div className="max-w-3xl space-y-8">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/30 border border-border/50 backdrop-blur-md shadow-sm hover:bg-secondary/50 transition-colors pointer-events-auto">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-white/20">
              <Image 
                src="/profile.jpg" 
                alt="Profile" 
                fill 
                className="object-cover"
                sizes="24px"
              />
            </div>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              {settings.hero_greeting || 'Building digital products'}
            </span>
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-display font-bold leading-[1.05] tracking-tight text-white mix-blend-difference pointer-events-auto selection:bg-accent/30">
              {settings.hero_title || 'A creative'}<br className="hidden sm:block" />
              <span className="text-accent italic font-light pr-4 block sm:inline mt-2 sm:mt-0">
                {settings.hero_highlight || 'Developer.'}
              </span>
            </h1>
          </motion.div>

          <motion.p variants={itemVariants} className="text-gray-300 text-lg sm:text-xl font-sans max-w-xl leading-relaxed mix-blend-difference pointer-events-auto selection:bg-accent/30 selection:text-white">
            {settings.hero_description ? (
              <span dangerouslySetInnerHTML={{ __html: settings.hero_description.replace(/\n/g, '<br />') }} />
            ) : (
              <>
                Full Stack Developer at <a href="https://smiwainfosol.com" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-accent transition-colors underline decoration-accent/50 underline-offset-4">Smiwaa Infosol</a>. Perpetual Builder.
                <br className="hidden sm:block" />I build apps, ship ideas, and watch too much anime.
              </>
            )}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-6 pointer-events-auto">
            <Link href="/projects" prefetch={true} className="group w-full sm:w-auto relative px-8 py-3 bg-[#0a0a0a]/50 text-white rounded-full font-medium tracking-wide overflow-hidden border border-white/10 hover:border-white/30 backdrop-blur-md transition-all hover:bg-white/10 active:scale-95 flex items-center justify-center gap-2">
                <span>View Projects</span>
                <ArrowDown size={16} className="-rotate-90 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <div className="w-full sm:w-auto flex items-center justify-center gap-6 px-6 py-3 rounded-full bg-[#0a0a0a]/50 border border-white/10 backdrop-blur-md text-gray-300 shadow-lg hover:border-white/30 transition-all">
                <a href={settings.github || "https://github.com/Asish372"} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all"><Github size={18} /></a>
                <a href={settings.linkedin || "https://linkedin.com/in/asish372"} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all"><Linkedin size={18} /></a>
                <div className="w-px h-5 bg-white/20 mx-1" />
                <a href={`mailto:${settings.email || "work.asishbindhani@gmail.com"}`} className="hover:text-white hover:scale-110 transition-all"><Mail size={18} /></a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex pointer-events-none mix-blend-difference"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
