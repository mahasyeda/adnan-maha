'use client';

import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { useCountdown } from '@/hooks/useCountdown';
import confetti from 'canvas-confetti';

export function CountdownSection() {
  const [targetDate, setTargetDate] = useState<Date | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const countdownTime = useCountdown(targetDate || new Date());

  useEffect(() => {
    // Set target to next Friday at 11:00 AM
    const now = new Date();
    const currentDay = now.getDay();
    const daysUntilFriday = currentDay === 5 ? 7 : (5 - currentDay + 7) % 7 || 7;
    const target = new Date(now);
    target.setDate(target.getDate() + daysUntilFriday);
    target.setHours(11, 0, 0, 0);
    setTargetDate(target);
  }, []);

  useEffect(() => {
    if (countdownTime.totalSeconds <= 0 && targetDate) {
      setShowMessage(true);

      // Heart rain effect
      for (let i = 0; i < 10; i++) {
        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 360,
            origin: { x: Math.random(), y: 0 },
            colors: ['#ec4899', '#dc2626', '#ffc0cb', '#ff1493', '#ffffff'],
          });
        }, i * 200);
      }
    }
  }, [countdownTime.totalSeconds, targetDate]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-soft-pink via-background to-background flex flex-col items-center justify-center px-4 relative overflow-hidden pb-20">
      {/* Siren animation background */}
      {showMessage && (
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
          }}
          className="absolute inset-0 bg-gradient-to-r from-heart/20 via-transparent to-rose/20 pointer-events-none"
        />
      )}

      {/* Floating hearts background */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.cos((i / 12) * Math.PI * 2) * 30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="absolute text-4xl md:text-5xl pointer-events-none"
          style={{
            left: `${(i * 8.3) % 100}%`,
            top: `${(i * 10) % 100}%`,
          }}
        >
          ❤️
        </motion.div>
      ))}

      <AnimatePresence mode="wait">
        {!showMessage ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="text-center z-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2 text-balance">
              Time left until Adnan returns to his admin
            </h1>
            <p className="text-lg md:text-2xl text-foreground font-semibold mb-12">Friday 11:00 AM</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
              {[
                { value: countdownTime.days, label: 'Days' },
                { value: countdownTime.hours, label: 'Hours' },
                { value: countdownTime.minutes, label: 'Minutes' },
                { value: countdownTime.seconds, label: 'Seconds' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(236, 72, 153, 0.5)' }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-4 md:p-6 border-2 border-heart shadow-lg"
                >
                  <motion.div
                    key={item.value}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-4xl md:text-6xl font-bold text-heart mb-2"
                  >
                    {String(item.value).padStart(2, '0')}
                  </motion.div>
                  <p className="text-xs md:text-sm text-foreground font-semibold">{item.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-foreground text-base md:text-lg font-semibold"
            >
              ✨ Something beautiful is coming... ✨
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center z-10 max-w-2xl"
          >
            {/* Siren Alert Box */}
            <motion.div
              animate={{
                rotate: [0, -2, 2, 0],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
              }}
              className="mb-8 bg-white border-4 border-heart rounded-2xl p-8 shadow-2xl"
            >
              <p className="text-3xl md:text-5xl font-bold text-heart mb-2">⚠️ ALERT ⚠️</p>
              <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">Business trip completed.</p>
              <p className="text-xl md:text-2xl text-foreground/80">Return to Maha Syeda immediately ❤️</p>
            </motion.div>

            {/* Celebration */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl md:text-9xl mb-6"
            >
              💕
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              It&apos;s Time to Come Home!
            </h2>
            <p className="text-lg md:text-2xl text-foreground/70 mb-8">
              Your admin has been waiting for you ❤️
            </p>

            <motion.a
              href="/end"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-to-r from-heart to-rose text-white font-bold text-lg rounded-full hover:shadow-lg transition-shadow"
            >
              Continue to the End
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
