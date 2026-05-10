'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustedBy from '@/components/TrustedBy';
import StatusBar from '@/components/StatusBar';
import QuickStats from '@/components/QuickStats';
import FeaturedWork from '@/components/FeaturedWork';
import { ScrollVelocity } from '@/components/ui/ScrollVelocity';

const ServicesSection = dynamic(() => import('@/components/ServicesSection'), {
  loading: () => <div className="h-[400px] w-full bg-primary/20 animate-pulse rounded-3xl" />
});
const IdeasVault = dynamic(() => import('@/components/IdeasVault'), {
  loading: () => <div className="h-[400px] w-full bg-primary/20 animate-pulse rounded-3xl" />
});

export default function Home() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    import('@/lib/api').then(({ apiFetch }) => {
      apiFetch('/api/settings').then(data => setSettings(data || {}));
    });
  }, []);

  return (
    <main className="relative z-10 overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <HeroSection />
      
      <section className="bg-primary py-12 md:py-24 border-y border-white/5">
        <ScrollVelocity
          texts={['Creative Developer • Full Stack Engineer • Product Designer • ']}
          velocity={40}
          className="text-white/80 font-light"
        />
        <ScrollVelocity
          texts={['React • Next.js • TypeScript • TailwindCSS • Framer Motion • ']}
          velocity={40}
          className="text-accent italic opacity-70 mt-4 md:mt-8"
        />
      </section>

      <TrustedBy />
      <StatusBar />

      <section className="py-24 space-y-32">
        <FeaturedWork />
        <ServicesSection />
        <IdeasVault />
        <QuickStats />
      </section>

      <section className="bg-primary pt-12 pb-24 border-t border-white/5">
        <ScrollVelocity
          texts={['Let\'s Build Something Amazing Together • ']}
          velocity={50}
          className="text-white text-6xl md:text-9xl font-bold uppercase tracking-tighter"
        />
      </section>

      <footer className="py-12 border-t border-border bg-secondary/30">
        <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-8 text-muted text-xs uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-32 opacity-70">
              <Image src="/logo.png" alt="asishcreates" fill className="object-contain" sizes="128px" />
            </div>
            <span className="ml-4">© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a href={settings.github || "https://github.com/Asish372"} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
            <a href={settings.linkedin || "https://linkedin.com/in/asish372"} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
            <a href={`mailto:${settings.email || "work.asishbindhani@gmail.com"}`} className="hover:text-accent transition-colors">Email</a>
          </div>
          <div className="italic">{settings.footer_tagline || "Curated with intent."}</div>
        </div>
      </footer>
    </main>
  );
}

