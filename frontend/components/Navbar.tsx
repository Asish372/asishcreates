'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { ThemeToggle } from './ThemeToggle';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Index', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'Skills', href: '/skills' },
  { name: 'About', href: '/about' },
  { name: 'Now', href: '/now' },
  { name: 'Creative', href: '/creative' },
  { name: 'Guestbook', href: '/guestbook' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolledRef = useRef(false);
  const frameRef = useRef(0);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (frameRef.current) return;

      frameRef.current = requestAnimationFrame(() => {
        const nextIsScrolled = window.scrollY > 20;
        if (nextIsScrolled !== isScrolledRef.current) {
          isScrolledRef.current = nextIsScrolled;
          setIsScrolled(nextIsScrolled);
        }
        frameRef.current = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-500 pt-6 px-4 md:px-8">
      <motion.div 
        layout
        className={cn(
          "mx-auto flex justify-between items-center transition-all duration-500 max-w-5xl",
          isScrolled ? "bg-primary/80 backdrop-blur-md py-3 px-6 rounded-2xl border border-border shadow-xl shadow-black/5 dark:shadow-white/5" : "py-4 px-2"
        )}
      >
        <Link href="/" className="shrink-0 z-50 flex items-center group">
          <div className="relative h-14 w-52 md:w-64">
            <Image 
              src="/logo.png" 
              alt="asishcreates" 
              fill
              className="object-contain transition-transform group-hover:scale-105"
              sizes="(min-width: 768px) 256px, 208px"
              priority
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex bg-secondary/80 rounded-full p-1.5 border border-border/50 backdrop-blur-md relative shadow-inner">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  className={cn(
                    "relative text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors z-10",
                    isActive ? "text-primary font-medium" : "text-muted hover:text-cream"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-accent rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-3 z-50">
          <ThemeToggle />
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-cream p-2 bg-secondary/80 rounded-full border border-border backdrop-blur-md"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
             initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
             animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
             exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
             transition={{ duration: 0.5 }}
             className="fixed inset-0 min-h-[100dvh] w-full bg-primary/95 backdrop-blur-3xl z-40 flex flex-col justify-center items-center px-6"
          >
            <div className="absolute top-0 right-0 p-32 bg-accent/10 blur-[100px] rounded-full" />
            <div className="flex flex-col gap-8 w-full max-w-sm">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                  >
                    <Link
                      href={link.href}
                      prefetch={true}
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex flex-col gap-2"
                    >
                      <span className={cn(
                        "text-5xl uppercase tracking-wider font-display transition-colors",
                        isActive ? "text-accent" : "text-cream group-hover:text-accent/70"
                      )}>
                        {link.name}
                      </span>
                      {isActive && <div className="h-1 w-12 bg-accent" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
