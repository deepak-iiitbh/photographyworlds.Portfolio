import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Instagram, Youtube, Facebook, Send } from 'lucide-react';
import { photographerProfile } from '../galleryData';
import OptimizedImage from './OptimizedImage';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setName('');
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer id="editorial-footer" className="bg-brand-beige border-t border-brand-charcoal/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
        
        {/* Column 1: MENU list & Left-Side Floating Socials */}
        <div className="md:col-span-4 flex flex-row items-start justify-between">
          {/* Social Icons Stack */}
          <div className="flex flex-col space-y-6 text-brand-charcoal/60 pt-4">
            {photographerProfile.phones && photographerProfile.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="hover:text-brand-gold transition-colors duration-300"
                aria-label="Call Us"
              >
                <Phone size={18} />
              </a>
            ))}
            {photographerProfile.instagramUrl && (
              <a
                href={photographerProfile.instagramUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            )}
            {photographerProfile.facebookUrl && (
              <a
                href={photographerProfile.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            )}
            {photographerProfile.youtubeUrl && (
              <a
                href={photographerProfile.youtubeUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors duration-300"
                aria-label="YouTube Channel"
              >
                <Youtube size={18} />
              </a>
            )}
          </div>

          {/* Actual Navigation Menu */}
          <div className="flex flex-col items-end pr-8 md:pr-16 text-right">
            <h3 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-brand-charcoal uppercase mb-6">
              Menu
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal/70 hover:text-brand-gold transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal/70 hover:text-brand-gold transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/stories"
                  className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal/70 hover:text-brand-gold transition-colors duration-300"
                >
                  Stories / Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal/70 hover:text-brand-gold transition-colors duration-300"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-xs uppercase tracking-[0.25em] font-medium text-brand-charcoal/70 hover:text-brand-gold transition-colors duration-300"
                >
                  Get In Touch
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 2: Central Logo Display */}
        <div className="md:col-span-4 flex justify-center">
          <div className="relative w-64 h-[380px] overflow-hidden border border-brand-charcoal/10 bg-brand-ivory group shadow-md flex items-center justify-center">
            <OptimizedImage
              src={photographerProfile.portraitUrl}
              alt="PhotographyWorlds Studio Logo"
              objectFit="contain"
              className="p-10 transition-transform duration-[2s] ease-out group-hover:scale-105"
              sizes="256px"
              wrapperClassName="w-full h-full !bg-transparent"
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-[9px] uppercase tracking-[0.4em] text-brand-charcoal/40 font-light">
                PhotographyWorlds
              </span>
            </div>
          </div>
        </div>

        {/* Column 3: WED GUIDE Newsletter form */}
        <div className="md:col-span-4 flex flex-col justify-center pl-0 md:pl-12">
          <h3 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-brand-charcoal uppercase mb-2">
            Wed Guide
          </h3>
          <p className="text-[10px] tracking-[0.25em] uppercase text-brand-charcoal/60 mb-8 leading-relaxed">
            Subscribe to our newsletter for updates and news
          </p>

          <form onSubmit={handleSubscribe} className="space-y-6">
            <div className="relative border-b border-brand-charcoal/30 pb-2">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/40 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>
            <div className="relative border-b border-brand-charcoal/30 pb-2">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/40 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>
            
            <button
              type="submit"
              className="text-[11px] uppercase tracking-[0.3em] font-medium text-brand-charcoal hover:text-brand-gold transition-colors duration-300 pt-2 flex items-center gap-2 group cursor-pointer"
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
              <Send size={12} className="transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright Bottom */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-brand-charcoal/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] tracking-[0.3em] uppercase text-brand-charcoal/40 font-light text-center sm:text-left">
          © PhotographyWorlds {new Date().getFullYear()} - All Rights Reserved
        </p>
        
        {/* Subtle, elegant admin access monogram/logo in the rightest corner */}
        <Link
          to="/admin/login"
          className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-gold/25 hover:border-brand-gold text-brand-gold/55 hover:text-brand-gold bg-transparent transition-all duration-500 hover:scale-105 shadow-sm"
          title="Concierge Portal"
        >
          <span className="font-serif text-[10px] tracking-normal font-light block leading-none pt-0.5">PW</span>
        </Link>
      </div>
    </footer>
  );
}
