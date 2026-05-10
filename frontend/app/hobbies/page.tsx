'use client';

import { motion } from 'motion/react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Gamepad2, Headphones, Map as MapIcon, Utensils } from 'lucide-react';

const hobbies = [
  {
    title: 'Gaming',
    icon: <Gamepad2 />,
    current: 'Cyberpunk 2077',
    desc: 'Exploring neon-lit dystopias and immersive storytelling.',
    stats: '150+ hrs played'
  },
  {
    title: 'Music',
    icon: <Headphones />,
    current: 'Radiohead - Kid A',
    desc: 'Deep diving into ambient electronica and experimental rock.',
    stats: '12k mins monthly'
  },
  {
    title: 'Travel',
    icon: <MapIcon />,
    current: 'Himalayas, India',
    desc: 'Seeking solace in mountains and remote landscapes.',
    stats: '6 countries visited'
  },
  {
    title: 'Cooking',
    icon: <Utensils />,
    current: 'Authentic Ramen',
    desc: 'Perfecting the balance of umami and texture in broths.',
    stats: '12 recipes mastered'
  }
];

export default function HobbiesPage() {
  return (
    <main className="relative">
      <CustomCursor />
      <Navbar />

      <section className="pt-40 container-custom pb-24">
        <header className="max-w-2xl space-y-6 mb-24">
          <h1 className="text-8xl md:text-9xl font-display tracking-tighter">Beyond<span className="italic">Work.</span></h1>
          <p className="text-muted italic uppercase tracking-widest text-xs leading-loose">
            The things that make me human. Hobbies, interests, and the casual moments that define my personality away from the screen.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hobbies.map((hobby, i) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary p-12 border border-border group hover:border-accent/40 transition-colors relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-12 opacity-5 text-accent group-hover:opacity-10 transition-opacity">
                  {hobby.icon}
               </div>
               
               <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-4 text-accent">
                     {hobby.icon}
                     <h2 className="text-4xl font-display">{hobby.title}</h2>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="text-xs uppercase tracking-widest text-muted">{hobby.desc}</div>
                     <div className="p-4 bg-primary/40 border border-border/50 rounded flex justify-between items-center text-xs">
                        <span className="font-mono text-muted uppercase">Currently:</span>
                        <span className="text-accent italic font-medium">{hobby.current}</span>
                     </div>
                     <div className="text-[10px] font-mono text-accent/50 uppercase tracking-tighter">{hobby.stats}</div>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 space-y-16">
           <h3 className="text-center text-3xl font-display italic">Casual Moments</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="aspect-square relative bg-secondary overflow-hidden group border border-border">
                  <Image
                     src={`https://picsum.photos/seed/hobby-${i}/600/600`}
                     alt={`Hobby moment ${i}`}
                     fill
                     sizes="(min-width: 768px) 25vw, 50vw"
                     className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                     referrerPolicy="no-referrer"
                     loading="lazy"
                  />
               </div>
             ))}
           </div>
        </div>

        <div className="mt-32 flex flex-col items-center gap-8 py-24 border-t border-border">
           <h4 className="text-xs uppercase tracking-[0.4em] text-muted">Weekly Recommendation</h4>
           <div className="max-w-xl text-center space-y-4">
              <p className="text-3xl font-display italic">&quot;Read &apos;Atomic Habits&apos; by James Clear. It genuinely changed how I view progress and small wins.&quot;</p>
           </div>
        </div>
      </section>
    </main>
  );
}
