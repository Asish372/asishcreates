'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function AdminGuestbookPage() {
  const [messages, setMessages] = useState<any[]>([]);

  const load = async () => {
    try {
      const data = await apiFetch('/api/guestbook');
      setMessages(data || []);
    } catch { /* ignore */ }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    try {
      await apiFetch(`/api/guestbook/${id}`, { method: 'DELETE' });
      load();
    } catch (err: any) { alert(err.message); }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display mb-2">Guestbook Moderation</h1>
        <p className="text-muted">Review and moderate visitor messages.</p>
      </div>

      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className="p-6 bg-secondary/30 border border-border rounded-xl flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-medium text-white">{msg.name}</span>
                <span className="text-[10px] font-mono text-muted">{new Date(msg.created_at).toLocaleDateString()}</span>
              </div>
              <p className="text-muted">{msg.message}</p>
            </div>
            <button onClick={() => handleDelete(msg.id)} className="text-red-400 hover:text-red-300 text-[10px] uppercase font-mono tracking-widest shrink-0">
              Delete
            </button>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="p-12 text-center text-muted italic border border-dashed border-border rounded-xl">
            No guestbook entries yet.
          </div>
        )}
      </div>
    </div>
  );
}
