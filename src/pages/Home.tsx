import { useRef } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Instagram, Sparkles } from 'lucide-react';
import { galleryStories, blogPosts, photographerProfile } from '../galleryData';
import OptimizedImage from '../components/OptimizedImage';

export default function Home() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);

  // Choose some representative instagram images
  const instagramFeed = [
    { id: 'ig-1', src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-2', src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-3', src: 'https://images.unsplash.com/photo-1615217192315-cfc12db17042?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-4', src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-5', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-6', src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-7', src: 'https://images.unsplash.com/photo-1550005809-91ad75fb3164?auto=format&fit=crop&w=400&q=80' },
    { id: 'ig-8', src: 'https://images.unsplash.com/photo-1544078751-58fed2b84d57?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="overflow-x-hidden">
      
      {/* 1. MINIMALIST MONOCHROME HERO SECTION */}
      <section id="hero" ref={heroRef} className="relative h-screen w-full overflow-hidden bg-brand-charcoal">
        {/* Full-Screen Grayscale Cover Image */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none z-[1]">
          <OptimizedImage
            src="frontpage/IMG_0834.JPG.jpeg"
            alt="PhotographyWorlds Hero - Front Cover"
            priority={true}
            sizes="100vw"
            className="w-full h-full object-cover filter grayscale contrast-[1.12] brightness-[0.6]"
            wrapperClassName="w-full h-full"
            objectPosition="center 30%"
          />
        </div>

        {/* Soft Dark Overlay Vignette */}
        <div className="absolute inset-0 bg-brand-charcoal/20 z-[2]" />

        {/* Oaks Inspired Centered Typography Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center px-6 md:px-12 max-w-7xl mx-auto z-10 text-center">
          <div className="max-w-4xl pt-16">
            {/* Timeless Heading in Oaks Style */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2 }}
              className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-brand-ivory tracking-[0.1em] leading-[1.25] uppercase"
            >
              For the ones <br />
              who dare <br />
              <span className="block text-[10px] md:text-[11px] tracking-[0.3em] font-sans font-medium text-brand-gold my-5 md:my-7">
                Wedding Photography & Films — Worldwide
              </span>
              to love boldly
            </motion.h1>

            {/* Minimalist Centered Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.0 }}
              className="flex justify-center items-center gap-5 pt-8"
            >
              <Link
                to="/portfolio"
                className="border border-brand-ivory/80 hover:bg-brand-ivory hover:text-brand-charcoal text-brand-ivory px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-medium transition-all duration-500 backdrop-blur-sm"
              >
                View Portfolio
              </Link>
              <Link
                to="/contact"
                className="border border-brand-ivory/80 hover:bg-brand-ivory hover:text-brand-charcoal text-brand-ivory px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-medium transition-all duration-500 backdrop-blur-sm"
              >
                Inquire
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Down Arrow Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-brand-beige/50 animate-bounce hidden md:block">
          <span className="text-[9px] uppercase tracking-[0.3em] block mb-2">Scroll to Explore</span>
          <div className="w-[1px] h-10 bg-brand-beige/30 mx-auto" />
        </div>
      </section>

      {/* 2. EDITORIAL BANNER: PRESTIGE & EXCELLENCE */}
      <section className="bg-brand-ivory py-24 border-b border-brand-charcoal/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="space-y-4"
          >
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
              The Accolades
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light italic text-brand-charcoal leading-snug">
              &ldquo;Proudly Named One of American's Finest Indian Wedding Photographers&rdquo;
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold mx-auto my-6" />
            <p className="font-serif uppercase text-xs tracking-[0.3em] text-brand-charcoal/60 font-medium">
              The Wed Guide
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. ASYMMETRICAL EDITORIAL PORTFOLIO GRID (Screenshot Style) */}
      <section className="bg-brand-beige py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div className="max-w-xl">
              <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium">
                The Stories That Got Us
              </span>
              <h2 className="font-serif text-5xl md:text-7xl font-light text-brand-charcoal tracking-wide mt-2 uppercase">
                Galleries
              </h2>
            </div>
            <p className="text-xs md:text-sm text-brand-charcoal/70 tracking-wider max-w-md mt-6 md:mt-0 font-light leading-relaxed">
              We have adored working with couples from all over the world. Whether celebrating overlooking the Brooklyn Bridge or chasing sunsets on the Amalfi Coast, each story is preserved with editorial passion.
            </p>
          </div>

          {/* Galleries Asymmetric Mosaic Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
            
            {/* Row 1, Col Left (Tropical Desire - large, prominent, vertical) */}
            <div className="md:col-span-7 space-y-4">
              <span className="text-[9px] tracking-[0.3em] uppercase text-brand-charcoal/40 font-mono block">
                [ Featured Story 01 ]
              </span>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                onClick={() => navigate(`/gallery/${galleryStories[0].slug}`)}
                className="relative h-[650px] overflow-hidden border border-brand-charcoal/5 bg-brand-charcoal/10 cursor-pointer group shadow-lg"
              >
                <OptimizedImage
                  src={galleryStories[0].coverImage}
                  alt={`${galleryStories[0].title} Cover`}
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="transition-transform duration-[2s] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Visual Cover Text Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/10 to-transparent flex flex-col justify-end p-8 md:p-12 z-[2]">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-2 font-medium">
                    {galleryStories[0].location}
                  </span>
                  <h3 className="font-serif text-3xl md:text-5xl font-light tracking-wide text-brand-ivory uppercase">
                    {galleryStories[0].title}
                  </h3>
                  <div className="h-[1px] w-0 bg-brand-beige group-hover:w-24 transition-all duration-700 ease-out mt-4" />
                </div>
              </motion.div>
            </div>

            {/* Row 1, Col Right (Poonam & Gagan - offset upwards slightly, with quotes) */}
            <div className="md:col-span-5 space-y-12 md:pt-24">
              <div className="space-y-4">
                <span className="text-[9px] tracking-[0.3em] uppercase text-brand-charcoal/40 font-mono block">
                  [ Featured Story 02 ]
                </span>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  onClick={() => navigate(`/gallery/${galleryStories[1].slug}`)}
                  className="relative h-[480px] overflow-hidden border border-brand-charcoal/5 bg-brand-charcoal/10 cursor-pointer group shadow-lg"
                >
                  <OptimizedImage
                    src={galleryStories[1].coverImage}
                    alt={`${galleryStories[1].title} Cover`}
                    priority={true}
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="transition-transform duration-[2s] ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Visual Cover Text Layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/10 to-transparent flex flex-col justify-end p-8 z-[2]">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-2 font-medium">
                      {galleryStories[1].location}
                    </span>
                    <h3 className="font-serif text-3xl font-light tracking-wide text-brand-ivory uppercase">
                      {galleryStories[1].title}
                    </h3>
                    <div className="h-[1px] w-0 bg-brand-beige group-hover:w-24 transition-all duration-700 ease-out mt-4" />
                  </div>
                </motion.div>
              </div>

              {/* Injected Quote Card */}
              <div className="bg-brand-ivory p-8 border border-brand-charcoal/5 space-y-4">
                <span className="text-[9px] tracking-[0.3em] uppercase text-brand-gold font-medium">
                  A Decennial Legacy
                </span>
                <h4 className="font-serif text-2xl font-light italic text-brand-charcoal">
                  &ldquo;Over a decade of detailing the quiet pauses and grand gestures of multi-day celebrations worldwide.&rdquo;
                </h4>
              </div>
            </div>

            {/* Row 2, Col Left (Manas & Shreya - smaller, aligned right) */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-[9px] tracking-[0.3em] uppercase text-brand-charcoal/40 font-mono block">
                [ Featured Story 03 ]
              </span>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                onClick={() => navigate(`/gallery/${galleryStories[4].slug}`)}
                className="relative h-[480px] overflow-hidden border border-brand-charcoal/5 bg-brand-charcoal/10 cursor-pointer group shadow-lg"
              >
                <OptimizedImage
                  src={galleryStories[4].coverImage}
                  alt={`${galleryStories[4].title} Cover`}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="transition-transform duration-[2s] ease-out group-hover:scale-105"
                />
                {/* Visual Cover Text Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/10 to-transparent flex flex-col justify-end p-8 z-[2]">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-2 font-medium">
                    {galleryStories[4].location}
                  </span>
                  <h3 className="font-serif text-3xl font-light tracking-wide text-brand-ivory uppercase">
                    {galleryStories[4].title}
                  </h3>
                  <div className="h-[1px] w-0 bg-brand-beige group-hover:w-24 transition-all duration-700 ease-out mt-4" />
                </div>
              </motion.div>
            </div>

            {/* Row 2, Col Right (Pav & Kush - tall vertical) */}
            <div className="md:col-span-7 space-y-4">
              <span className="text-[9px] tracking-[0.3em] uppercase text-brand-charcoal/40 font-mono block">
                [ Featured Story 04 ]
              </span>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                onClick={() => navigate(`/gallery/${galleryStories[2].slug}`)}
                className="relative h-[650px] overflow-hidden border border-brand-charcoal/5 bg-brand-charcoal/10 cursor-pointer group shadow-lg"
              >
                <OptimizedImage
                  src={galleryStories[2].coverImage}
                  alt={`${galleryStories[2].title} Cover`}
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="transition-transform duration-[2s] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Visual Cover Text Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/10 to-transparent flex flex-col justify-end p-8 md:p-12 z-[2]">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-2 font-medium">
                    {galleryStories[2].location}
                  </span>
                  <h3 className="font-serif text-3xl md:text-5xl font-light tracking-wide text-brand-ivory uppercase">
                    {galleryStories[2].title}
                  </h3>
                  <div className="h-[1px] w-0 bg-brand-beige group-hover:w-24 transition-all duration-700 ease-out mt-4" />
                </div>
              </motion.div>
            </div>

          </div>

          {/* CTA Link to Portfolio */}
          <div className="text-center mt-20">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-medium text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
            >
              Explore All Galleries
              <ArrowRight size={13} className="transform group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. PHOTOGRAPHER INTRO PANEL (UX Block) */}
      <section className="bg-brand-ivory py-24 px-6 md:px-12 border-y border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Portrait Image (Staggered Border) */}
          <div className="md:col-span-5 relative flex justify-center">
            <div className="relative w-80 h-[480px] overflow-hidden shadow-xl border border-brand-charcoal/10">
              <OptimizedImage
                src={photographerProfile.portraitUrl}
                alt={photographerProfile.name}
                objectFit="contain"
                className="p-8 bg-brand-ivory"
                sizes="320px"
              />
              <div className="absolute inset-0 border-[8px] border-brand-beige/20 pointer-events-none z-[2]" />
            </div>
            {/* Decal absolute quote */}
            <div className="absolute -bottom-6 -right-6 md:right-0 bg-brand-gold text-brand-charcoal px-6 py-4 max-w-[220px] text-center shadow-lg z-[3]">
              <span className="font-serif text-sm md:text-base font-light block leading-none">PhotographyWorlds</span>
              <span className="text-[8px] tracking-[0.3em] uppercase text-brand-charcoal/70 block mt-1">Est. 2019</span>
            </div>
          </div>

          {/* Writer Description Info */}
          <div className="md:col-span-7 space-y-6 md:pl-10">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
              Meet the Storyteller
            </span>
            <h3 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide">
              {photographerProfile.name}
            </h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-brand-charcoal/60">
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-brand-gold" />
                {photographerProfile.role}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-brand-gold" />
                Global Destination Work
              </span>
            </div>
            
            <p className="text-sm text-brand-charcoal/80 leading-relaxed font-light">
              {photographerProfile.bio}
            </p>
            <p className="text-sm text-brand-charcoal/60 leading-relaxed font-light">
              {photographerProfile.extendedBio}
            </p>

            <div className="bg-brand-beige/50 p-6 border border-brand-charcoal/5 space-y-2">
              <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-brand-gold block">
                Availability Status
              </span>
              <p className="text-xs text-brand-charcoal/70 font-light italic leading-relaxed">
                {photographerProfile.availability}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-6 items-center">
              <Link
                to="/about"
                className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium transition-colors duration-300 rounded-none shadow-md"
              >
                Learn More About Us
              </Link>
              <Link
                to="/contact"
                className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal hover:text-brand-gold transition-colors duration-300 flex items-center gap-2 group"
              >
                Inquire Pricing
                <ArrowRight size={12} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. EDITORIAL BLOG STORIES TEASER */}
      <section className="bg-brand-beige py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
              Preparing for a Celebration of a Lifetime
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide mt-2 uppercase">
              Stories
            </h2>
            <div className="w-10 h-[1px] bg-brand-gold mx-auto mt-4" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {blogPosts.slice(0, 3).map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ y: -6 }}
                className="bg-brand-ivory border border-brand-charcoal/5 flex flex-col h-full shadow-sm"
              >
                {/* Post image */}
                <div className="h-64 overflow-hidden relative group">
                  <OptimizedImage
                    src={post.image}
                    alt={post.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-beige/95 px-3 py-1 text-[8px] uppercase tracking-[0.25em] text-brand-charcoal z-[2]">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] tracking-widest text-brand-charcoal/50 uppercase font-mono mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl font-light text-brand-charcoal leading-snug mb-4 hover:text-brand-gold transition-colors cursor-pointer">
                      <Link to="/stories">{post.title}</Link>
                    </h3>
                    <p className="text-xs text-brand-charcoal/60 leading-relaxed font-light mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    to="/stories"
                    className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-charcoal hover:text-brand-gold transition-colors duration-300 flex items-center gap-1.5 self-start group"
                  >
                    Read Story
                    <ArrowRight size={10} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/stories"
              className="border border-brand-charcoal/20 hover:border-brand-charcoal text-brand-charcoal px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-medium transition-all duration-300"
            >
              Browse All Stories
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM ROW (As requested in prompt and matching screenshot 4!) */}
      <section className="bg-brand-ivory py-20 border-t border-brand-charcoal/5">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-widest uppercase">
            Instagram
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold/50 mx-auto mt-4" />
        </div>

        {/* Endless Row Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 px-1.5">
          {instagramFeed.map((ig) => (
            <div key={ig.id} className="relative aspect-square overflow-hidden group cursor-pointer border border-brand-charcoal/5 bg-brand-charcoal/10">
              <OptimizedImage
                src={ig.src}
                alt="Instagram wedding portrait"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12.5vw"
                aspectRatio="1/1"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlap Darken */}
              <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-[2]">
                <Instagram size={18} className="text-brand-ivory" />
              </div>
            </div>
          ))}
        </div>

        {/* Buttons matching screenshot exactly */}
        <div className="flex justify-center gap-4 mt-8">
          <a
            href="https://instagram.com"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="bg-[#2D2D2D] hover:bg-[#1D1D1D] text-brand-ivory px-6 py-2.5 text-[10px] uppercase tracking-[0.25em] transition-colors duration-300 font-medium"
          >
            Load More...
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="bg-[#3EA2DF] hover:bg-[#3490C8] text-brand-ivory px-6 py-2.5 text-[10px] uppercase tracking-[0.25em] transition-colors duration-300 font-medium flex items-center gap-2"
          >
            <Instagram size={12} />
            Follow on Instagram
          </a>
        </div>
      </section>

      {/* 7. LUXURY QUICK CONTACT INQUIRY */}
      <section className="bg-brand-beige py-24 px-6 md:px-12 border-t border-brand-charcoal/5">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
            Begin the Journey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide uppercase">
            Let's Capture Your Legacy
          </h2>
          <p className="text-xs md:text-sm text-brand-charcoal/60 tracking-wider max-w-md mx-auto leading-relaxed font-light pb-4">
            We operate on a limited reservation system to ensure bespoke creative detail for every wedding project. Contact our studio to verify calendar availability.
          </p>

          <Link
            to="/contact"
            className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory px-10 py-5 text-xs uppercase tracking-[0.3em] font-medium transition-colors duration-500 inline-block shadow-md"
          >
            Bespoke Inquiry Form
          </Link>
        </div>
      </section>

    </div>
  );
}
