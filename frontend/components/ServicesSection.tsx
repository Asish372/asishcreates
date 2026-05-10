'use client';

import { motion } from 'motion/react';
import { PenTool, Code, Cpu, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <PenTool size={32} strokeWidth={1.5} />,
    title: 'Digital Product Design',
    description: 'I design digital products that are intuitive, accessible, and visually stunning. From wireframes to high-fidelity Figma prototypes, I focus on the user journey and conversion optimization.'
  },
  {
    icon: <Code size={32} strokeWidth={1.5} />,
    title: 'Frontend Engineering',
    description: 'I build responsive, animated, and performant web applications using React, Next.js, and Tailwind CSS. I care deeply about clean code, accessibility, and smooth micro-interactions.'
  },
  {
    icon: <Cpu size={32} strokeWidth={1.5} />,
    title: 'Full-Stack Architecture',
    description: 'Designing scalable backend systems, APIs, and databases using Node.js, PostgreSQL, and modern serverless architectures to power complex applications.'
  },
  {
    icon: <Smartphone size={32} strokeWidth={1.5} />,
    title: 'Mobile App Development',
    description: 'Creating cross-platform mobile experiences with React Native that feel native, ensuring your product reaches users wherever they are.'
  }
];

export default function ServicesSection() {
  return (
    <section className="container-custom py-24">
      <div className="space-y-4 mb-16">
        <h3 className="text-xs uppercase tracking-[0.4em] text-accent">Capabilities</h3>
        <h2 className="text-5xl md:text-6xl font-display max-w-xl">
          What I can do for <span className="italic text-accent">you.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
            className="p-8 md:p-10 rounded-3xl bg-secondary border border-border hover:border-accent/50 transition-all duration-500 group relative overflow-hidden shadow-lg hover:shadow-accent/5"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] group-hover:bg-accent/10 transition-colors duration-700" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-accent shadow-inner border border-border group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                {service.icon}
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-display text-cream">{service.title}</h3>
                <p className="text-muted leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  {service.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
