'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function NewVaultEntryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState('photo');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      await apiFetch('/api/vault', {
        method: 'POST',
        body: JSON.stringify({
          type: selectedType,
          title: formData.get('title'),
          content_url: formData.get('content_url'),
          description: formData.get('description'),
          metadata: {},
        }),
      });
      router.push('/admin/vault');
    } catch (err: any) {
      alert(err.message);
      setIsSubmitting(false);
    }
  }

  const types = ['photo', 'video', 'idea', 'essay', 'template'];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display">New Creative Entry</h1>
        <Link href="/admin/vault" className="text-muted hover:text-white transition-colors text-sm uppercase tracking-widest">Cancel</Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/30 p-8 border border-border rounded-xl">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Type</label>
          <div className="flex gap-2 flex-wrap">
            {types.map(t => (
              <button key={t} type="button" onClick={() => setSelectedType(t)} className={`px-4 py-2 rounded-lg text-sm uppercase tracking-widest border transition-colors ${selectedType === t ? 'bg-accent text-black border-accent' : 'border-border text-muted hover:border-white'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Title</label>
          <input type="text" name="title" required className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
        </div>

        {(selectedType === 'photo' || selectedType === 'video') && (
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-muted">{selectedType === 'photo' ? 'Image URL' : 'Video URL'}</label>
            <input type="url" name="content_url" placeholder="https://..." className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted">Description</label>
          <textarea name="description" rows={selectedType === 'essay' ? 8 : 4} className="w-full bg-primary/50 border border-border rounded-lg p-3 text-white focus:border-accent outline-none" />
        </div>

        <div className="pt-6 border-t border-border flex justify-end">
          <button type="submit" disabled={isSubmitting} className="bg-accent text-black px-8 py-3 rounded-lg font-bold hover:bg-accent/80 transition-colors disabled:opacity-50">
            {isSubmitting ? 'Saving...' : 'Save Entry'}
          </button>
        </div>
      </form>
    </div>
  );
}
