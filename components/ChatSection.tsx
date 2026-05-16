'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface Question {
  id: number;
  question: string;
  options: Array<{
    text: string;
    celebration?: boolean;
  }>;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Do you remember our first meeting?',
    options: [
      { text: 'Like it was yesterday', celebration: true },
      { text: 'Sort of', celebration: false },
      { text: 'Not really', celebration: false },
    ],
  },
  {
    id: 2,
    question: 'What makes me smile the most?',
    options: [
      { text: 'You being yourself', celebration: true },
      { text: 'Surprises', celebration: false },
      { text: 'Everything about you', celebration: true },
    ],
  },
  {
    id: 3,
    question: 'If you could have one superpower, what would it be?',
    options: [
      { text: 'To always be with you', celebration: true },
      { text: 'To read minds', celebration: false },
      { text: 'To stop time', celebration: false },
    ],
  },
];

export function ChatSection() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [escapingButtons, setEscapingButtons] = useState<Set<number>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageIdRef = useRef(0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Add initial message
    setTimeout(() => {
      const initialMessage: Message = {
        id: messageIdRef.current++,
        text: 'Hey, I want to ask you a few questions. Can you answer honestly?',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages([initialMessage]);

      setTimeout(() => {
        const question: Message = {
          id: messageIdRef.current++,
          text: QUESTIONS[0].question,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, question]);
      }, 800);
    }, 300);
  }, []);

  const handleButtonHover = (optionIndex: number, event: React.MouseEvent<HTMLButtonElement>) => {
    if (Math.random() > 0.6) {
      const btn = event.currentTarget;
      const x = Math.random() * (window.innerWidth - 200);
      const y = Math.random() * (window.innerHeight - 100);

      btn.style.position = 'fixed';
      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;

      setEscapingButtons((prev) => new Set(prev).add(optionIndex));

      setTimeout(() => {
        setEscapingButtons((prev) => {
          const newSet = new Set(prev);
          newSet.delete(optionIndex);
          return newSet;
        });
        btn.style.position = 'relative';
        btn.style.left = '0';
        btn.style.top = '0';
      }, 600);
    }
  };

  const handleOptionClick = (option: { text: string; celebration?: boolean }) => {
    const userMessage: Message = {
      id: messageIdRef.current++,
      text: option.text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    if (option.celebration) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e91e63', '#ff6b9d', '#ffc0cb', '#ff1493'],
      });
    }

    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        const nextQuestion = QUESTIONS[currentQuestionIndex + 1];
        const botMessage: Message = {
          id: messageIdRef.current++,
          text: nextQuestion.question,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const finalMessage: Message = {
          id: messageIdRef.current++,
          text: 'I have something more to show you...',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, finalMessage]);

        setTimeout(() => {
          router.push('/gallery');
        }, 1500);
      }
    }, 600);
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="w-full h-screen bg-background flex flex-col">
      <div className="sticky top-0 z-50 bg-soft-pink/80 backdrop-blur border-b border-border py-4 px-4 md:px-6">
        <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center">Let&apos;s Chat</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs md:max-w-sm px-4 py-3 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-heart text-white rounded-br-none'
                    : 'bg-card text-foreground border border-border rounded-bl-none'
                }`}
              >
                <p className="text-sm md:text-base break-words">{msg.text}</p>
                {msg.sender === 'bot' && (
                  <p className="text-xs opacity-50 mt-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {currentQuestion && messages.length > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-2 mt-6"
          >
            {currentQuestion.options.map((option, idx) => (
              <motion.button
                key={idx}
                onMouseEnter={(e) => handleButtonHover(idx, e)}
                onClick={() => handleOptionClick(option)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-3 text-left text-sm md:text-base bg-white border-2 border-heart text-heart rounded-lg font-semibold hover:bg-soft-pink transition-all duration-200 z-40"
              >
                {option.text}
              </motion.button>
            ))}
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
