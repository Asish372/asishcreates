'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthed, setIsAuthed] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Skip auth check on the login page itself
    if (pathname === '/admin/login') {
      setIsChecking(false);
      setIsAuthed(true); // Let the login page render
      return;
    }

    const checkAuth = async () => {
      try {
        await apiFetch('/api/auth/verify');
        setIsAuthed(true);
      } catch {
        router.replace('/admin/login');
      } finally {
        setIsChecking(false);
      }
    };
    checkAuth();
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch { /* ignore */ }
    router.push('/admin/login');
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-muted font-mono text-sm uppercase tracking-widest animate-pulse">Verifying...</div>
      </div>
    );
  }

  // On login page, render children directly without the nav chrome
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-primary text-cream font-sans">
      <nav className="border-b border-border bg-secondary/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="font-display text-xl text-accent">
                Admin
              </Link>
              <div className="hidden sm:flex gap-6 text-sm font-mono uppercase tracking-wider text-muted">
                <Link href="/admin/projects" className="hover:text-white transition-colors">Projects</Link>
                <Link href="/admin/vault" className="hover:text-white transition-colors">Creative Vault</Link>
                <Link href="/admin/guestbook" className="hover:text-white transition-colors">Guestbook</Link>
                <Link href="/admin/skills" className="hover:text-white transition-colors">Skills</Link>
                <Link href="/admin/settings" className="hover:text-white transition-colors">Settings</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/" target="_blank" className="text-xs uppercase tracking-widest text-muted hover:text-white">View Site</Link>
              <button 
                onClick={handleLogout}
                className="text-xs uppercase tracking-widest text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isAuthed && children}
      </main>
    </div>
  );
}
