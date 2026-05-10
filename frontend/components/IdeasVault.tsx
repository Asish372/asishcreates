'use client';

import { motion } from 'motion/react';
import { Lightbulb, ArrowUpRight } from 'lucide-react';

const ideas = [
  {
    title: "Micro-interactions in React",
    date: "2024.03.15",
    tags: ["Frontend", "UX"],
    content: "Why small details matter more than large animations. Exploring how a 200ms spring physics toggle can change the entire perceived quality of a platform."
  },
  {
    title: "The problem with generic CMS",
    date: "2024.02.28",
    tags: ["Architecture", "Thoughts"],
    content: "Building custom structures usually pays off in the long run. We sacrifice initial speed for structural integrity and infinite scalability when features diverge."
  },
  {
    title: "State management evolution",
    date: "2024.01.10",
    tags: ["React", "State"],
    content: "From Redux to Context to Zustand and Jotai. Analyzing when to use what and why Zustand usually answers 90% of my architecture needs today."
  }
];

export default function IdeasVault() {
  return (
    <section className="container-custom py-16 md:py-24 mb-16 relative">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent/5 rounded-full blur-[80px] md:blur-[150px] -z-10" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/80 rounded-full border border-border">
            <Lightbulb size={12} className="text-accent" />
            <span className="text-[10px] uppercase tracking-widest text-muted">Ideas Vault</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display">
            Thoughts & <span className="italic text-accent">Perspectives.</span>
          </h2>
        </div>
        <button className="group flex items-center gap-3 text-sm uppercase tracking-widest hover:text-accent transition-colors pb-2">
           Read all notes
           <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map((idea, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.8, type: "spring" }}
            className="group p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 flex flex-col justify-between min-h-[300px]"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono text-muted/70">{idea.date}</span>
                <div className="p-2 rounded-full bg-primary border border-border group-hover:scale-110 group-hover:border-accent/40 transition-all duration-500">
                  <ArrowUpRight size={14} className="text-muted group-hover:text-accent transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-display text-cream group-hover:text-accent transition-colors">{idea.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{idea.content}</p>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-6 mt-auto">
              {idea.tags.map(tag => (
                <span key={tag} className="text-[10px] px-3 py-1 rounded-full border border-border bg-primary text-muted uppercase tracking-wider font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
