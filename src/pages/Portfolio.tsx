import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';
import { galleryStories } from '../galleryData';
import OptimizedImage from '../components/OptimizedImage';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function Portfolio() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'highlights' | 'full'>('full');
  const [dynamicGalleries, setDynamicGalleries] = useState<any[]>([]);

  useEffect(() => {
    const fetchDynamic = async () => {
      try {
        const q = query(collection(db, 'galleries'), where('published', '==', true));
        const snap = await getDocs(q);
        const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Client-side sort by createdAt timestamp (newest first)
        list.sort((a: any, b: any) => {
          const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.date || 0).getTime();
          const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.date || 0).getTime();
          return timeB - timeA;
        });
        setDynamicGalleries(list);
      } catch (err) {
        console.error('Error fetching dynamic galleries for portfolio view:', err);
      }
    };
    fetchDynamic();
  }, []);

  const allGalleries = [...dynamicGalleries, ...galleryStories];

  const displayedGalleries = activeTab === 'highlights' 
    ? allGalleries.slice(0, 3) 
    : allGalleries;

  return (
    <div className="bg-brand-beige min-h-screen pb-24 overflow-x-hidden">
      
      {/* 1. MAJESTIC PORTFOLIO HEADER (Matching Screenshot 10 exactly!) */}
      <section className="relative h-screen w-full flex items-center justify-center bg-brand-charcoal overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="frontpage/IMG_0772.JPG.jpeg"
            alt="PhotographyWorlds Signature Bridal Portrait"
            priority={true}
            sizes="100vw"
            aspectRatio="none"
            objectPosition="center 35%"
            className="opacity-75 scale-105 transition-transform duration-[10s] ease-out"
            wrapperClassName="w-full h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-charcoal/40 z-[2]" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/70 via-brand-charcoal/20 to-brand-beige z-[3]" />
        </div>

        <div className="relative text-center z-10 max-w-4xl px-6 pt-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
            Our Signature Work
          </span>
          <h1 className="font-serif text-6xl md:text-9xl font-light tracking-[0.1em] text-brand-ivory uppercase leading-none select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
            Portfolio
          </h1>
          <p className="text-brand-gold font-serif italic text-sm md:text-lg mt-6 tracking-wide select-none max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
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

        {/* Minimalist scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[8px] tracking-[0.4em] uppercase text-brand-charcoal/60 font-light">Scroll</span>
          <div className="w-[1px] h-8 bg-brand-charcoal/40" />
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
                  <OptimizedImage
                    src={gallery.coverImage}
                    alt={gallery.title}
                    priority={index < 3}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    aspectRatio="3/4"
                    className="transition-transform duration-[1.8s] ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle gradient overlay to read text perfectly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-transparent to-brand-charcoal/20 opacity-90 group-hover:from-brand-charcoal/80 transition-colors duration-500 z-[2]" />
                  
                  {/* Large Overlapping Serif Couple name inside the card (exactly like the reference style!) */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-brand-ivory z-[3]">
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
