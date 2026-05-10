'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);

  const loadProjects = async () => {
    try {
      const data = await apiFetch('/api/projects');
      setProjects(data || []);
    } catch { /* ignore */ }
  };

  useEffect(() => { loadProjects(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await apiFetch(`/api/projects/${id}`, { method: 'DELETE' });
      loadProjects(); // Refresh the list
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display mb-2">Projects</h1>
          <p className="text-muted">Manage your portfolio projects.</p>
        </div>
        <Link href="/admin/projects/new" className="bg-accent text-black px-6 py-2 rounded-lg font-bold hover:bg-accent/80 transition-colors">
          + New Project
        </Link>
      </div>

      <div className="bg-secondary/30 border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/50 border-b border-border uppercase font-mono text-[10px] tracking-widest text-muted">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Featured</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((project) => (
              <tr key={project.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-6 py-4 font-medium">{project.title}</td>
                <td className="px-6 py-4 text-muted">{project.category}</td>
                <td className="px-6 py-4">
                  {project.is_featured ? <span className="text-accent">Yes</span> : <span className="text-muted">No</span>}
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleDelete(project.id)}
                    className="text-red-400 hover:text-red-300 transition-colors uppercase font-mono tracking-widest text-[10px]"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-muted italic">No projects found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
