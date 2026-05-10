'use client';

import { motion } from 'motion/react';
import { Music, Circle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function StatusBar() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    // Only HH:MM is shown so update every 30s is sufficient; saves 58 re-renders/min
    const timer = setInterval(() => {
      if (!document.hidden) setTime(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="border-t border-b border-border bg-[#0A0A0A] sticky top-[4.5rem] z-40">
      <div className="container-custom py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Live Status */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Circle className="w-3 h-3 text-green-500 fill-green-500" />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-green-500 rounded-full"
            />
          </div>
          <span className="text-xs uppercase tracking-widest text-cream/70 font-mono">
            Currently: Building <span className="text-accent ml-1">ZoomBus</span>
          </span>
        </div>

        {/* Local Info */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-8 mt-2 md:mt-0">
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-accent animate-spin-slow" />
            <span className="text-xs font-mono text-muted">
              Watching: <span className="text-accent italic">&quot;Attack on Titan&quot;</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-muted uppercase tracking-wider">
            <span>{time ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:-- --'} IST</span>
            <span className="w-1 h-1 bg-muted/40 rounded-full" />
            <span>Mayurbhanj, IN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
