'use client';

import { motion } from 'motion/react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import FeaturedWork from '@/components/FeaturedWork';
import { Github } from 'lucide-react';

import { useEffect, useState } from 'react';

export default function ProjectsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <main className="relative">
      <CustomCursor />
      <Navbar />

      <section className="pt-40 pb-24 container-custom">
        <div className="space-y-8 mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-8xl md:text-9xl font-display tracking-tighter"
          >
            Archive<span className="text-accent italic text-4xl ml-4">({32})</span>
          </motion.h1>
          <p className="text-muted max-w-lg uppercase tracking-widest text-xs leading-loose">
            A comprehensive list of experiments, shipped products, and the occasional disaster. Filter by category or just scroll into the void.
          </p>

          <div className="flex gap-4 border-b border-border pb-4 overflow-x-auto no-scrollbar">
            {['All', 'Web Dev', 'Design', 'Open Source', 'Experiments'].map((filter) => (
              <button
                key={filter}
                className="px-6 py-2 text-xs uppercase tracking-widest border border-border hover:border-accent transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <FeaturedWork />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-32">
          {/* Small experiments or archive items */}
          {Array.from({ length: 9 }).map((_, i) => (
             <div key={i} className="p-8 bg-secondary/30 border border-border space-y-4 hover:border-accent/40 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start">
                   <div className="p-2 border border-accent/20 rounded-md">
                      <Github size={20} className="text-accent/60" />
                   </div>
                   <span className="text-[10px] font-mono text-muted uppercase">202{3-Math.floor(i/3)}</span>
                </div>
                <h3 className="text-xl font-display group-hover:text-accent transition-colors">Project_Experiment_v{i+1}</h3>
                <p className="text-xs text-muted leading-relaxed">
                   A short experimental piece focusing on {['WebGL', 'Typescript', 'Motion', 'D3.js'][i % 4]} performance and integration.
                </p>
                <div className="flex gap-2 pt-4">
                   <span className="text-[9px] uppercase tracking-tighter text-accent border border-accent/30 px-2 py-1">Experiment</span>
                </div>
             </div>
          ))}
        </div>
      </section>

      <section className="py-24 container-custom border-t border-border">
         <div className="bg-secondary p-12 rounded-lg border border-border text-center space-y-8">
            <h2 className="text-4xl font-display">Check out my contributions.</h2>
            <div className="flex justify-center">
               <div className="w-full max-w-2xl aspect-[10/1] bg-primary/50 relative overflow-hidden group">
                  {/* Mock Github Graph */}
                  <div className="flex gap-1 h-full">
                     {mounted && Array.from({ length: 50 }).map((_, i) => (
                        <div key={i} className="flex-1 flex flex-col gap-1">
                           {Array.from({ length: 7 }).map((_, j) => (
                              <div
                                 key={j}
                                 className="w-full h-full rounded-[1px]"
                                 style={{
                                    backgroundColor: Math.random() > 0.7 ? '#E8D5A3' : '#222222',
                                    opacity: Math.random()
                                 }}
                              />
                           ))}
                        </div>
                     ))}
                     {!mounted && <div className="w-full h-full bg-border/20 blur-sm" />}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-primary/80 transition-opacity backdrop-blur-sm">
                     <span className="font-mono text-xs text-accent">Github: @Asish372</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </main>
  );
}
