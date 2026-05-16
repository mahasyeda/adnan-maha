'use client';

import { motion } from 'framer-motion';
import React, { useMemo } from 'react';

export function FloatingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      delay: i * 0.1,
      duration: 4 + Math.random() * 2,
      size: 20 + Math.random() * 30,
      startX: Math.random() * 100,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{
            y: typeof window !== 'undefined' ? window.innerHeight : 0,
            x: `${heart.startX}%`,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeIn',
          }}
          className="absolute text-heart"
          style={{ fontSize: `${heart.size}px` }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
