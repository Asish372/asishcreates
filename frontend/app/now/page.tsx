'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import { motion } from 'motion/react';
import { Music, Activity, Target, Laptop, BookOpen } from 'lucide-react';

import { useEffect, useState } from 'react';

export default function NowPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    import('@/lib/api').then(({ apiFetch }) => {
      apiFetch('/api/settings').then(data => setSettings(data || {}));
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
  };

  return (
    <main className="relative bg-primary min-h-screen text-cream">
      <CustomCursor />
      <Navbar />

      <section className="pt-40 pb-24 container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-6 max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/80 rounded-full border border-border">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted">Real-time status</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display leading-[0.9] tracking-tighter">
            What I&apos;m doing <span className="italic text-accent">Now.</span>
          </h1>
          <p className="text-xl text-muted font-sans leading-relaxed pt-4">
            A live snapshot of my current projects, interests, and focuses. 
            Managed via the admin dashboard.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Working On */}
          <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 flex flex-col gap-6 group">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center border border-border">
              <Laptop className="text-accent" size={20} />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted">Building</h3>
              <p className="text-3xl font-display">{settings.now_building || 'ZoomBus'}</p>
              <p className="text-muted leading-relaxed max-w-md">
                {settings.now_building_desc || 'A real-time bus tracking application offering live location updates and route management.'}
              </p>
            </div>
          </motion.div>

          {/* Goal */}
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-accent text-primary transition-all duration-500 flex flex-col justify-between gap-6 overflow-hidden relative">
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <Target size={150} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/10">
              <Target className="text-primary" size={20} />
            </div>
            <div className="space-y-2 z-10">
              <h3 className="text-sm font-mono uppercase tracking-widest text-primary/70">This Month&apos;s Goal</h3>
              <p className="text-2xl font-display">{settings.now_goal || 'Ship MVP and scale the frontend architecture.'}</p>
            </div>
          </motion.div>

          {/* Watching */}
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 flex flex-col gap-6">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center border border-border">
              <Activity className="text-accent" size={20} />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted">Watching</h3>
              <p className="text-2xl font-display">{settings.now_watching || 'Attack on Titan'}</p>
              <p className="text-sm text-muted">{settings.now_watching_desc || 'Rewatching the greatest story ever told. Fight me.'}</p>
            </div>
          </motion.div>

          {/* Reading */}
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 flex flex-col gap-6">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center border border-border">
              <BookOpen className="text-accent" size={20} />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted">Reading</h3>
              <p className="text-2xl font-display">{settings.now_reading || 'Sci-Fi Novels'}</p>
              <p className="text-sm text-muted">{settings.now_reading_desc || 'Diving into expansive universes and future tech concepts.'}</p>
            </div>
          </motion.div>

          {/* Listening */}
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 flex flex-col gap-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
               <Music className="text-accent animate-spin-slow" size={40} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center border border-border">
              <Music className="text-accent" size={20} />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted">Now Playing</h3>
              <p className="text-2xl font-display text-muted/50 italic">[ Spotify Widget Integration Pending ]</p>
            </div>
          </motion.div>

        </motion.div>
      </section>
    </main>
  );
}
