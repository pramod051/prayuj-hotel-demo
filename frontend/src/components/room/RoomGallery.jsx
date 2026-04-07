'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOM_IMAGES } from '@/utils/constants';

export default function RoomGallery({ images = [], roomType = 'Standard' }) {
  const [lightbox, setLightbox] = useState(null);
  const allImages = images.length > 0 ? images : [ROOM_IMAGES[roomType] || ROOM_IMAGES.Standard];

  const prev = () => setLightbox((i) => (i - 1 + allImages.length) % allImages.length);
  const next = () => setLightbox((i) => (i + 1) % allImages.length);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {allImages.map((src, i) => (
          <div key={i} onClick={() => setLightbox(i)}
            className={`relative cursor-pointer overflow-hidden rounded-lg ${i === 0 ? 'col-span-2 row-span-2 h-72' : 'h-36'}`}>
            <Image src={src} alt={`Room image ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full max-w-4xl px-4">
              <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white hover:text-accent z-10"><X size={28} /></button>
              <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-accent z-10"><ChevronLeft size={36} /></button>
              <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-accent z-10"><ChevronRight size={36} /></button>
              <div className="relative h-[70vh]">
                <Image src={allImages[lightbox]} alt="Gallery" fill className="object-contain" />
              </div>
              <p className="text-center text-text-muted mt-2">{lightbox + 1} / {allImages.length}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
