'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

const projects = [
  {
    title: 'CineNetwork',
    category: 'OTT Platform',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop',
    description: 'A streaming platform built from scratch. Users can discover, watch, and explore content online.',
    tech: ['Next.js', 'Node.js', 'MongoDB'],
    link: 'https://cinenetwork.in'
  },
  {
    title: 'SellerLink',
    category: 'E-Commerce Ecosystem',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop',
    description: 'A platform connecting sellers and buyers. Built the full website and mobile app ecosystem.',
    tech: ['React', 'TypeScript', 'PostgreSQL', 'Express'],
    link: 'https://sellerlink.in'
  },
  {
    title: 'NoBrokerLand',
    category: 'Real Estate Platform',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
    description: 'A property platform allowing users to buy/sell/rent without brokers. Complete app and website.',
    tech: ['React Native', 'Node.js', 'MongoDB'],
    link: 'https://nobrokerland.com'
  },
  {
    title: 'ZoomBus',
    category: 'Tracking & Logistics',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop',
    description: 'A real-time bus tracking application offering live location updates and route management. Currently in active development.',
    tech: ['React Native', 'Socket.io', 'Node.js', 'MongoDB'],
    link: '#'
  }
];

export default function FeaturedWork() {
  const [displayProjects, setDisplayProjects] = useState(projects);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await apiFetch('/api/projects');
        if (data && data.length > 0) {
          setDisplayProjects(data);
        }
      } catch {
        // Fallback to hardcoded projects if backend is not available
      }
    };
    loadProjects();
  }, []);

  return (
    <section className="container-custom pt-32 pb-24 border-t border-border/50">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8 h-full">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/80 rounded-full border border-border">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[10px] uppercase tracking-widest text-muted">Selected Works</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-display max-w-2xl leading-[0.95]">
            Bringing ideas to life through <span className="italic relative inline-block text-accent">
              pixels & code.
            </span>
          </h2>
        </div>
        <Link href="/projects" prefetch={true} className="group flex items-center gap-3 text-sm uppercase tracking-widest hover:text-accent transition-colors pb-2">
           View full archive
           <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayProjects.map((project: any, i) => (
          <motion.div
            key={project.id || project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.1, duration: 0.7, type: "spring", bounce: 0.2 }}
            className="group flex flex-col gap-6"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-3xl bg-secondary shadow-lg isolate">
              <Image
                src={project.image_url || project.image}
                alt={project.title}
                fill
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-80"
                referrerPolicy="no-referrer"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500 z-10" />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex gap-3 justify-end">
                    <a href={project.live_link || project.link || '#'} target="_blank" rel="noopener noreferrer" className="p-3 bg-cream/90 backdrop-blur-md rounded-full text-primary hover:bg-accent transition-colors shrink-0">
                       <ExternalLink size={20} />
                    </a>
                 </div>
              </div>
            </div>

            <div className="space-y-4 flex-1 px-2">
              <div className="flex justify-between items-start gap-4">
                 <h3 className="text-3xl font-display text-cream group-hover:text-accent transition-colors line-clamp-1">
                   {project.title}
                 </h3>
                 <span className="text-[10px] uppercase font-mono bg-secondary px-3 py-1 rounded-full text-muted border border-border whitespace-nowrap">
                   {project.category}
                 </span>
              </div>
              <p className="text-sm text-muted leading-relaxed line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                 {(project.tech_stack || project.tech || []).map((t: string) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-secondary/50 border border-border text-[10px] uppercase font-mono tracking-wider text-muted">
                       {t}
                    </span>
                 ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
