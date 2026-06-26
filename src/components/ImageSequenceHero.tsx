import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

interface ImageSequenceHeroProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

// Dynamically load all frame images in src/Use_both_uploaded_images_as_ex_frames
const imageModules = import.meta.glob('../Use_both_uploaded_images_as_ex_frames/*.jpg', { eager: true });

// Sort files numerically to keep the sequence playing in order
const sortedImagePaths = Object.keys(imageModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((key) => {
    const mod = imageModules[key];
    return typeof mod === 'object' && mod !== null && 'default' in mod
      ? (mod as { default: string }).default
      : (mod as string);
  });

export default function ImageSequenceHero({ containerRef }: ImageSequenceHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const lastScrollTimeRef = useRef(Date.now());

  // Set up scroll progress tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Apply spring physics to smooth scroll inputs
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 35,
    stiffness: 150,
    restDelta: 0.0005,
  });

  // Preload all images on mount
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    if (sortedImagePaths.length === 0) {
      setIsLoaded(true);
      return;
    }

    sortedImagePaths.forEach((path, index) => {
      const img = new Image();
      img.src = path;
      img.onload = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        if (count === sortedImagePaths.length) {
          imagesRef.current = loadedImages;
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load image frame at: ${path}`);
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        if (count === sortedImagePaths.length) {
          imagesRef.current = loadedImages;
          setIsLoaded(true);
        }
      };
      loadedImages[index] = img;
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Set up rendering loop on the canvas
  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalFrames = sortedImagePaths.length;
    let autoplayFrame = 0;
    let lastTime = performance.now();
    let animationFrameId: number;

    const drawFrame = (frameIndex: number) => {
      const index = Math.max(0, Math.min(totalFrames - 1, Math.floor(frameIndex)));
      const img = imagesRef.current[index];
      
      if (img && img.complete) {
        // Compute object-fit: cover math
        const wr = canvas.width / img.width;
        const hr = canvas.height / img.height;
        const r = Math.max(wr, hr);
        const w = img.width * r;
        const h = img.height * r;
        const x = (canvas.width - w) / 2;
        // Shift image slightly downward (align more towards the top to keep heads from touching the header)
        const y = (canvas.height - h) * 0.15;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, w, h);
      }
    };

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      const scrollVal = scrollYProgress.get();
      if (scrollVal <= 0.002) {
        drawFrame(autoplayFrame);
      } else {
        const currentScrollProgress = smoothProgress.get();
        drawFrame(currentScrollProgress * (totalFrames - 1));
      }
    };

    const tick = (now: number) => {
      const scrollVal = scrollYProgress.get();
      const nowTime = Date.now();

      const hasScrolled = scrollVal > 0.002;
      let activeAutoplay = !hasScrolled;

      if (hasScrolled) {
        lastScrollTimeRef.current = nowTime;
      } else {
        // If at the top and idle for more than 1.5 seconds, restart autoplay
        const idleTime = nowTime - lastScrollTimeRef.current;
        if (idleTime < 1500) {
          activeAutoplay = false;
        }
      }

      if (activeAutoplay) {
        // Autoplay at ~24 frames per second
        const elapsed = now - lastTime;
        const framesToAdvance = (elapsed / 1000) * 24;
        autoplayFrame = (autoplayFrame + framesToAdvance) % totalFrames;
        drawFrame(autoplayFrame);
      } else {
        // Scrub frames via scroll progress
        const currentScrollProgress = smoothProgress.get();
        const targetFrame = currentScrollProgress * (totalFrames - 1);
        drawFrame(targetFrame);
        autoplayFrame = targetFrame; // sync starting point
      }

      lastTime = now;
      animationFrameId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, smoothProgress, scrollYProgress]);

  return (
    <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-charcoal z-50 transition-opacity duration-1000">
          <div className="text-center space-y-6 max-w-xs">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-brand-gold uppercase tracking-[0.35em] text-xs font-medium"
            >
              PhotographyWorlds Studio
            </motion.div>
            <div className="h-[2px] w-48 bg-brand-beige/20 overflow-hidden relative">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-brand-gold"
                style={{ width: `${(loadedCount / Math.max(1, sortedImagePaths.length)) * 100}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>
            <div className="text-brand-beige/60 text-[9px] uppercase tracking-[0.2em] font-mono">
              Preloading cinematic sequence — {Math.round((loadedCount / Math.max(1, sortedImagePaths.length)) * 100)}%
            </div>
          </div>
        </div>
      )}

      {/* Interactive canvas backdrop */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block bg-brand-charcoal opacity-70"
        style={{ imageRendering: 'auto' }}
      />
    </div>
  );
}
