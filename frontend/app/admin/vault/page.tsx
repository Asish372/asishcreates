'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { apiFetch } from '@/lib/api';

export default function AdminVaultPage() {
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');

  const load = async () => {
    try {
      const url = filter === 'all' ? '/api/vault' : `/api/vault?type=${filter}`;
      const data = await apiFetch(url);
      setItems(data || []);
    } catch { /* ignore */ }
  };

  useEffect(() => { load(); }, [filter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return;
    try {
      await apiFetch(`/api/vault/${id}`, { method: 'DELETE' });
      load();
    } catch (err: any) { alert(err.message); }
  };

  const types = ['all', 'photo', 'video', 'idea', 'essay', 'template'];
  const typeColors: Record<string, string> = { photo: 'text-blue-400', video: 'text-purple-400', idea: 'text-yellow-400', essay: 'text-green-400', template: 'text-pink-400' };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display mb-2">Creative Vault</h1>
          <p className="text-muted">Manage photos, videos, ideas, essays & templates.</p>
        </div>
        <Link href="/admin/vault/new" className="bg-accent text-black px-6 py-2 rounded-lg font-bold hover:bg-accent/80 transition-colors">
          + New Entry
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border transition-colors ${filter === t ? 'bg-accent text-black border-accent' : 'border-border text-muted hover:border-white'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-secondary/30 border border-border rounded-xl overflow-hidden group">
            {item.content_url && (item.type === 'photo' || item.type === 'video') && (
              <div className="relative aspect-video bg-primary">
                <Image src={item.content_url} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 50vw" />
              </div>
            )}
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] uppercase font-mono tracking-widest ${typeColors[item.type] || 'text-muted'}`}>{item.type}</span>
                <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300 text-[10px] uppercase font-mono tracking-widest">Delete</button>
              </div>
              <h3 className="font-display text-lg">{item.title}</h3>
              {item.description && <p className="text-sm text-muted line-clamp-2">{item.description}</p>}
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full p-12 text-center text-muted italic border border-dashed border-border rounded-xl">
            No entries found. Click &quot;+ New Entry&quot; to add one.
          </div>
        )}
      </div>
    </div>
  );
}
