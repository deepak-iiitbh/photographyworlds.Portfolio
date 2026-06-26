import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, MapPin, Calendar } from 'lucide-react';
import { galleryStories } from '../galleryData';

export default function Portfolio() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'highlights' | 'full'>('full');

  // We have 6 galleries: 
  // Highlights can represent our top 3, while full represents all 6
  const displayedGalleries = activeTab === 'highlights' 
    ? galleryStories.slice(0, 3) 
    : galleryStories;

  return (
    <div className="bg-brand-beige min-h-screen pb-24 overflow-x-hidden">
      
      {/* 1. MAJESTIC PORTFOLIO HEADER (Matching Screenshot 10 exactly!) */}
      <section className="relative h-[65vh] w-full flex items-center justify-center bg-brand-charcoal overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=1600&q=80"
            alt="Versailles Hall of Mirrors styled Palace Venue"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/65 via-transparent to-brand-beige" />
        </div>

        <div className="relative text-center z-10 max-w-4xl px-6 pt-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3">
            Our Signature Work
          </span>
          <h1 className="font-serif text-6xl md:text-9xl font-light tracking-[0.1em] text-brand-ivory uppercase leading-none select-none">
            Portfolio
          </h1>
          <p className="text-brand-gold font-serif italic text-sm md:text-lg mt-6 tracking-wide select-none max-w-xl mx-auto leading-relaxed">
            &ldquo;Every Love Story Is Unique. We Make It Timeless.&rdquo;
          </p>

          {/* Toggle buttons styled exactly like Screenshot 10 */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              onClick={() => setActiveTab('highlights')}
              className={`px-8 py-2.5 text-[10px] uppercase tracking-[0.25em] font-medium border transition-all duration-500 rounded-none cursor-pointer ${
                activeTab === 'highlights'
                  ? 'bg-brand-ivory text-brand-charcoal border-brand-ivory shadow-md'
                  : 'bg-transparent text-brand-ivory/80 border-brand-ivory/30 hover:border-brand-ivory'
              }`}
            >
              Highlights
            </button>
            <button
              onClick={() => setActiveTab('full')}
              className={`px-8 py-2.5 text-[10px] uppercase tracking-[0.25em] font-medium border transition-all duration-500 rounded-none cursor-pointer ${
                activeTab === 'full'
                  ? 'bg-brand-ivory text-brand-charcoal border-brand-ivory shadow-md'
                  : 'bg-transparent text-brand-ivory/80 border-brand-ivory/30 hover:border-brand-ivory'
              }`}
            >
              Full Galleries
            </button>
          </div>
        </div>
      </section>

      {/* 2. GALLERY COVERS SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        
        {/* Intro description */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <p className="text-xs tracking-widest text-brand-charcoal/60 uppercase font-light leading-relaxed">
            Every celebration we document is a uniquely designed journey. Explore the individual multi-day stories below to experience our editorial coverage in full.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold/40 mx-auto" />
        </div>

        {/* Beautiful Grid of Gallery Cover Cards (staggered layouts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {displayedGalleries.map((gallery, index) => {
            return (
              <motion.div
                key={gallery.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                onClick={() => navigate(`/gallery/${gallery.slug}`)}
                className="group cursor-pointer bg-brand-ivory border border-brand-charcoal/5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-500"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[3/4] overflow-hidden bg-brand-charcoal/10">
                  <img
                    src={gallery.coverImage}
                    alt={gallery.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-105"
                  />
                  {/* Subtle gradient overlay to read text perfectly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-transparent to-brand-charcoal/20 opacity-90 group-hover:from-brand-charcoal/80 transition-colors duration-500" />
                  
                  {/* Large Overlapping Serif Couple name inside the card (exactly like the reference style!) */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-brand-ivory">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-brand-gold font-medium mb-1 flex items-center gap-1">
                      <MapPin size={10} />
                      {gallery.location}
                    </span>
                    <h3 className="font-serif text-3xl font-light tracking-wide uppercase leading-tight select-none">
                      {gallery.title}
                    </h3>
                    <div className="h-[1px] w-0 bg-brand-beige group-hover:w-20 transition-all duration-500 mt-3" />
                  </div>
                </div>

                {/* Optional lower metadata bar for premium depth */}
                <div className="p-5 flex items-center justify-between text-xs text-brand-charcoal/60 bg-brand-ivory border-t border-brand-charcoal/5">
                  <span className="flex items-center gap-1 tracking-wider uppercase font-light text-[10px]">
                    <Calendar size={11} className="text-brand-gold" />
                    {gallery.date}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-brand-gold flex items-center gap-1 font-medium">
                    View Gallery 
                    <ArrowRight size={10} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* 3. ADDITIONAL LEGACY SLOGAN */}
      <section className="max-w-4xl mx-auto px-6 text-center mt-28 border-t border-brand-charcoal/10 pt-16">
        <span className="text-[9px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-2">
          Legacy Preservation
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-light italic text-brand-charcoal mb-4">
          &ldquo;Over a Decade of Experience&rdquo;
        </h2>
        <p className="text-[10px] tracking-[0.25em] uppercase text-brand-charcoal/50 leading-relaxed max-w-md mx-auto">
          Honored to capture luxury global celebrations with timeless values and cinematic perspective.
        </p>
      </section>

    </div>
  );
}
