'use client';

import { motion } from 'framer-motion';
import React, { useState, useRef, useEffect } from 'react';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch((error) => {
              console.log('[v0] Audio playback error:', error);
            });
        }
      }
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  return (
    <>
      {/* Audio element - AP Dhillon "By My Side" */}
      <audio ref={audioRef} crossOrigin="anonymous" preload="metadata">
        <source
          src="https://p.scdn.co/mp3-preview/89e54dde2d64447797f9b26aab6e9e5af8b4e52b?cid=774b29d4f13844c99f2a7ac3eabde5c9"
          type="audio/mpeg"
        />
        <source
          src="https://open.spotify.com/track/6zCQxsvuA6IfX1hXQwKhXr"
          type="audio/mpeg"
        />
        Your browser does not support the audio element.
      </audio>

      {/* Floating Music Player - Moved Up */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-40 left-8 z-30"
      >
        <motion.div
          animate={{
            boxShadow: isPlaying
              ? [
                  '0 0 25px rgba(0, 0, 0, 0.8)',
                  '0 0 45px rgba(236, 72, 153, 1)',
                  '0 0 25px rgba(0, 0, 0, 0.8)',
                ]
              : ['0 0 15px rgba(0, 0, 0, 0.7)', '0 0 15px rgba(0, 0, 0, 0.7)'],
          }}
          transition={{
            duration: isPlaying ? 1.5 : 2,
            repeat: Infinity,
          }}
          className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 shadow-2xl border-2 border-heart backdrop-blur-lg"
        >
          <div className="flex flex-col items-center gap-4">
            {/* Song Title */}
            <div className="text-center">
              <p className="text-sm font-bold text-heart mb-1">By My Side</p>
              <p className="text-xs text-gray-400">A.P Dhillon</p>
            </div>

            {/* Play Button */}
            <motion.button
              onClick={togglePlay}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-heart to-rose text-white flex items-center justify-center text-2xl font-bold hover:shadow-lg transition-shadow"
            >
              {isPlaying ? '⏸' : '▶'}
            </motion.button>

            {/* Animated Sound Bars */}
            <div className="flex gap-1.5 items-end h-8 bg-gray-800 px-3 py-2 rounded-lg">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={
                    isPlaying
                      ? {
                          height: ['6px', '14px', '10px', '18px', '8px'],
                        }
                      : { height: '6px' }
                  }
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                  className="w-2 bg-gradient-to-t from-heart to-rose rounded-full"
                />
              ))}
            </div>

            {/* Status Text */}
            <p className="text-xs text-center text-gray-300 font-semibold">
              {isPlaying ? '♫ Playing...' : '♫ Tap to play'}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
