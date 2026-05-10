'use client';

import { motion } from 'motion/react';

const stats = [
  { label: 'Lines of Code', value: '120k+', sub: 'and counting' },
  { label: 'Books Read', value: '42', sub: 'in 2023-24' },
  { label: 'Projects Built', value: '18', sub: 'shipped to prod' },
  { label: 'Countries Visited', value: '06', sub: 'digital nomad-ish' },
];

export default function QuickStats() {
  return (
    <section className="container-custom">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 bg-secondary/30 p-8 rounded-[2rem] border border-border shadow-inner relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6, type: "spring", bounce: 0.4 }}
            className="group space-y-3 md:border-l border-border pl-0 md:pl-8 first:border-0 hover:pl-2 transition-all duration-300"
          >
            <div className="text-5xl md:text-6xl font-display text-cream group-hover:text-accent transition-colors">{stat.value}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted group-hover:text-cream transition-colors">{stat.label}</div>
            <div className="text-[10px] font-mono italic text-muted/50">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
