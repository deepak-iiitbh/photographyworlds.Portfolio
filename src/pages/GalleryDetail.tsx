import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Filter, MapPin, Calendar } from 'lucide-react';
import { galleryStories } from '../galleryData';
import { PhotoCategory } from '../types';
import Lightbox from '../components/Lightbox';
import OptimizedImage from '../components/OptimizedImage';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

/** Number of images to show initially and load per batch on scroll */
const IMAGES_PER_BATCH = 12;

export default function GalleryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [gallery, setGallery] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeFilter, setActiveFilter] = useState<PhotoCategory | 'all'>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(IMAGES_PER_BATCH);

  useEffect(() => {
    const staticGallery = galleryStories.find((g) => g.slug === slug);
    if (staticGallery) {
      setGallery(staticGallery);
      setLoading(false);
      return;
    }

    const fetchDynamic = async () => {
      try {
        const q = query(collection(db, 'galleries'), where('slug', '==', slug));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const docData = snap.docs[0].data();
          setGallery({ id: snap.docs[0].id, ...docData });
        }
      } catch (err) {
        console.error('Error fetching dynamic gallery by slug:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDynamic();
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Filter images of this gallery (safely handle null/loading states)
  const filteredImages = useMemo(() => {
    const imagesList = gallery?.images || [];
    return imagesList.filter((img: any) => {
      if (activeFilter === 'all') return true;
      return img.categories?.includes(activeFilter);
    });
  }, [gallery?.images, activeFilter]);

  // Reset visible count when filter changes
  useEffect(() => {
    setVisibleCount(IMAGES_PER_BATCH);
  }, [activeFilter]);

  // Only show images up to visibleCount (virtualized rendering)
  const visibleImages = useMemo(() => {
    return filteredImages.slice(0, visibleCount);
  }, [filteredImages, visibleCount]);

  const hasMore = visibleCount < filteredImages.length;

  // Load more images on scroll (IntersectionObserver-based)
  const loadMoreRef = useCallback((node: HTMLDivElement | null) => {
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount(prev => Math.min(prev + IMAGES_PER_BATCH, filteredImages.length));
        }
      },
      { rootMargin: '500px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, filteredImages.length]);

  // Filter Options
  const filters: { label: string; value: PhotoCategory | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: 'Bride', value: 'bride' },
    { label: 'Groom', value: 'groom' },
    { label: 'Couple', value: 'couple' },
    { label: 'Decor', value: 'decor' },
    { label: 'Ceremony', value: 'ceremony' },
    { label: 'Portraits', value: 'portraits' },
    { label: 'Candid', value: 'candid' },
    { label: 'Family', value: 'family' },
    { label: 'Details', value: 'details' },
  ];

  // Dynamic document title update for SEO
  useEffect(() => {
    if (gallery?.title) {
      document.title = `${gallery.title} | Luxury Wedding Gallery - PhotographyWorlds`;
    }
  }, [gallery]);

  if (loading) {
    return (
      <div className="bg-brand-beige min-h-screen flex flex-col items-center justify-center pt-24 px-6 text-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-[1px] bg-brand-gold mx-auto animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.4em] text-brand-charcoal/40 font-mono block">
            Loading Gallery Story
          </span>
        </div>
      </div>
    );
  }

  if (!gallery) {
    return (
      <div className="bg-brand-beige min-h-screen flex flex-col items-center justify-center pt-24 px-6 text-center">
        <h2 className="font-serif text-3xl md:text-5xl text-brand-charcoal uppercase mb-4">
          Gallery Not Found
        </h2>
        <p className="text-sm text-brand-charcoal/60 uppercase tracking-widest mb-8">
          The requested portfolio story does not exist.
        </p>
        <Link
          to="/portfolio"
          className="bg-brand-charcoal text-brand-ivory px-8 py-3 text-xs uppercase tracking-[0.25em]"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const handleImageClick = (id: string) => {
    const index = filteredImages.findIndex((img) => img.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
      setLightboxOpen(true);
    }
  };

  const handlePrevImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-brand-beige min-h-screen pt-24 pb-32 overflow-x-hidden">
      
      {/* Back Button Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
        <Link
          to="/portfolio"
          className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-brand-charcoal/60 hover:text-brand-gold transition-colors duration-300"
        >
          <ArrowLeft size={13} className="transform group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>
      </div>

      {/* Centered Gallery Hero / Intro Section */}
      <section id="gallery-intro" className="max-w-4xl mx-auto px-6 md:px-12 mb-20 text-center space-y-8">
        <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
          Couple Story &bull; Photos by {gallery.photographerName}
        </span>

        <h1 className="font-serif text-5xl md:text-7xl font-light tracking-wide text-brand-charcoal uppercase leading-tight select-none">
          {gallery.title}
        </h1>

        <div className="w-16 h-[1.5px] bg-brand-charcoal/30 mx-auto" />

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-brand-charcoal/70 tracking-widest uppercase font-mono">
          <p className="flex items-center gap-2">
            <Calendar size={13} className="text-brand-gold" />
            {gallery.date}
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={13} className="text-brand-gold" />
            {gallery.location}
          </p>
        </div>

        <p className="text-sm md:text-base text-brand-charcoal/80 leading-relaxed font-light max-w-2xl mx-auto">
          {gallery.description}
        </p>

        {/* Central Vertical Main Feature Photo centered */}
        <div className="flex justify-center pt-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative w-full max-w-md overflow-hidden bg-brand-charcoal/10 border border-brand-charcoal/10 shadow-xl"
          >
            <OptimizedImage
              src={gallery.heroImage}
              alt={`${gallery.title} Main Feature Photo`}
              priority={true}
              sizes="(max-width: 768px) 100vw, 448px"
              aspectRatio="3/4.5"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-charcoal/5 pointer-events-none z-[2]" />
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {(gallery.categories || [gallery.category || 'Wedding']).map((cat: string) => (
            <span
              key={cat}
              className="bg-brand-ivory text-brand-charcoal/70 border border-brand-charcoal/10 px-3.5 py-1 text-[9px] uppercase tracking-[0.2em] font-medium"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Centered Gallery Content (Pinterest Masonry Grid) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-20">
        <div className="space-y-10">
          
          {/* B) FILTER BAR / CATEGORY FILTERS */}
          <div className="border-b border-brand-charcoal/10 pb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-brand-charcoal/40 uppercase tracking-widest text-[9px] font-mono">
                  <Filter size={11} className="text-brand-gold" />
                  Filter by Category
                </div>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {filters.map((f) => {
                    const isActive = activeFilter === f.value;
                    return (
                      <button
                        key={f.value}
                        onClick={() => setActiveFilter(f.value)}
                        className={`px-4 py-2 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 border rounded-none cursor-pointer ${
                          isActive
                            ? 'bg-brand-charcoal text-brand-ivory border-brand-charcoal shadow-sm'
                            : 'bg-transparent text-brand-charcoal/60 border-brand-charcoal/10 hover:border-brand-charcoal/40'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Dynamic photo count */}
              <div className="text-[10px] text-brand-charcoal/50 tracking-wider uppercase font-mono pb-2 md:pb-0">
                Showing {Math.min(visibleCount, filteredImages.length)} of {filteredImages.length} photos
              </div>
            </div>
          </div>

          {/* C) PINTEREST / MASONRY GALLERY GRID */}
          {filteredImages.length === 0 ? (
            <div className="bg-brand-ivory/50 border border-brand-charcoal/5 py-20 px-6 text-center">
              <p className="text-sm text-brand-charcoal/50 uppercase tracking-widest">
                No photos available in this category for {gallery.title}.
              </p>
            </div>
          ) : (
            <>
              <div className="masonry-grid">
                <AnimatePresence mode="popLayout">
                  {visibleImages.map((img, index) => (
                    <motion.div
                      key={img.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      onClick={() => handleImageClick(img.id)}
                      className="masonry-item relative overflow-hidden bg-brand-charcoal/5 border border-brand-charcoal/5 group cursor-pointer shadow-sm hover:shadow-md"
                    >
                      {/* Optimized image with lazy loading */}
                      <OptimizedImage
                        src={img.src}
                        alt={img.alt}
                        priority={index < 4}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
                        className="transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                        objectFit="cover"
                        referrerPolicy="no-referrer"
                      />

                      {/* Dark overlay with hover details */}
                      <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-[2]">
                        {img.caption && (
                          <p className="font-serif text-brand-beige italic text-sm font-light mb-1.5 leading-snug">
                            {img.caption}
                          </p>
                        )}
                        <div className="flex gap-1">
                          {img.categories.map((c) => (
                            <span
                              key={c}
                              className="text-[8px] uppercase tracking-[0.15em] bg-brand-ivory/25 text-brand-ivory px-2 py-0.5 font-light"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Load more sentinel — triggers IntersectionObserver */}
              {hasMore && (
                <div ref={loadMoreRef} className="flex justify-center py-12">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-brand-charcoal/40 font-mono">
                    Loading more photos...
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </section>

      {/* D) LIGHTBOX / IMAGE VIEWER */}
      <Lightbox
        images={filteredImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />

    </div>
  );
}
