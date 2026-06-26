import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { photographerProfile } from '../galleryData';
import logoImg from '../logo/image.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Stories', path: '/stories' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        id="luxury-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          isScrolled
            ? 'bg-brand-beige/90 backdrop-blur-md py-4 shadow-sm border-b border-brand-charcoal/5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Branding — image mark + wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            {/* Logo image mark */}
            <div className={`overflow-hidden shrink-0 transition-all duration-500 ${
              isScrolled ? 'w-8 h-8' : 'w-9 h-9'
            }`}>
              <img
                src={logoImg}
                alt="PhotographyWorlds Logo"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            {/* Wordmark text */}
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif text-lg md:text-xl font-medium tracking-[0.3em] uppercase text-brand-charcoal group-hover:text-brand-gold transition-colors duration-500">
                Photography
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.4em] uppercase text-brand-charcoal/60 group-hover:text-brand-gold transition-colors duration-500 mt-0.5">
                Worlds
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-xs uppercase tracking-[0.25em] text-brand-charcoal font-medium hover:text-brand-gold transition-colors duration-500 py-1"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Social Icons & Contact CTA (Desktop) */}
          <div className="hidden md:flex items-center space-x-5 text-brand-charcoal/80">
            {photographerProfile.instagramUrl && (
              <a
                href={photographerProfile.instagramUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram size={17} />
              </a>
            )}
            <a
              href={`mailto:${photographerProfile.email}`}
              className="hover:text-brand-gold transition-colors duration-300"
              aria-label="Email Us"
            >
              <Mail size={17} />
            </a>
            <Link
              to="/contact"
              className="border border-brand-charcoal/20 px-5 py-2 text-[10px] uppercase tracking-[0.2em] hover:bg-brand-charcoal hover:text-brand-ivory transition-all duration-500 rounded-none ml-2"
            >
              Inquire
            </Link>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-brand-charcoal focus:outline-none p-1 hover:text-brand-gold transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation (Slide down with backdrop blur) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-brand-beige/98 backdrop-blur-lg md:hidden flex flex-col justify-center items-center px-12"
          >
            <div className="flex flex-col items-center space-y-8 text-center">
              {/* Mobile drawer logo mark */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 flex items-center justify-center mb-2"
              >
                <img src={logoImg} alt="PhotographyWorlds" className="w-12 h-12 object-contain" />
              </motion.div>
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                  >
                    <Link
                      to={link.path}
                      className={`font-serif text-3xl tracking-[0.1em] ${
                        isActive ? 'text-brand-gold italic font-light' : 'text-brand-charcoal font-light'
                      } hover:text-brand-gold transition-colors duration-300`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.5 }}
                className="pt-8 border-t border-brand-charcoal/10 flex items-center space-x-6 text-brand-charcoal/70"
              >
                {photographerProfile.instagramUrl && (
                  <a
                    href={photographerProfile.instagramUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="hover:text-brand-gold transition-colors"
                  >
                    <Instagram size={20} />
                  </a>
                )}
                <a
                  href={`mailto:${photographerProfile.email}`}
                  className="hover:text-brand-gold transition-colors"
                >
                  <Mail size={20} />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.08, duration: 0.5 }}
                className="pt-4"
              >
                <Link
                  to="/contact"
                  className="border border-brand-charcoal px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-brand-charcoal hover:text-brand-ivory transition-colors duration-500"
                >
                  Bespoke Inquiry
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
