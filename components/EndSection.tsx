'use client';

import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import confetti from 'canvas-confetti';

export function EndSection() {
  const [showSecret, setShowSecret] = useState(false);
  const [loveMeter, setLoveMeter] = useState(94);

  useKonamiCode(() => {
    setShowSecret(true);
    // Confetti celebration for Konami code
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 360,
          origin: { x: Math.random(), y: Math.random() * 0.5 },
          colors: ['#ec4899', '#dc2626', '#ffc0cb', '#ff1493', '#ffffff'],
        });
      }, i * 300);
    }
  });

  useEffect(() => {
    // Animate love meter incrementally
    const interval = setInterval(() => {
      setLoveMeter((prev) => {
        if (prev >= 100) return 100;
        return Math.min(prev + Math.random() * 2, 100);
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-heart/10 via-background to-rose/10 flex flex-col items-center justify-center px-4 relative overflow-hidden pb-20">
      {/* Ascending heart rain animation */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-window.innerHeight, -window.innerHeight * 2],
            x: [0, (Math.random() - 0.5) * 300],
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'easeInOut',
          }}
          className="absolute pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '-100px',
            fontSize: `${24 + Math.random() * 32}px`,
          }}
        >
          ❤️
        </motion.div>
      ))}

      <div className="max-w-2xl z-10">
        {/* Main Emotional Message */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance"
          >
            Everything to Me
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-6xl md:text-8xl mb-8 animate-bounce-heart"
          >
            💕
          </motion.div>

            <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-foreground font-semibold text-balance leading-relaxed"
          >
            Mumbai may have your meetings, but Hyderabad still has your heart. Every moment without you feels incomplete, 
            and every moment with you feels like home. You mean everything to me.
          </motion.p>
        </motion.div>

        {/* Love Meter - Enhanced */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mb-12 p-8 bg-gradient-to-br from-white/90 to-soft-pink/50 backdrop-blur rounded-2xl border-2 border-heart shadow-lg"
        >
          <h3 className="text-center font-bold text-lg text-foreground mb-4">My Love Meter</h3>
          <div className="w-full bg-soft-pink rounded-full h-6 overflow-hidden border border-heart">
            <motion.div
              animate={{ width: `${loveMeter}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-heart via-rose to-heart"
            />
          </div>
          <motion.p
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-center text-base font-bold text-heart mt-3"
          >
            {Math.round(loveMeter)}% and still growing...
          </motion.p>
        </motion.div>

        {/* Konami Code Secret */}
        {showSecret && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="mb-12 p-8 bg-gradient-to-br from-yellow-100 to-rose/20 border-4 border-yellow-400 rounded-2xl shadow-xl"
          >
            <motion.p
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-center text-lg md:text-xl font-bold text-foreground"
            >
              🎉 Admin Access Granted! 🎉
            </motion.p>
            <p className="text-center text-foreground font-semibold mt-3">
              You found the secret code! This entire experience was crafted with every bit of love I have. 
              Every animation, every button, every moment - all for you.
            </p>
          </motion.div>
        )}

        {/* Beautiful Ending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center"
        >
          <p className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-balance">
            I&apos;ll be waiting for you ❤️
          </p>
          <p className="text-lg md:text-xl text-foreground font-semibold mb-8">— Maha Syeda</p>

          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(236, 72, 153, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/'}
            className="px-8 py-4 bg-gradient-to-r from-heart to-rose text-white rounded-full font-bold text-lg shadow-lg hover:shadow-2xl transition-all"
          >
            Start Over
          </motion.button>
        </motion.div>

        {/* Konami Hint */}
        <motion.p
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-xs md:text-sm text-foreground font-semibold mt-12"
        >
          {showSecret ? '✨' : '🔐 Hint: Try arrow keys (↑↑↓↓←→←→BA)'}
        </motion.p>
      </div>
    </div>
  );
}
