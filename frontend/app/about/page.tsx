'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';

export default function AboutPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  const y1 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -30 : -100]);

  useEffect(() => {
    import('@/lib/api').then(({ apiFetch }) => {
      apiFetch('/api/settings').then(data => setSettings(data || {}));
    });
  }, []);

  return (
    <main className="relative bg-primary min-h-screen text-cream" ref={containerRef}>
      <CustomCursor />
      <Navbar />

      <section className="pt-40 pb-24 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/80 rounded-full border border-border">
                <span className="text-[10px] uppercase tracking-widest text-muted">Behind the screen</span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-display leading-[0.9] tracking-tighter">
                {settings.about_title ? (
                  <span dangerouslySetInnerHTML={{ __html: settings.about_title.replace(/\./g, '<span class="italic text-accent">.</span>') }} />
                ) : (
                  <>The <span className="italic text-accent">Story.</span></>
                )}
              </h1>
            </div>

            <div className="space-y-8 text-prose text-lg text-muted font-sans leading-relaxed">
              <p>{settings.about_bio_1 || 'Asish Bindhani is a Full Stack Developer from Mayurbhanj, Odisha, who builds real products for real problems. I am currently working at Smiwaa Infosol, a place where ideas become live apps.'}</p>
              <p>{settings.about_bio_2 || 'From OTT platforms to real estate websites to bus tracking systems, I\'ve shipped multiple products across diverse domains. I believe in learning by building, and building fast.'}</p>
              <p>{settings.about_bio_3 || 'When not coding, you\'ll find me deep in an anime arc (Attack on Titan is the greatest story ever told—fight me), capturing moments through my phone lens (@unspokn.jpg), or discovering my next favorite indie game.'}</p>
            </div>

            <div className="pt-8 border-t border-border flex flex-col sm:flex-row gap-12">
              <div className="space-y-2">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-mono text-accent">Core Stack</h4>
                <ul className="text-sm space-y-1 text-muted">
                  <li>JavaScript / TypeScript</li>
                  <li>React.js / Next.js</li>
                  <li>Node.js / Express</li>
                  <li>MongoDB / PostgreSQL</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-mono text-accent">Tools & Ops</h4>
                <ul className="text-sm space-y-1 text-muted">
                  <li>Tailwind CSS</li>
                  <li>Docker / CI/CD</li>
                  <li>Figma / UI Design</li>
                  <li>Python (Intermediate)</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-secondary border border-border shadow-2xl flex items-center justify-center isolate"
          >

            
            <Image
              src="/profile.jpg"
              alt="Portrait"
              fill
              priority
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-90 hover:scale-105"
              referrerPolicy="no-referrer"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            
            <div className="absolute bottom-6 right-6 px-4 py-2 bg-primary/80 backdrop-blur-md rounded-full text-[10px] tracking-widest uppercase font-mono text-accent z-20 border border-border">
               Vibing
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-16 md:py-32 container-custom text-center border-t border-border mt-12 bg-secondary/20 isolate relative overflow-hidden">
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-full h-[300px] bg-accent/5 blur-[80px] md:blur-[120px] rounded-full -z-10" />
        <h3 className="text-xl font-sans text-muted mb-6">Want to build something beautiful?</h3>
        <a href={`mailto:${settings.email || "work.asishbindhani@gmail.com"}`} className="text-4xl md:text-6xl lg:text-8xl font-display text-cream tracking-tighter hover:text-accent transition-colors duration-500 inline-block hover:scale-105 active:scale-95 text-center px-4 max-w-full truncate">
          {settings.email ? settings.email.split('@')[0] : 'work.asishbindhani'}<wbr/><span className="text-muted/50">@</span>{settings.email ? settings.email.split('@')[1] : 'gmail.com'}
        </a>
      </footer>
    </main>
  );
}
