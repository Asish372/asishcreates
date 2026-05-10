'use client';

import { motion } from 'motion/react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import { Calendar, Camera, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

// Generating mock data for "Year in Pixels"
const daysInYear = 365;
const generatePixels = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pixels = [];
  for (let i = 0; i < daysInYear; i++) {
    const moods = ['#111111', '#222222', '#E8D5A3', '#888888', '#666666'];
    pixels.push({
      date: i,
      mood: moods[Math.floor(Math.random() * moods.length)],
      note: i % 10 === 0 ? 'A really productive day!' : null
    });
  }
  return pixels;
};

export default function LifePage() {
  const [hoveredDay, setHoveredDay] = useState<null | number>(null);
  const [mounted, setMounted] = useState(false);
  const [pixels, setPixels] = useState<{date: number, mood: string, note: string | null}[]>([]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPixels(generatePixels());
      setMounted(true);
    }, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <main className="relative">
      <CustomCursor />
      <Navbar />

      <section className="pt-40 container-custom pb-24">
        <header className="max-w-2xl space-y-6 mb-24">
          <h1 className="text-8xl md:text-9xl font-display tracking-tighter">Life<span className="italic">Log.</span></h1>
          <p className="text-muted italic uppercase tracking-widest text-xs leading-loose">
             A public journal of moments, thoughts, and metrics. Tracking growth through data and honest reflections.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Journal */}
          <div className="lg:col-span-2 space-y-16">
             <div className="flex items-center gap-4 mb-8">
                <Calendar className="text-accent" size={20} />
                <h2 className="text-2xl font-display">Weekly Reflections</h2>
             </div>
             
             {[
               { date: 'Oct 28, 2023', mood: 'Inspired', title: 'The beauty of imperfect code', body: 'Today I realized that searching for perfect architecture often stops us from shipping. Sometimes, a messy but functional solution is better than a perfect but non-existent one.' },
               { date: 'Oct 21, 2023', mood: 'Calm', title: 'Why I moved to the mountains', body: 'The silence here is deafening in a good way. It allows for a level of focus I never found in the city noise.' },
               { date: 'Oct 14, 2023', mood: 'Productive', title: 'Launching Nexus.OS', body: 'Finally pushed the beta. The response has been overwhelming. 2 hours of sleep, but worth every minute.' }
             ].map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4 pb-12 border-b border-border group"
                >
                   <div className="flex justify-between items-center text-[10px] uppercase font-mono text-muted tracking-[0.2em]">
                      <span>{log.date}</span>
                      <span className="text-accent">{log.mood}</span>
                   </div>
                   <h3 className="text-4xl font-display group-hover:text-accent transition-colors">{log.title}</h3>
                   <p className="text-prose text-muted/80">{log.body}</p>
                </motion.div>
             ))}
          </div>

          {/* Sidebar Metrics */}
          <div className="space-y-16">
             <div className="p-8 bg-secondary border border-border space-y-8 rounded-lg">
                <h3 className="text-xs uppercase tracking-[0.4em] text-accent">Year in Pixels</h3>
                <div className="grid grid-cols-13 gap-1 relative">
                   {mounted ? pixels.map((p, i) => (
                      <div
                        key={i}
                        onMouseEnter={() => setHoveredDay(i)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className="w-full aspect-square rounded-[1px] cursor-help transition-all hover:scale-150 relative z-10"
                        style={{ backgroundColor: p.mood }}
                      />
                   )) : Array.from({ length: 365 }).map((_, i) => (
                      <div key={i} className="w-full aspect-square bg-border/20 rounded-[1px]" />
                   ))}

                   {mounted && hoveredDay !== null && pixels[hoveredDay] && (
                      <div className="absolute -top-12 left-0 w-32 p-2 bg-accent text-primary text-[10px] font-mono leading-none z-50">
                         Day {hoveredDay + 1}: {pixels[hoveredDay].note || 'Just another day.'}
                      </div>
                   )}
                </div>
                <div className="flex justify-between text-[8px] font-mono text-muted uppercase">
                   <span>Jan</span>
                   <span>Dec</span>
                </div>
             </div>

             <div className="p-8 border border-border rounded-lg space-y-6">
                <h3 className="text-xs uppercase tracking-[0.4em] text-accent flex items-center gap-2">
                   <Heart size={12} className="fill-accent" />
                   Status: Operational
                </h3>
                <div className="space-y-4">
                   {[
                      { label: 'Energy', value: '85%' },
                      { label: 'Curiosity', value: '110%' },
                      { label: 'Sleep', value: '6.5h' },
                      { label: 'Focus', value: 'Deep' }
                   ].map((s) => (
                      <div key={s.label} className="flex justify-between items-end border-b border-border/50 pb-2">
                         <span className="text-[10px] font-mono text-muted uppercase">{s.label}</span>
                         <span className="text-sm font-display text-accent">{s.value}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="p-8 bg-accent text-primary rounded-lg space-y-4">
                <h3 className="text-xs uppercase tracking-[0.4em] font-bold">Currently</h3>
                <div className="space-y-4 text-xs font-medium leading-relaxed">
                   <p>Reading: <span className="italic">&quot;The Fabric of Reality&quot;</span></p>
                   <p>Watching: <span className="italic">&quot;Scavengers Reign&quot;</span></p>
                   <p>Solving: <span className="italic">SVG animation lag</span></p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
