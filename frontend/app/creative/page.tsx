'use client';

import { motion } from 'motion/react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Lightbulb, PenTool, BookOpen } from 'lucide-react';
import ThreeDMarquee from '@/components/ui/3d-marquee';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function CreativePage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    apiFetch('/api/vault').then(data => setItems(data || [])).catch(() => {});
  }, []);

  const ideas = items.filter(i => i.type === 'idea');
  const gallery = items.filter(i => i.type === 'photo' || i.type === 'video');
  const essays = items.filter(i => i.type === 'essay');

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 mix-blend-screen">
        <ThreeDMarquee />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--primary)_80%)]" />
      </div>

      <div className="relative z-10">
        <CustomCursor />
        <Navbar />

        <section className="pt-40 pb-24 container-custom">
        <header className="max-w-3xl space-y-8 mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-8xl md:text-9xl font-display tracking-tighter"
          >
            Creative<span className="italic">.</span>
          </motion.h1>
          <p className="text-muted uppercase tracking-[0.4em] text-[10px] leading-loose">
            Explorations beyond the code. A vault of raw ideas, visual design experiments, and long-form thoughts. No filtered perfection, just pure creative momentum.
          </p>
        </header>

        {/* Ideas Vault */}
        {ideas.length > 0 && (
          <div className="space-y-12 mb-32">
            <div className="flex items-center gap-4">
               <Lightbulb className="text-accent" />
               <h2 className="text-3xl font-display italic">Ideas Vault</h2>
               <div className="h-px flex-1 bg-border" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ideas.map((idea, i) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-secondary border border-border group hover:border-accent/40 transition-all cursor-pointer"
                >
                  <div className="text-[10px] uppercase font-mono text-accent mb-4 tracking-widest">{idea.metadata?.cat || 'Idea'}</div>
                  <h3 className="text-2xl font-display mb-4 group-hover:text-accent transition-colors">{idea.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{idea.description}</p>
                  <div className="mt-8 pt-6 border-t border-border flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <span className="text-[9px] uppercase tracking-widest text-muted">Click to Expand</span>
                     <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Art Gallery */}
        {gallery.length > 0 && (
          <div className="space-y-12 mb-32">
            <div className="flex items-center gap-4">
               <PenTool className="text-accent" />
               <h2 className="text-3xl font-display italic">Visual Gallery</h2>
               <div className="h-px flex-1 bg-border" />
            </div>
            
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {gallery.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="relative bg-secondary overflow-hidden break-inside-avoid border border-border group"
                >
                  {item.type === 'photo' ? (
                    <Image
                      src={item.content_url}
                      alt={item.title}
                      width={800}
                      height={1000}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <video 
                      src={item.content_url} 
                      autoPlay muted loop playsInline 
                      className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
                    />
                  )}
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Writing */}
        {essays.length > 0 && (
          <div className="space-y-12">
            <div className="flex items-center gap-4">
               <BookOpen className="text-accent" />
               <h2 className="text-3xl font-display italic">Essays & Notes</h2>
               <div className="h-px flex-1 bg-border" />
            </div>
            
            <div className="max-w-4xl space-y-12">
              {essays.map((essay, i) => (
                <motion.div
                  key={essay.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="text-[10px] font-mono text-muted mb-2">{new Date(essay.created_at).toLocaleDateString()}</div>
                  <h3 className="text-4xl font-display group-hover:text-accent transition-colors mb-4">{essay.title}</h3>
                  <p className="text-muted leading-relaxed max-w-2xl">{essay.description}</p>
                  <div className="mt-4 w-12 h-px bg-accent/30 group-hover:w-24 transition-all" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {items.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-muted italic">The vault is currently empty. More creative explorations coming soon.</p>
          </div>
        )}
      </section>
      </div>
    </main>
  );
}
