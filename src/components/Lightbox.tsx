import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageItem } from '../types';
import OptimizedImage from './OptimizedImage';

interface LightboxProps {
  images: ImageItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock background scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col justify-between bg-brand-charcoal/95 backdrop-blur-xl"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 md:px-12">
          {/* Index indicator */}
          <div className="text-[10px] tracking-[0.3em] font-mono uppercase text-brand-ivory/60">
            {currentIndex + 1} / {images.length}
          </div>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="text-brand-ivory hover:text-brand-gold transition-colors duration-300 p-2 focus:outline-none"
            aria-label="Close Lightbox"
          >
            <X size={20} />
          </button>
        </div>

        {/* Middle Stage: Image & Navigation */}
        <div className="relative flex-1 flex items-center justify-between px-4 md:px-12">
          {/* Left Arrow Button */}
          <button
            onClick={onPrev}
            className="text-brand-ivory/60 hover:text-brand-gold transition-colors duration-300 p-3 z-10 select-none focus:outline-none"
            aria-label="Previous Image"
          >
            <ChevronLeft size={36} strokeWidth={1.5} />
          </button>

          {/* Active Image container with smooth exit/entrance */}
          <div className="relative max-w-5xl max-h-[75vh] flex items-center justify-center overflow-hidden mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="max-w-full max-h-[75vh]"
              >
                <OptimizedImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 80vw"
                  objectFit="contain"
                  className="max-w-full max-h-[75vh] shadow-2xl pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={onNext}
            className="text-brand-ivory/60 hover:text-brand-gold transition-colors duration-300 p-3 z-10 select-none focus:outline-none"
            aria-label="Next Image"
          >
            <ChevronRight size={36} strokeWidth={1.5} />
          </button>
        </div>

        {/* Bottom Details Panel */}
        <div className="px-6 py-6 md:px-12 text-center text-brand-ivory max-w-2xl mx-auto w-full">
          {currentImage.caption && (
            <motion.p
              key={`caption-${currentImage.id}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-base md:text-lg font-light tracking-wide text-brand-beige italic"
            >
              {currentImage.caption}
            </motion.p>
          )}
          {currentImage.categories && (
            <div className="flex justify-center gap-1.5 mt-2.5">
              {currentImage.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-[9px] uppercase tracking-[0.2em] bg-brand-ivory/10 text-brand-ivory/70 px-2.5 py-0.5"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
