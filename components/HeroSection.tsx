'use client';

import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { FloatingHearts } from './FloatingHearts';
import { QuestionPopup } from './QuestionPopup';
import { useCountdown } from '@/hooks/useCountdown';
import { MusicPlayer } from './MusicPlayer';

const QUESTIONS = [
  { question: 'Will you miss ur admin?', emoji: '❤️' },
];

export function HeroSection() {
  const [answered, setAnswered] = useState(false);
  const [showBackWarning, setShowBackWarning] = useState(false);
  const [showNoMessage, setShowNoMessage] = useState(false);
  const [targetDate, setTargetDate] = useState<Date | null>(null);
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

  const handleYesClick = () => {
    setAnswered(true);
  };

  const handleBackClick = () => {
    setShowBackWarning(true);
  };

  const handleStayClick = () => {
    setShowBackWarning(false);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-soft-pink via-background to-background pb-20">
      <FloatingHearts />
      <MusicPlayer />

      {/* Scattered Small Hearts Background - Avoid Center */}
      {Array.from({ length: 20 }).map((_, i) => {
        const leftPercent = (i * 5) % 100;
        const topPercent = (i * 5) % 100;
        
        // Exclude hearts from center area (where image and text are)
        const isCenterArea = leftPercent > 30 && leftPercent < 70 && topPercent > 25 && topPercent < 75;
        
        if (isCenterArea) return null;

        return (
          <motion.div
            key={`heart-${i}`}
            animate={{
              y: [0, 20, 0],
              x: [0, Math.sin(i * 0.5) * 20, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4 + (i % 3) * 1,
              delay: i * 0.1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="fixed text-heart pointer-events-none"
            style={{
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
              fontSize: `${8 + (i % 3) * 4}px`,
            }}
          >
            ❤️
          </motion.div>
        );
      })}

      {/* Countdown Widget - Top Right - Dark & Visible */}
      <div className="fixed top-8 right-8 z-40 animate-float">
        <motion.div 
          animate={{
            boxShadow: ['0 0 20px rgba(236, 72, 153, 0.8)', '0 0 40px rgba(236, 72, 153, 1)', '0 0 20px rgba(236, 72, 153, 0.8)']
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="bg-gradient-to-br from-gray-900 to-black border-3 border-heart rounded-2xl px-8 py-5 shadow-2xl backdrop-blur-lg"
        >
          <p className="text-sm font-bold text-white mb-3">Adnan returns in</p>
          <div className="flex items-center gap-4 text-white">
            <div className="text-center">
              <span className="block text-2xl font-black">{String(countdownTime.days).padStart(2, '0')}</span>
              <span className="text-xs text-gray-300">Days</span>
            </div>
            <span className="text-xs text-gray-500">•</span>
            <div className="text-center">
              <span className="block text-2xl font-black">{String(countdownTime.hours).padStart(2, '0')}</span>
              <span className="text-xs text-gray-300">Hrs</span>
            </div>
            <span className="text-xs text-gray-500">•</span>
            <div className="text-center">
              <span className="block text-2xl font-black">{String(countdownTime.minutes).padStart(2, '0')}</span>
              <span className="text-xs text-gray-300">Min</span>
            </div>
            <span className="text-xs text-gray-500">•</span>
            <div className="text-center">
              <span className="block text-2xl font-black">{String(countdownTime.seconds).padStart(2, '0')}</span>
              <span className="text-xs text-gray-300">Sec</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative w-full h-full min-h-screen flex flex-col items-center justify-center px-4">
        {!answered && !showBackWarning && !showNoMessage && (
          <>
            <QuestionPopup
              question={QUESTIONS[0].question}
              emoji={QUESTIONS[0].emoji}
              onYesClick={handleYesClick}
              onNoClick={() => setShowNoMessage(true)}
              questionNumber={1}
              totalQuestions={1}
            />

            {/* Go Back Section */}
            <motion.button
              onClick={handleBackClick}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-foreground hover:text-heart text-sm md:text-base font-bold transition-colors underline"
            >
              Wait... you're leaving already? 🥺
            </motion.button>
          </>
        )}

        {/* Show picture after YES */}
        {answered && !showBackWarning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center w-full"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1], rotateY: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-8"
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BUxfTwioWujIgXAILTFGxniPryHi62.png"
                alt="Us"
                className="w-96 h-96 object-cover rounded-3xl shadow-2xl border-4 border-heart"
              />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">I love you more every day ❤️</h2>
            <p className="text-lg md:text-xl text-foreground font-semibold mb-8">Come back soon, your admin is missing you</p>
            <motion.a
              href="/countdown"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-5 bg-gradient-to-r from-gray-900 to-black border-3 border-heart text-white font-bold text-xl rounded-full hover:shadow-2xl transition-all shadow-lg"
            >
              See the Countdown
            </motion.a>
          </motion.div>
        )}

        {/* NO Message Popup */}
        {showNoMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 flex items-center justify-center px-4 z-50"
          >
            <div 
              className="absolute inset-0 bg-black/30 backdrop-blur-sm" 
              onClick={() => setShowNoMessage(false)} 
            />
            <motion.div
              className="relative bg-gradient-to-br from-white to-soft-pink rounded-3xl p-12 md:p-16 max-w-md shadow-2xl border-4 border-heart text-center"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-7xl md:text-8xl mb-6"
              >
                💔
              </motion.div>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                Why NO?
              </h3>
              <p className="text-lg md:text-2xl text-foreground/80 mb-8 font-semibold">
                Your admin is heartbroken!
              </p>
              <motion.button
                onClick={() => setShowNoMessage(false)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-heart to-rose text-white font-bold text-lg rounded-full"
              >
                Reconsider?
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Back Warning Popup */}
        {showBackWarning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 flex items-center justify-center px-4 z-50"
          >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setShowBackWarning(false)} />
            <motion.div
              className="relative bg-white rounded-3xl p-8 md:p-12 max-w-md shadow-2xl border-2 border-heart"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <p className="text-center text-lg md:text-2xl font-bold text-foreground mb-2">Permission Denied</p>
              <p className="text-center text-base md:text-lg text-foreground/70 mb-6">
                Your admin still needs attention ❤️
              </p>

              <div className="space-y-3">
                <motion.button
                  onClick={handleStayClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-heart to-rose text-white font-semibold rounded-xl"
                >
                  Okay I'll stay 😭
                </motion.button>

                <EscapingButton />
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
