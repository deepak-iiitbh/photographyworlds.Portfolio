import { motion } from 'motion/react';
import { Sparkles, MapPin, Award, Heart, ShieldCheck, ArrowRight, Instagram } from 'lucide-react';
import { photographerProfile } from '../galleryData';
import { Link } from 'react-router-dom';
import OptimizedImage from '../components/OptimizedImage';

/* ─── Team Data ─────────────────────────────────────────────────────────────
   To replace a placeholder image:
     1. Import the image at the top of this file.
     2. Set  photoSrc: yourImportedImage  for that member.
   Leave photoSrc as null to keep the elegant placeholder.
──────────────────────────────────────────────────────────────────────────── */
interface TeamMember {
  name: string;
  role: string;
  description: string;
  instagram: string;
  instagramUrl: string;
  photoSrc: string | null; // ← swap null with your imported image
}

const teamMembers: TeamMember[] = [
  {
    name: "Jaspreet Kaur",
    role: "Founder & Client Relationship Director",
    description:
      "Jaspreet leads client communication, wedding planning coordination, and ensures every couple enjoys a smooth and personalized experience — from the very first inquiry to the final delivery.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: "frontpage/jaspreet.PNG",
  },
  {
    name: "Sukhveer Singh",
    role: "Founder & Lead Photographer",
    description:
      "With over 7 years of experience and 250+ weddings captured, Sukhveer specializes in candid storytelling, creative portraits, and documenting the most genuine emotions of every celebration.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: null,
  },
  {
    name: "Abhishek Tyagi",
    role: "Lead Cinematographer & Creative Director",
    description:
      "Abhishek leads cinematic filmmaking, visual storytelling, and creative direction. His mastery of post-production ensures every wedding film is both emotionally resonant and timelessly beautiful.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: "frontpage/abhishek.PNG",
  },
  {
    name: "Puneet",
    role: "Senior Cinematographer",
    description:
      "Puneet focuses on cinematic wedding coverage and creative compositions, bringing unique perspectives and an eye for detail that transforms fleeting moments into unforgettable visual memories.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: "frontpage/puneet.PNG",
  },
  {
    name: "Akash",
    role: "Cinematographer & Senior Editor",
    description:
      "Akash plays a pivotal role in both wedding film production and post-production. His deep expertise in videography, color grading, and cinematic editing ensures every film is polished to absolute perfection.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: "frontpage/akash.PNG",
  },
  {
    name: "Vinay",
    role: "Photographer & Lighting Assistant",
    description:
      "Vinay supports the photography team by capturing key moments and managing professional lighting setups — helping create stunning portraits and perfectly lit, radiant wedding photographs.",
    instagram: "@photographyworldss",
    instagramUrl: "https://www.instagram.com/photographyworldss",
    photoSrc: null,
  },
];

