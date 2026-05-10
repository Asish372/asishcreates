'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function GuestbookPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const loadMessages = async () => {
    try {
      const data = await apiFetch('/api/guestbook');
      setMessages(data || []);
    } catch (err) {
      console.error('Failed to load guestbook:', err);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await apiFetch('/api/guestbook', {
        method: 'POST',
        body: JSON.stringify({ name, message }),
      });
      setName('');
      setMessage('');
      loadMessages();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative bg-primary min-h-screen text-cream overflow-hidden">
      <CustomCursor />
      <Navbar />

      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -z-10" />

      <section className="pt-40 pb-24 container-custom max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-6 mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/80 rounded-full border border-border">
            <span className="text-[10px] uppercase tracking-widest text-muted">Leave a trace</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display leading-[0.9] tracking-tighter">
            The <span className="italic text-accent">Guestbook.</span>
          </h1>
          <p className="text-xl text-muted font-sans leading-relaxed pt-4 max-w-2xl mx-auto">
            Drop a message, share a thought, or just say hi. This is a public ledger of visitors.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-secondary/40 border border-border rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-xl mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
               <input 
                 type="text" 
                 placeholder="Your name" 
                 required
                 value={name}
                 onChange={(e) => setName(e.target.value)}
                 className="flex-1 bg-primary/50 border border-border rounded-xl px-4 py-3 placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
               />
               <input 
                 type="email" 
                 placeholder="Your email (optional)" 
                 className="flex-1 bg-primary/50 border border-border rounded-xl px-4 py-3 placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
               />
            </div>
            <textarea 
               placeholder="Write your message here..." 
               rows={4}
               required
               value={message}
               onChange={(e) => setMessage(e.target.value)}
               className="w-full bg-primary/50 border border-border rounded-xl p-4 placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
            />
            <div className="flex justify-end">
               <button 
                 type="submit" 
                 disabled={isSubmitting}
                 className="group relative px-6 py-3 bg-cream text-primary rounded-xl font-medium overflow-hidden shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
               >
                  <span className="relative z-10 flex items-center gap-2">
                     {isSubmitting ? 'Signing...' : 'Sign Guestbook'}
                     {!isSubmitting && <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </span>
               </button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-y-6"
        >
           <h3 className="text-sm font-mono uppercase tracking-widest text-muted border-b border-border pb-4">Previous Entries</h3>
           
           <div className="grid grid-cols-1 gap-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-secondary/20 border border-border group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-cream">{msg.name}</span>
                    <span className="text-[10px] font-mono text-muted">{new Date(msg.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-muted leading-relaxed">{msg.message}</p>
                </motion.div>
              ))}
              {messages.length === 0 && (
                <div className="p-6 rounded-2xl bg-secondary/20 border border-border border-dashed h-32 flex items-center justify-center">
                   <span className="text-muted/50 font-mono text-sm">No messages yet. Be the first!</span>
                </div>
              )}
           </div>
        </motion.div>
      </section>
    </main>
  );
}
