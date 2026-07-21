import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, ArrowRight, X, Sparkles, HelpCircle, BookOpen } from 'lucide-react';
import { blogPosts } from '../galleryData';
import { BlogPost } from '../types';
import OptimizedImage from '../components/OptimizedImage';

export default function Stories() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Lock scroll when drawer is open
  useEffect(() => {
    if (activePost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePost]);

  return (
    <div className="bg-brand-beige min-h-screen pb-32 overflow-x-hidden">
      
      {/* 1. STORIES BANNER (Screenshot 6 Style!) */}
      <section className="relative h-screen w-full flex items-center justify-center bg-brand-charcoal overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="Manas & Shreya/IMG_6836.JPG.jpeg"
            alt="PhotographyWorlds Stories Editorial Cover"
            priority={true}
            sizes="100vw"
            aspectRatio="none"
            objectPosition="center 45%"
            className="opacity-75 scale-105 transition-transform duration-[10s] ease-out"
            wrapperClassName="w-full h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-charcoal/40 z-[2]" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/70 via-brand-charcoal/20 to-brand-beige z-[3]" />
        </div>

        <div className="relative text-center z-10 max-w-4xl px-6 pt-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
            Preparing for celebration of a lifetime
          </span>
          <h1 className="font-serif text-5xl md:text-8xl font-light tracking-[0.15em] text-brand-ivory uppercase leading-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
            Stories
          </h1>
        </div>

        {/* Minimalist scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[8px] tracking-[0.4em] uppercase text-brand-charcoal/60 font-light">Scroll</span>
          <div className="w-[1px] h-8 bg-brand-charcoal/40" />
        </div>
      </section>

      {/* 2. MAIN BLOG GRID */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-20">
        
        {/* Intro */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-charcoal/60 font-light leading-relaxed">
            A curation of planning guides, lighting philosophy, and artistic insights designed to help you prepare for a flawless photographic experience.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto" />
        </div>

        {/* Stories list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-brand-ivory border border-brand-charcoal/5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-500 group"
            >
              {/* Photo top */}
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-charcoal/5">
                <OptimizedImage
                  src={post.image}
                  alt={post.title}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="transition-transform duration-[1.8s] ease-out group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-beige text-brand-charcoal text-[8px] uppercase tracking-[0.25em] px-3.5 py-1 font-medium border border-brand-charcoal/5">
                  {post.category}
                </span>
              </div>

              {/* Text content */}
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[9px] tracking-widest text-brand-charcoal/50 uppercase font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} className="text-brand-gold" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-brand-gold" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3
                    onClick={() => setActivePost(post)}
                    className="font-serif text-2xl font-light text-brand-charcoal hover:text-brand-gold cursor-pointer transition-colors leading-tight"
                  >
                    {post.title}
                  </h3>

                  <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <button
                  onClick={() => setActivePost(post)}
                  className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-charcoal hover:text-brand-gold transition-colors duration-300 self-start flex items-center gap-1.5 group/btn cursor-pointer pt-4"
                >
                  Read Full Story
                  <ArrowRight size={11} className="transform group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      {/* 3. FULL READ DRAWER OVERLAY (Sleek, luxury design) */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            
            {/* Backdrop layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="absolute inset-0 bg-brand-charcoal"
            />

            {/* Slide-in reading panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-brand-beige h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10 p-6 md:p-12 border-l border-brand-charcoal/10"
            >
              <div>
                {/* Close Button top */}
                <div className="flex justify-between items-center mb-10 border-b border-brand-charcoal/5 pb-4">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-gold font-medium">
                    {activePost.category} Story
                  </span>
                  <button
                    onClick={() => setActivePost(null)}
                    className="text-brand-charcoal/60 hover:text-brand-charcoal p-1 focus:outline-none"
                    aria-label="Close Story"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Cover Photo */}
                <div className="h-64 md:h-80 overflow-hidden mb-8 border border-brand-charcoal/10 shadow-sm bg-brand-charcoal/10">
                  <OptimizedImage
                    src={activePost.image}
                    alt={activePost.title}
                    priority={true}
                    sizes="(max-width: 672px) 100vw, 672px"
                    className=""
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Title */}
                <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase leading-tight mb-4">
                  {activePost.title}
                </h2>

                {/* Metadata */}
                <div className="flex items-center gap-3 text-[10px] tracking-widest text-brand-charcoal/50 uppercase font-mono mb-8 border-b border-brand-charcoal/5 pb-4">
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>

                {/* Body Content */}
                <div className="prose prose-stone max-w-none text-brand-charcoal/80 text-sm leading-relaxed font-light space-y-6">
                  {activePost.content.split('\n\n').map((para, idx) => {
                    if (para.startsWith('**')) {
                      // format header highlights nicely
                      const raw = para.replace(/\*\*/g, '');
                      return (
                        <h4 key={idx} className="font-serif text-lg font-medium text-brand-charcoal pt-2">
                          {raw}
                        </h4>
                      );
                    }
                    return <p key={idx}>{para}</p>;
                  })}
                </div>
              </div>

              {/* Footer inside drawer */}
              <div className="mt-16 pt-8 border-t border-brand-charcoal/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} className="text-brand-gold" />
                  <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/50">
                    PhotographyWorlds Planning Guide Series
                  </span>
                </div>
                <button
                  onClick={() => setActivePost(null)}
                  className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-[10px] uppercase tracking-[0.25em] px-6 py-3 rounded-none text-center"
                >
                  Close Reader
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
