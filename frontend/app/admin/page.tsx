'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { FolderOpen, MessageSquare, Palette, Zap } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ projects: 0, guestbook: 0, vault: 0, skills: 0 });

  useEffect(() => {
    apiFetch('/api/stats').then(setStats).catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-display mb-2">Welcome Back, <span className="text-accent italic">Asish.</span></h1>
        <p className="text-muted">Here is an overview of your portfolio backend.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard title="Projects" count={stats.projects} link="/admin/projects" icon={<FolderOpen size={20} />} />
        <DashboardCard title="Creative Vault" count={stats.vault} link="/admin/vault" icon={<Palette size={20} />} />
        <DashboardCard title="Guestbook" count={stats.guestbook} link="/admin/guestbook" icon={<MessageSquare size={20} />} />
        <DashboardCard title="Skills" count={stats.skills} link="/admin/skills" icon={<Zap size={20} />} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="p-6 bg-secondary/30 border border-border rounded-xl">
          <h3 className="text-sm font-mono uppercase tracking-widest text-muted mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/admin/projects/new" className="text-center p-3 bg-primary/50 border border-border rounded-lg text-sm hover:border-accent transition-colors">+ New Project</Link>
            <Link href="/admin/vault/new" className="text-center p-3 bg-primary/50 border border-border rounded-lg text-sm hover:border-accent transition-colors">+ Creative Post</Link>
            <Link href="/admin/skills/new" className="text-center p-3 bg-primary/50 border border-border rounded-lg text-sm hover:border-accent transition-colors">+ Add Skill</Link>
            <Link href="/admin/guestbook" className="text-center p-3 bg-primary/50 border border-border rounded-lg text-sm hover:border-accent transition-colors">Moderate Messages</Link>
          </div>
        </div>
        <div className="p-6 bg-accent/10 border border-accent/20 rounded-xl">
          <h3 className="text-sm font-mono uppercase tracking-widest text-accent mb-4">Tips</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>• Projects mein Image URL ya Unsplash link daal sakte hain</li>
            <li>• Creative Vault mein Photo, Video, Idea, Essay sab add kar sakte hain</li>
            <li>• Guestbook messages yahan se moderate (delete) kar sakte hain</li>
            <li>• Skills mein category wise skills add karein</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ title, count, link, icon }: { title: string, count: number, link: string, icon: React.ReactNode }) {
  return (
    <Link href={link} className="block p-6 bg-secondary/30 border border-border rounded-xl hover:border-accent transition-colors group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-primary/50 rounded-lg border border-border text-accent">{icon}</div>
        <span className="text-5xl font-display text-accent">{count}</span>
      </div>
      <h3 className="text-sm font-mono uppercase tracking-widest text-muted group-hover:text-white transition-colors">{title}</h3>
      <div className="mt-2 text-xs text-muted flex items-center gap-1">
        Manage <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </Link>
  );
}
