'use client';

import { motion } from 'framer-motion';
import React, { useState, useRef } from 'react';
import { MusicPlayer } from './MusicPlayer';

interface Photo {
  id: number;
  src: string;
  label: string;
  rotation: number;
}

const INITIAL_PHOTOS: Photo[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=400&h=400&fit=crop',
    label: 'Us',
    rotation: -3,
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1516019266335-30265b3d4e8f?w=400&h=400&fit=crop',
    label: 'Together',
    rotation: 2,
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop',
    label: 'Memories',
    rotation: -2,
  },
];

export function GallerySection() {
  const [photos, setPhotos] = useState<Photo[]>(INITIAL_PHOTOS);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newPhoto: Photo = {
          id: photos.length + 1,
          src: event.target?.result as string,
          label: 'Our Moment',
          rotation: (Math.random() - 0.5) * 6,
        };
        setPhotos((prev) => [...prev, newPhoto]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-background via-soft-pink/10 to-background p-6 md:p-12">
      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [100, -100],
              x: [Math.random() * 100, Math.random() * 100],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              delay: i * 0.5,
              repeat: Infinity,
            }}
            className="absolute text-2xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Music Player */}
      <MusicPlayer />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Title Section */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Our Favorite Memories ❤️
            </h2>
          </motion.div>
          <p className="text-lg text-foreground font-semibold mb-8">Every moment with you is precious</p>

          {/* Upload Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 bg-gradient-to-r from-heart to-rose text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Add Your Photo 📸
          </motion.button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAddPhoto}
            className="hidden"
          />
        </div>

        {/* Photo Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8, rotate: photo.rotation }}
              animate={{ opacity: 1, scale: 1, rotate: photo.rotation }}
              transition={{ delay: idx * 0.1, type: 'spring' }}
              whileHover={{
                scale: 1.08,
                rotateX: 5,
                rotateY: -5,
                boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)',
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <div className="relative bg-white/90 backdrop-blur p-4 shadow-xl rounded-lg border-2 border-heart/20">
                {/* Floating hearts around photo */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <div className="absolute -top-2 -right-2 text-lg">❤️</div>
                  <div className="absolute -bottom-2 -left-2 text-lg">❤️</div>
                </motion.div>

                <div className="overflow-hidden bg-gradient-to-br from-soft-pink to-white aspect-square mb-3 rounded-lg">
                  <motion.img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-center text-sm text-foreground font-semibold">{photo.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Drag & Drop Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <p className="text-foreground font-semibold text-base">💫 Drag photos to rearrange them</p>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <motion.a
            href="/countdown"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-heart to-rose text-white rounded-full font-semibold text-lg hover:shadow-lg transition-shadow"
          >
            Next: The Countdown ⏰
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
}