export default function About() {
  const values = [
    {
      icon: <Sparkles className="text-brand-gold" size={24} />,
      title: "Editorial Vision",
      description: "We merge classical fine-art composition with dramatic, fashion-forward lighting. Our goal is to make every frame look like an art piece hanging in a museum."
    },
    {
      icon: <Heart className="text-brand-gold" size={24} />,
      title: "Candid Intent",
      description: "While we love grand architectural shots, our hearts lie in the quiet, unguided whispers, the wiping of a tear, and the sudden, uninhibited laughter."
    },
    {
      icon: <Award className="text-brand-gold" size={24} />,
      title: "Elite Craft",
      description: "With over ten years of international experience, we have mastered the complex light and fast pace of high-end multi-day celebrations."
    },
    {
      icon: <ShieldCheck className="text-brand-gold" size={24} />,
      title: "Seamless Experience",
      description: "Your comfort is our absolute priority. We blend into the background as quiet observers, stepping forward only to guide you into perfect lighting."
    }
  ];

  return (
    <div className="bg-brand-beige min-h-screen pb-24 overflow-x-hidden">
      
      {/* 1. TOP HEADER BANNER */}
      <section className="relative h-[45vh] w-full flex items-center justify-center bg-brand-charcoal overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1600&q=80"
            alt="Intricate bridal lace details"
            priority={true}
            sizes="100vw"
            className="opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/60 via-transparent to-brand-beige z-[2]" />
        </div>

        <div className="relative text-center z-10 max-w-4xl px-6 pt-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3">
            The Studio Story
          </span>
          <h1 className="font-serif text-5xl md:text-8xl font-light tracking-[0.1em] text-brand-ivory uppercase leading-none">
            About Us
          </h1>
        </div>
      </section>

      {/* 2. PHOTOGRAPHER BLOCK */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Portrait Image (Staggered borders) */}
          <div className="lg:col-span-5 relative flex justify-center lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-md aspect-[3/4.5] overflow-hidden shadow-2xl border border-brand-charcoal/15 bg-brand-charcoal/10"
            >
              <OptimizedImage
                src={photographerProfile.portraitUrl}
                alt={photographerProfile.name}
                objectFit="contain"
                className="p-10 bg-brand-ivory"
                sizes="448px"
              />
              <div className="absolute inset-0 border-[10px] border-brand-beige/10 pointer-events-none" />
            </motion.div>
          </div>

          {/* Detailed Editorial Profile */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
              About PhotographyWorlds
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide leading-tight uppercase">
              Preserving Your Timeless Love Stories
            </h2>
            
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium">
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-brand-gold" />
                Luxury Wedding Photography & Filmmaking
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-brand-gold" />
                Delhi, Agra, Jaipur, Udaipur & Worldwide
              </span>
            </div>

            <div className="w-16 h-[1.5px] bg-brand-gold" />

            <p className="text-base text-brand-charcoal font-serif italic leading-relaxed">
              &ldquo;At PhotographyWorlds, we don’t just capture weddings—we preserve emotions, relationships, and memories that become more valuable with time.&rdquo;
            </p>
            
            <div className="space-y-4 text-sm text-brand-charcoal/75 leading-relaxed font-light">
              <p>
                PhotographyWorlds is a luxury wedding photography and filmmaking company specializing in 
                capturing timeless love stories with elegance, creativity, and authenticity. 
                For over 7 years, we have had the privilege of documenting more than 250 weddings, 
                engagements, pre-wedding shoots, and destination celebrations. Our team is passionate about 
                transforming real emotions into stunning photographs and cinematic films that families cherish 
                for a lifetime. 
              </p>
              <p>
                From intimate ceremonies to grand destination weddings, we focus on every detail, every 
                emotion, and every unforgettable moment. Our approach combines artistic storytelling with a 
                modern cinematic style, ensuring that each celebration is captured in its most beautiful form. 
              </p>
              <p>
                Over the years, PhotographyWorlds has proudly served couples across Delhi, Agra, Rishikesh, 
                Jaipur, Udaipur, Mandawa, Kolkata, Mumbai, Goa, Pune, and many other cities across India. 
                We also provide worldwide wedding coverage for couples who wish to celebrate their special 
                moments anywhere in the world. 
              </p>
              <p>
                Our dedicated team of photographers, cinematographers, editors, and creative professionals 
                works together to deliver an exceptional experience from the first conversation to the final 
                delivery. 
              </p>
            </div>

            {/* Premium Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                "7+ Years of Professional Experience",
                "250+ Weddings & Celebrations Captured",
                "Destination & Worldwide Coverage",
                "Cinematic Wedding Films & Luxury Albums",
                "Trusted by Couples Across India"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-brand-ivory p-4 border border-brand-charcoal/5 shadow-sm">
                  <Sparkles size={14} className="text-brand-gold shrink-0" />
                  <span className="text-[10px] uppercase tracking-wider text-brand-charcoal font-medium font-sans">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Availability Block */}
            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 space-y-2 shadow-sm mt-6">
              <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-brand-gold font-medium block">
                Booking Status
              </span>
              <p className="text-xs text-brand-charcoal/80 font-light leading-relaxed">
                {photographerProfile.availability}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CORE PHILOSOPHY VALUES */}
      <section className="bg-brand-ivory py-24 px-6 md:px-12 mt-28 border-y border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
              The Pillars of our Studio
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-brand-charcoal tracking-wide mt-2 uppercase">
              Our Philosophy
            </h2>
            <div className="w-10 h-[1.5px] bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center border border-brand-charcoal/5">
                  {v.icon}
                </div>
                <h3 className="font-serif text-xl font-medium tracking-wide text-brand-charcoal">
                  {v.title}
                </h3>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed font-light">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. MEET THE TEAM — ZIG-ZAG TIMELINE */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-28">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-24"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3">
            The People
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-brand-charcoal tracking-wide uppercase leading-none">
            Meet The Team
          </h2>
          <div className="w-10 h-[1.5px] bg-brand-gold mx-auto mt-5 mb-5" />
          <p className="text-xs text-brand-charcoal/60 tracking-widest font-light leading-relaxed">
            The passionate people behind every unforgettable story.
          </p>
        </motion.div>

        {/* Zig-Zag Team Members */}
        <div className="space-y-28 md:space-y-36">
          {teamMembers.map((member, index) => {
            const isEven = index % 2 === 0; // even → photo LEFT; odd → photo RIGHT
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 lg:gap-24
                  ${isEven ? '' : 'md:flex-row-reverse'}`}
              >
                {/* ── PHOTO ── */}
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="relative w-full md:w-1/2 flex-shrink-0"
                >
                  {/* Decorative offset border — same style as the About portrait */}
                  <div className="absolute -inset-3 border border-brand-gold/20 pointer-events-none" />

                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-brand-charcoal/8 border border-brand-charcoal/10 shadow-xl group">
                    {member.photoSrc ? (
                      /* ─── REAL PHOTO (swap null → import) ─── */
                      <OptimizedImage
                        src={member.photoSrc}
                        alt={member.name}
                        aspectRatio="4/5"
                        wrapperClassName="w-full h-full"
                        objectFit="cover"
                        objectPosition="top"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="transition-transform duration-[2s] ease-out group-hover:scale-105"
                      />
                    ) : (
                      /* ─── ELEGANT PLACEHOLDER ─── */
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-beige via-brand-ivory to-brand-light-gold/60 relative overflow-hidden">
                        {/* Subtle grid texture */}
                        <div
                          className="absolute inset-0 opacity-[0.04]"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(0deg,transparent,transparent 39px,#151413 39px,#151413 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,#151413 39px,#151413 40px)',
                          }}
                        />
                        {/* Monogram circle */}
                        <div className="relative z-10 flex flex-col items-center gap-4">
                          <div className="w-20 h-20 rounded-full border border-brand-gold/40 flex items-center justify-center bg-brand-ivory shadow-sm">
                            <span className="font-serif text-2xl text-brand-gold/70 font-light tracking-widest select-none">
                              {member.name.charAt(0)}
                            </span>
                          </div>
                          <span className="text-[9px] tracking-[0.35em] uppercase text-brand-charcoal/30 font-mono select-none">
                            Photo Coming Soon
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Gradient overlay at bottom for depth */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-charcoal/20 to-transparent pointer-events-none" />

                    {/* Index number badge */}
                    <div className="absolute top-4 left-4 w-7 h-7 bg-brand-charcoal flex items-center justify-center">
                      <span className="text-[9px] font-mono text-brand-gold tracking-wider">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* ── CONTENT ── */}
                <div className="w-full md:w-1/2 space-y-5">
                  {/* Overline */}
                  <span className="text-[9px] tracking-[0.4em] uppercase text-brand-gold font-medium font-mono block">
                    [ Team Member ]
                  </span>

                  {/* Name */}
                  <h3 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal tracking-wide leading-tight uppercase">
                    {member.name}
                  </h3>

                  {/* Gold rule */}
                  <div className="w-10 h-[1.5px] bg-brand-gold" />

                  {/* Role chip */}
                  <div className="inline-flex items-center gap-2 bg-brand-ivory border border-brand-charcoal/8 px-4 py-2 shadow-sm">
                    <Sparkles size={11} className="text-brand-gold shrink-0" />
                    <span className="text-[10px] uppercase tracking-[0.25em] text-brand-charcoal font-medium font-sans">
                      {member.role}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-brand-charcoal/70 leading-relaxed font-light max-w-sm">
                    {member.description}
                  </p>

                  {/* Instagram link */}
                  <a
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 group/ig mt-2"
                  >
                    <div className="w-8 h-8 rounded-full border border-brand-charcoal/15 flex items-center justify-center group-hover/ig:border-brand-gold group-hover/ig:bg-brand-gold transition-all duration-300">
                      <Instagram size={13} className="text-brand-charcoal/60 group-hover/ig:text-brand-charcoal transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-brand-charcoal/50 group-hover/ig:text-brand-gold transition-colors duration-300 font-mono">
                      {member.instagram}
                    </span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Post-Production Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-28 bg-brand-ivory border border-brand-charcoal/8 p-10 md:p-14 shadow-sm text-center max-w-3xl mx-auto"
        >
          <span className="text-[9px] tracking-[0.4em] uppercase text-brand-gold font-medium font-mono block mb-3">
            Behind The Scenes
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-charcoal tracking-wide uppercase mb-4">
            Post-Production Team
          </h3>
          <div className="w-8 h-[1.5px] bg-brand-gold mx-auto mb-5" />
          <p className="text-sm text-brand-charcoal/65 leading-relaxed font-light max-w-xl mx-auto">
            Our dedicated editing and album design team carefully enhances every photograph and film through
            professional retouching, color grading, cinematic editing, album designing, and rigorous quality
            control — ensuring exceptional final results every single time.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {[
              "7+ Years of Experience",
              "250+ Weddings Captured",
              "Professional Photo & Film Team",
              "Available Across India & Worldwide",
            ].map((stat) => (
              <div key={stat} className="flex flex-col items-center gap-2">
                <Sparkles size={14} className="text-brand-gold" />
                <span className="text-[9px] text-center uppercase tracking-wider text-brand-charcoal/60 font-medium leading-relaxed">
                  {stat}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </section>

      {/* 5. CALL TO ACTION */}

      <section className="max-w-4xl mx-auto px-6 text-center mt-24 space-y-6">
        <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
          Work With Us
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal uppercase tracking-wide">
          Ready to tell your story?
        </h2>
        <p className="text-xs md:text-sm text-brand-charcoal/60 tracking-wider max-w-md mx-auto leading-relaxed font-light">
          We curate custom pricing proposals for couples based on travel, timeline density, and requested products.
        </p>
        <div className="pt-4">
          <Link
            to="/contact"
            className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory px-10 py-5 text-xs uppercase tracking-[0.3em] font-medium transition-all duration-300 inline-flex items-center gap-2 group shadow-md"
          >
            Request Brochure
            <ArrowRight size={13} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </section>

    </div>
  );
}
