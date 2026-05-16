'use client';

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import React, { useState, useRef } from 'react';

interface QuestionPopupProps {
  question: string;
  emoji: string;
  onYesClick: () => void;
  onNoClick: () => void;
  questionNumber: number;
  totalQuestions: number;
}

export function QuestionPopup({
  question,
  emoji,
  onYesClick,
  onNoClick,
  questionNumber,
  totalQuestions,
}: QuestionPopupProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showTeasing, setShowTeasing] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const teasingMessages = [
    'Nice try Mr. Boss\'s Son 😏',
    'Negative opinions are disabled by Admin.',
    'Access denied ❤️',
    'Your admin already knows the answer.',
    'System detected fake response.',
    'You can\'t escape this one 😉',
    'Admin says NO is not allowed!',
  ];

  const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!noButtonRef.current) return;

    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;

    setNoButtonPos({ x: randomX, y: randomY });
    setShowTeasing(true);
    setAttemptCount(attemptCount + 1);

    setTimeout(() => setShowTeasing(false), 1500);
  };

  const handleYesClick = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#ec4899', '#dc2626', '#ffc0cb', '#ff1493', '#ffffff'],
    });

    setTimeout(() => {
      onYesClick();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Floating hearts around popup */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, Math.cos((i / 6) * Math.PI * 2) * 80],
            y: [0, Math.sin((i / 6) * Math.PI * 2) * 80],
          }}
          transition={{
            duration: 3,
            delay: i * 0.2,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute w-6 h-6 text-heart text-2xl"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Main Popup Card */}
      <motion.div
        className="relative bg-gradient-to-br from-white to-soft-pink rounded-3xl px-8 md:px-12 py-12 max-w-md shadow-2xl border-2 border-heart backdrop-blur-md"
        animate={{
          boxShadow: ['0 0 40px rgba(236, 72, 153, 0.5)', '0 0 60px rgba(236, 72, 153, 0.7)'],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Progress indicator */}
        <div className="absolute top-4 right-6 text-xs md:text-sm font-semibold text-foreground/60">
          {questionNumber}/{totalQuestions}
        </div>

        {/* Emoji */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl md:text-7xl text-center mb-6"
        >
          {emoji}
        </motion.div>

        {/* Question */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8 text-balance leading-tight">
          {question}
        </h2>

        {/* Buttons */}
        <div className="space-y-4 relative z-10">
          {/* YES Button */}
          <motion.button
            onClick={handleYesClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-6 py-4 bg-gradient-to-r from-heart to-rose text-foreground font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          >
            YES ❤️
          </motion.button>

          {/* NO Button - Shows Reaction Message */}
          <motion.button
            ref={noButtonRef}
            onClick={onNoClick}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            animate={noButtonPos}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 10,
              mass: 0.5,
            }}
            className="w-full px-6 py-4 bg-white border-2 border-foreground/30 text-foreground font-bold text-lg rounded-2xl hover:border-foreground/50 transition-colors"
          >
            NO 😒
          </motion.button>
        </div>

        {/* Teasing message */}
        {showTeasing && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-full mt-6 left-1/2 transform -translate-x-1/2 text-center text-sm md:text-base text-foreground/70 font-semibold whitespace-nowrap w-full px-4"
          >
            {teasingMessages[attemptCount % teasingMessages.length]}
          </motion.p>
        )}

        {/* Correct answer message after click */}
        {noButtonPos.x !== 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center"
          >
            <p className="text-sm text-foreground/60 italic">The NO button loves to run away... 😄</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
