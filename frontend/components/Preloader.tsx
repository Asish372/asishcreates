'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scroll while loading to ensure website doesn't show/scroll early
    document.body.style.overflow = 'hidden';

    let currentProgress = 0;
    
    // Smooth custom easing for the counter
    const interval = setInterval(() => {
      // Randomly increase progress to simulate real loading
      currentProgress += Math.floor(Math.random() * 12) + 2;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(currentProgress);
        clearInterval(interval);
        
        // Wait a little bit at 100% before triggering the exit animation
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = '';
        }, 800);
      } else {
        setProgress(currentProgress);
      }
    }, 40); // Faster interval for an engaging, quick count on every refresh

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ 
            y: '-100%',
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] bg-[#0A0A0A] text-cream flex flex-col justify-between p-6 sm:p-12 overflow-hidden"
        >
          {/* Top Info */}
          <div className="flex justify-between items-start font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Asish Bindhani
              <br />
              Digital Portfolio
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-right"
            >
              Est. {new Date().getFullYear()}
              <br />
              Odisha, India
            </motion.div>
          </div>

          {/* Decorative Center Elements with Animated Logo */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
            {/* Pulsing Logo */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 drop-shadow-[0_0_30px_rgba(178,130,40,0.3)] z-10"
            >
              <Image 
                src="/preloader-logo.png" 
                alt="Loading Logo" 
                fill 
                className="object-contain animate-pulse" 
                priority
              />
            </motion.div>
            
            {/* Abstract Background Rings */}
            <div className="absolute w-[80vw] h-[80vw] max-w-3xl max-h-3xl rounded-full border border-white/5 opacity-20 mix-blend-difference" />
            <div className="absolute w-[60vw] h-[60vw] max-w-xl max-h-xl rounded-full border border-white/5 opacity-20 mix-blend-difference" />
          </div>

          {/* Bottom Info & Counter */}
          <div className="flex flex-col sm:flex-row justify-between items-end gap-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-mono text-[10px] sm:text-xs text-accent uppercase tracking-widest space-y-2 order-2 sm:order-1"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-ping" />
                <span>System Initialization</span>
              </div>
              <div className="text-muted">Loading aesthetic assets...</div>
              {/* Minimal Loading Bar */}
              <div className="w-48 h-[1px] bg-white/10 mt-4 overflow-hidden relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
            </motion.div>
            
            {/* The giant number counter */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-display tracking-tighter leading-none text-white order-1 sm:order-2"
            >
              {progress}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
