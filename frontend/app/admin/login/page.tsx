'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { apiFetch } from '@/lib/api';

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    const password = formData.get('password') as string;

    try {
      await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      router.push('/admin');
    } catch (err: any) {
      setError(err.message || 'Invalid password');
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 bg-secondary/50 border border-border rounded-2xl backdrop-blur-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Admin Control</h1>
          <p className="text-muted text-sm font-mono uppercase tracking-widest">Authorized personnel only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password" 
              name="password" 
              placeholder="Enter Master Password" 
              required
              className="w-full bg-primary/50 border border-border px-4 py-3 rounded-lg text-white focus:outline-none focus:border-accent transition-colors font-mono"
            />
          </div>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded-lg transition-colors flex justify-center items-center gap-2"
          >
            {isLoading ? 'Authenticating...' : 'Access Dashboard'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
