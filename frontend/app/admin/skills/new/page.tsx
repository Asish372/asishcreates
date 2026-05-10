'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function NewSkillPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    try {
      await apiFetch('/api/skills', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          category: formData.get('category'),
          proficiency: parseInt(formData.get('proficiency') as string) || 50,
        }),
      });
      router.push('/admin/skills');
    } catch (err: any) {
      alert(err.message);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display">Add New Skill</h1>
        <Link href="/admin/skills" className="text-muted hover:text-white transition-colors text-sm uppercase tracking-widest">Cancel</Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/30 p-8 border border-border rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">Skill Name</label>
            <input type="text" name="name" required placeholder="e.g. React.js" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">Category</label>
            <input type="text" name="category" required placeholder="e.g. Frontend, Backend, Tools" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Proficiency (0-100)</label>
          <input type="number" name="proficiency" min="0" max="100" defaultValue="50" className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
        </div>

        <div className="pt-6 border-t border-border flex justify-end">
          <button type="submit" disabled={isSubmitting} className="bg-accent text-black px-8 py-3 rounded-lg font-bold hover:bg-accent/80 transition-colors disabled:opacity-50">
            {isSubmitting ? 'Saving...' : 'Save Skill'}
          </button>
        </div>
      </form>
    </div>
  );
}
