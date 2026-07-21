import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Sparkles, Send, CheckCircle } from 'lucide-react';
import { photographerProfile } from '../galleryData';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';


export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    location: '',
    message: '',
    guestCount: '',
    source: 'Instagram'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'inquiries'), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        location: formData.location,
        message: formData.message,
        guestCount: formData.guestCount ? parseInt(formData.guestCount, 10) : null,
        source: formData.source,
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err: any) {
      console.error('Error submitting form to Firebase:', err);
      setError('An error occurred while sending your request. Please try again or reach out to us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: 'Wedding',
      eventDate: '',
      location: '',
      message: '',
      guestCount: '',
      source: 'Instagram'
    });
    setSubmitted(false);
    setError(null);
  };

  return (
    <div className="bg-brand-beige min-h-screen pb-32 overflow-x-hidden">
      
      {/* 1. TOP HEADER BANNER */}
      <section className="relative h-[45vh] w-full flex items-center justify-center bg-brand-charcoal overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"
            alt="Vibrant luxury wedding garlands florals"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/60 via-transparent to-brand-beige" />
        </div>

        <div className="relative text-center z-10 max-w-4xl px-6 pt-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block mb-3">
            Inquire Availability
          </span>
          <h1 className="font-serif text-5xl md:text-8xl font-light tracking-[0.1em] text-brand-ivory uppercase leading-none">
            Get In Touch
          </h1>
        </div>
      </section>

      {/* 2. MAIN ENVELOPE CONTENT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: STUDIO INFO & SOCIALS */}
          <div className="lg:col-span-4 space-y-10 lg:sticky lg:top-28">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-medium block">
                The Office
              </span>
              <h2 className="font-serif text-3xl font-light text-brand-charcoal uppercase tracking-wider">
                Our Studio
              </h2>
              <div className="w-12 h-[1px] bg-brand-gold" />
            </div>

            <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed font-light">
              We look forward to detailing your celebration. Please fill out our tailored inquiry form, and a studio representative will contact you with booking guidelines and package information within 24 hours.
            </p>

            <div className="space-y-6 pt-4 text-xs md:text-sm tracking-wide text-brand-charcoal/80">
              <a
                href={`mailto:${photographerProfile.email}`}
                className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                  <Mail size={14} className="text-brand-gold" />
                </div>
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Email Address</span>
                  <span className="font-light">{photographerProfile.email}</span>
                </div>
              </a>

              {photographerProfile.phones && photographerProfile.phones.map((phone, i) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
                >
                  <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                    <Phone size={14} className="text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Phone / WhatsApp {i + 1}</span>
                    <span className="font-light">{phone}</span>
                  </div>
                </a>
              ))}

              {photographerProfile.address && (
                <a
                  href={photographerProfile.addressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
                >
                  <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                    <MapPin size={14} className="text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">HQ Studio Address</span>
                    <span className="font-light text-[11px] md:text-xs leading-relaxed block max-w-[280px]">
                      {photographerProfile.address}
                    </span>
                  </div>
                </a>
              )}

              {photographerProfile.instagramUrl && (
                <a
                  href={photographerProfile.instagramUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
                >
                  <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                    <Instagram size={14} className="text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Instagram</span>
                    <span className="font-light">{photographerProfile.instagram}</span>
                  </div>
                </a>
              )}

              {photographerProfile.facebookUrl && (
                <a
                  href={photographerProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
                >
                  <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                    <Facebook size={14} className="text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Facebook</span>
                    <span className="font-light">{photographerProfile.facebook}</span>
                  </div>
                </a>
              )}

              {photographerProfile.youtubeUrl && (
                <a
                  href={photographerProfile.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
                >
                  <div className="w-9 h-9 bg-brand-ivory border border-brand-charcoal/5 flex items-center justify-center">
                    <Youtube size={14} className="text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">YouTube</span>
                    <span className="font-light">{photographerProfile.youtube}</span>
                  </div>
                </a>
              )}
            </div>

            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 space-y-2 shadow-sm">
              <span className="text-[8px] uppercase tracking-[0.25em] font-mono text-brand-gold font-medium block">
                Destination Bookings
              </span>
              <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-light">
                Our rates are all-inclusive of standard travel and accommodation fees for destination shoots across Europe, Mexico, and India.
              </p>
            </div>
          </div>

          {/* RIGHT: LUXURY UNDERLINED INQUIRY FORM */}
          <div className="lg:col-span-8 bg-brand-ivory p-8 md:p-12 border border-brand-charcoal/5 shadow-md">
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-10"
                >
                  <div className="flex items-center gap-2 text-brand-gold text-[10px] tracking-[0.3em] uppercase font-mono border-b border-brand-charcoal/5 pb-4">
                    <Sparkles size={11} />
                    The Wedding Questionnaire
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Name */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Poonam Kapoor"
                        className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. poonam@domain.com"
                        className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. +1 (416) 555-0192"
                        className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
                      />
                    </div>

                    {/* Event Type */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Celebration Type
                      </label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1 cursor-pointer"
                      >
                        <option value="Wedding" className="bg-brand-ivory text-brand-charcoal">Wedding Celebration</option>
                        <option value="Pre-Wedding" className="bg-brand-ivory text-brand-charcoal">Pre-Wedding / Engagement Editorial</option>
                        <option value="Destination" className="bg-brand-ivory text-brand-charcoal">International Destination Project</option>
                        <option value="Bespoke Portrait" className="bg-brand-ivory text-brand-charcoal">Bespoke Fine Art Portraiture</option>
                      </select>
                    </div>

                    {/* Event Date */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1 cursor-pointer"
                      />
                    </div>

                    {/* Location */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Celebration Venue & Location *
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Lake Como, Italy"
                        className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
                      />
                    </div>

                    {/* Guest Count */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        Estimated Guest Count
                      </label>
                      <input
                        type="number"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleInputChange}
                        placeholder="e.g. 350"
                        className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
                      />
                    </div>

                    {/* Source */}
                    <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                      <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                        How did you find us?
                      </label>
                      <select
                        name="source"
                        value={formData.source}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1 cursor-pointer"
                      >
                        <option value="Instagram" className="bg-brand-ivory text-brand-charcoal">Instagram</option>
                        <option value="Google" className="bg-brand-ivory text-brand-charcoal">Google Search</option>
                        <option value="Recommendation" className="bg-brand-ivory text-brand-charcoal">Recommended by Wedding Planner</option>
                        <option value="Friend" className="bg-brand-ivory text-brand-charcoal">Shared by Friend / Past Client</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
                    <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                      Tell us about your celebration details *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      placeholder="Share your wedding theme, number of multi-day events, requested coverage time, or custom design ideas..."
                      className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1 resize-none"
                    />
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="text-red-600 bg-red-50/50 border border-red-200/50 p-4 text-xs font-light tracking-wide">
                      {error}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-brand-charcoal hover:bg-brand-dark-gray disabled:bg-brand-charcoal/50 text-brand-ivory text-xs uppercase tracking-[0.3em] px-8 py-4.5 w-full md:w-auto font-medium transition-colors duration-300 flex items-center justify-center gap-2.5 group cursor-pointer shadow-md rounded-none disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Booking Form'}
                    {!isSubmitting && <Send size={12} className="transform group-hover:translate-x-1 transition-transform" />}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center space-y-6 flex flex-col items-center"
                >
                  <CheckCircle size={56} className="text-brand-gold stroke-[1.25]" />
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl font-light text-brand-charcoal uppercase tracking-wider">
                      Message Received
                    </h3>
                    <p className="text-[10px] tracking-[0.25em] text-brand-gold font-medium uppercase">
                      Inquiry ID: ALFA-{Math.floor(1000 + Math.random() * 9000)}
                    </p>
                  </div>
                  <p className="text-sm text-brand-charcoal/70 max-w-md mx-auto font-light leading-relaxed">
                    Thank you, <span className="font-medium text-brand-charcoal">{formData.name}</span>. Your details have been delivered to our concierge booking system. We will verify availability for <span className="font-medium text-brand-charcoal">{formData.eventDate}</span> and deliver our brochure package within 24 hours.
                  </p>
                  <div className="pt-6 flex gap-4">
                    <button
                      onClick={handleReset}
                      className="border border-brand-charcoal/20 hover:border-brand-charcoal text-brand-charcoal text-[10px] uppercase tracking-[0.2em] px-6 py-3 rounded-none font-medium transition-all"
                    >
                      Send another message
                    </button>
                    <Link
                      to="/portfolio"
                      className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-[10px] uppercase tracking-[0.2em] px-6 py-3 rounded-none font-medium transition-all"
                    >
                      Explore Galleries
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

    </div>
  );
}
