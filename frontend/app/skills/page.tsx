'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import { apiFetch } from '@/lib/api';

interface SkillNode {
  id: string;
  group: number;
  level: number;
}

interface SkillLink {
  source: string;
  target: string;
}

const skillsData: { nodes: SkillNode[]; links: SkillLink[] } = {
  nodes: [
    { id: 'React', group: 1, level: 90 },
    { id: 'Next.js', group: 1, level: 95 },
    { id: 'TypeScript', group: 1, level: 85 },
    { id: 'Three.js', group: 2, level: 60 },
    { id: 'Tailwind', group: 1, level: 98 },
    { id: 'Framer Motion', group: 2, level: 80 },
    { id: 'D3.js', group: 2, level: 70 },
    { id: 'Node.js', group: 3, level: 75 },
    { id: 'PostgreSQL', group: 3, level: 65 },
    { id: 'Figma', group: 4, level: 88 },
    { id: 'UI Design', group: 4, level: 92 },
  ],
  links: [
    { source: 'React', target: 'Next.js' },
    { source: 'React', target: 'TypeScript' },
    { source: 'React', target: 'Framer Motion' },
    { source: 'Three.js', target: 'Framer Motion' },
    { source: 'D3.js', target: 'React' },
    { source: 'Next.js', target: 'Node.js' },
    { source: 'Node.js', target: 'PostgreSQL' },
    { source: 'Figma', target: 'UI Design' },
    { source: 'UI Design', target: 'React' },
    { source: 'Tailwind', target: 'React' },
  ],
};

export default function SkillsPage() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [skills, setSkills] = useState<any[]>([]);

  useEffect(() => {
    apiFetch('/api/skills').then(data => setSkills(data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (!svgRef.current || skills.length === 0) return;

    let isCancelled = false;
    let simulation: any;

    async function renderSkillMap() {
      const d3 = await import('d3');
      if (isCancelled || !svgRef.current) return;

      const isMobile = window.innerWidth < 768;
      const width = svgRef.current.clientWidth || 800;
      const height = isMobile ? 500 : 600;

      // Group categories to numbers
      const cats = Array.from(new Set(skills.map(s => s.category)));
      const catMap = Object.fromEntries(cats.map((c, i) => [c, i + 1]));

      const nodes = [
        { id: 'Asish', group: 0, level: 100 }, // Center node
        ...skills.map(s => ({
          id: s.name,
          group: catMap[s.category] || 1,
          level: s.proficiency || 50
        }))
      ];

      const links: any[] = [];
      // Connect everything to center
      skills.forEach(s => {
        links.push({ source: 'Asish', target: s.name });
      });

      const svg = d3.select(svgRef.current)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .style('background', 'transparent');

      svg.selectAll('*').remove();

      simulation = d3.forceSimulation(nodes as any)
        .force('link', d3.forceLink(links).id((d: any) => d.id).distance(isMobile ? 100 : 150))
        .force('charge', d3.forceManyBody().strength(isMobile ? -200 : -400))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .alphaDecay(isMobile ? 0.05 : 0.0228);

      const link = svg.append('g')
        .attr('stroke', '#E8D5A3')
        .attr('stroke-opacity', 0.2)
        .selectAll('line')
        .data(links)
        .join('line')
        .attr('stroke-width', 1);

      const node = svg.append('g')
        .selectAll('g')
        .data(nodes)
        .join('g')
        .style('shape-rendering', 'optimizeSpeed')
        .call(d3.drag<any, any>()
          .on('start', dragstarted)
          .on('drag', dragged)
          .on('end', dragended));

      node.append('circle')
        .attr('r', (d: any) => (d.level / 10 + 5) * (d.id === 'Asish' ? 1.5 : 1))
        .attr('fill', (d: any) => d.id === 'Asish' ? '#E8D5A3' : '#111111')
        .attr('stroke', '#E8D5A3')
        .attr('stroke-width', 1.5)
        .style('cursor', 'pointer');

      node.append('text')
        .text((d: any) => d.id)
        .attr('x', 15)
        .attr('y', 5)
        .attr('fill', '#F0EBD8')
        .style('font-size', '10px')
        .style('font-family', 'var(--font-mono)')
        .style('text-transform', 'uppercase')
        .style('pointer-events', 'none');

      simulation.on('tick', () => {
        link
          .attr('x1', (d: any) => d.source.x)
          .attr('y1', (d: any) => d.source.y)
          .attr('x2', (d: any) => d.target.x)
          .attr('y2', (d: any) => d.target.y);

        node
          .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
      });

      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
    }

    renderSkillMap();

    return () => {
      isCancelled = true;
      simulation?.stop();
    };
  }, [skills]);

  // Group skills by category for the bottom list
  const categories = skills.reduce((acc: Record<string, string[]>, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill.name);
    return acc;
  }, {});

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />

      <section className="pt-40 container-custom">
        <header className="max-w-2xl space-y-6 mb-12">
          <h1 className="text-7xl font-display">Skills Constellation.</h1>
          <p className="text-muted italic uppercase tracking-widest text-xs leading-loose">
            Interactive visualization of my technical universe. Drag nodes to explore connections and see how different stacks orbit my core competencies.
          </p>
        </header>

        <div className="relative border border-border bg-secondary/20 rounded-xl overflow-hidden aspect-[16/9] md:aspect-[21/9]">
          <svg ref={svgRef} className="w-full h-full" />
          
          <div className="absolute bottom-6 right-6 flex flex-col gap-4 text-[10px] font-mono text-muted/60 uppercase">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Node Size = Proficiency</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-accent/20" />
                <span>Line = Relational Link</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-24">
           {Object.entries(categories).map(([title, catSkills], i) => (
              <div key={i} className="space-y-6">
                 <h3 className="text-xs uppercase tracking-[0.4em] text-accent border-b border-border pb-2">{title}</h3>
                 <ul className="space-y-3">
                    {(catSkills as string[]).map(s => (
                       <li key={s} className="text-lg font-display hover:text-accent transition-colors cursor-default">{s}</li>
                    ))}
                 </ul>
              </div>
           ))}
           {skills.length === 0 && (
             <div className="col-span-full py-12 text-center text-muted italic">
               No skills found in the dynamic database. Add some via the admin panel.
             </div>
           )}
        </div>
      </section>
    </main>
  );
}
