'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<any[]>([]);

  const load = async () => {
    try {
      const data = await apiFetch('/api/skills');
      setSkills(data || []);
    } catch { /* ignore */ }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return;
    try {
      await apiFetch(`/api/skills/${id}`, { method: 'DELETE' });
      load();
    } catch (err: any) { alert(err.message); }
  };

  // Group by category
  const categories = skills.reduce((acc: Record<string, any[]>, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display mb-2">Skills</h1>
          <p className="text-muted">Manage your skills by category and proficiency.</p>
        </div>
        <Link href="/admin/skills/new" className="bg-accent text-black px-6 py-2 rounded-lg font-bold hover:bg-accent/80 transition-colors">
          + Add Skill
        </Link>
      </div>

      {Object.entries(categories).map(([category, categorySkills]) => (
        <div key={category} className="bg-secondary/30 border border-border rounded-xl overflow-hidden">
          <div className="bg-secondary/50 px-6 py-3 border-b border-border">
            <h3 className="text-sm font-mono uppercase tracking-widest text-accent">{category}</h3>
          </div>
          <div className="divide-y divide-border">
            {(categorySkills as any[]).map((skill: any) => (
              <div key={skill.id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-white font-medium">{skill.name}</span>
                  <div className="flex-1 max-w-xs h-1.5 bg-primary rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${skill.proficiency}%` }} />
                  </div>
                  <span className="text-xs text-muted font-mono">{skill.proficiency}%</span>
                </div>
                <button onClick={() => handleDelete(skill.id)} className="text-red-400 hover:text-red-300 text-[10px] uppercase font-mono tracking-widest">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {skills.length === 0 && (
        <div className="p-12 text-center text-muted italic border border-dashed border-border rounded-xl">
          No skills added yet. Click &quot;+ Add Skill&quot; to get started.
        </div>
      )}
    </div>
  );
}
