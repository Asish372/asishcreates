'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';

export default function PageProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  return (
    <motion.div
      key={routeKey}
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
      transition={{ duration: 0.55, times: [0, 0.85, 1], ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 h-1 bg-accent z-[9999] origin-left pointer-events-none"
    />
  );
}
