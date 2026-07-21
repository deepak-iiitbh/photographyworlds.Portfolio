import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { db } from '../../firebase';
import { collection, query, getDocs, orderBy, limit, deleteDoc, doc, where } from 'firebase/firestore';
import { Mail, Calendar, MapPin, Sparkles, User, Image as ImageIcon, Trash2, ChevronRight, Eye } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  guestCount: number | null;
  source: string;
  createdAt: any;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState({
    totalGalleries: 0,
    publishedGalleries: 0,
    draftGalleries: 0,
    totalInquiries: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Inquiries
        const inquiriesQuery = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
        const inquiriesSnap = await getDocs(inquiriesQuery);
        const inquiriesList: Inquiry[] = inquiriesSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Inquiry));
        setInquiries(inquiriesList);

        // 2. Fetch Galleries counts
        const galleriesQuery = query(collection(db, 'galleries'));
        const galleriesSnap = await getDocs(galleriesQuery);
        const galleriesList = galleriesSnap.docs.map(doc => doc.data());
        
        const totalInqs = inquiriesSnap.size;
        const totalGals = galleriesSnap.size;
        const pubGals = galleriesList.filter(g => g.published === true).length;
        const draftGals = totalGals - pubGals;

        setStats({
          totalGalleries: totalGals,
          publishedGalleries: pubGals,
          draftGalleries: draftGals,
          totalInquiries: totalInqs
        });
      } catch (err) {
        console.error('Error fetching dashboard statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDeleteInquiry = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this contact inquiry record?')) return;

    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setInquiries(prev => prev.filter(inq => inq.id !== id));
      setStats(prev => ({ ...prev, totalInquiries: prev.totalInquiries - 1 }));
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
    } catch (err) {
      console.error('Error deleting inquiry doc:', err);
      alert('Failed to delete inquiry. Please try again.');
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <AdminLayout title="Overview">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-brand-ivory border border-brand-charcoal/5">
          <div className="w-8 h-[1px] bg-brand-gold animate-pulse mb-3" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-charcoal/40 animate-pulse">
            Analyzing Studio State...
          </span>
        </div>
      ) : (
        <div className="space-y-10">
          
          {/* 1. STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Inquiries */}
            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4">
              <div className="flex justify-between items-center text-brand-gold">
                <Mail size={16} className="stroke-[1.5]" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-brand-charcoal/40">Inquiries</span>
              </div>
              <div>
                <span className="text-3xl font-serif font-light text-brand-charcoal">{stats.totalInquiries}</span>
                <p className="text-[10px] tracking-wide text-brand-charcoal/55 font-light uppercase mt-1">Pending Responses</p>
              </div>
            </div>

            {/* Total Galleries */}
            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4">
              <div className="flex justify-between items-center text-brand-gold">
                <ImageIcon size={16} className="stroke-[1.5]" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-brand-charcoal/40">Galleries</span>
              </div>
              <div>
                <span className="text-3xl font-serif font-light text-brand-charcoal">{stats.totalGalleries}</span>
                <p className="text-[10px] tracking-wide text-brand-charcoal/55 font-light uppercase mt-1">Dynamic Collections</p>
              </div>
            </div>

            {/* Published */}
            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4">
              <div className="flex justify-between items-center text-brand-gold">
                <Sparkles size={16} className="stroke-[1.5]" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-brand-charcoal/40">Published</span>
              </div>
              <div>
                <span className="text-3xl font-serif font-light text-brand-charcoal text-brand-gold">{stats.publishedGalleries}</span>
                <p className="text-[10px] tracking-wide text-brand-charcoal/55 font-light uppercase mt-1">Live on Website</p>
              </div>
            </div>

            {/* Drafts */}
            <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4">
              <div className="flex justify-between items-center text-brand-gold">
                <Calendar size={16} className="stroke-[1.5]" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-brand-charcoal/40">Drafts</span>
              </div>
              <div>
                <span className="text-3xl font-serif font-light text-brand-charcoal/70">{stats.draftGalleries}</span>
                <p className="text-[10px] tracking-wide text-brand-charcoal/55 font-light uppercase mt-1">Hidden Collections</p>
              </div>
            </div>

          </div>

          {/* 2. RECENT INQUIRIES SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Inquiries List */}
            <div className="lg:col-span-7 bg-brand-ivory border border-brand-charcoal/5 p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-brand-charcoal/5 pb-4">
                <h3 className="font-serif text-lg text-brand-charcoal uppercase tracking-wider font-medium flex items-center gap-2">
                  <Mail size={16} className="text-brand-gold" />
                  Client Questionnaire Inquiries
                </h3>
                <span className="text-[9px] font-mono uppercase bg-brand-gold/15 text-brand-gold font-semibold px-2 py-0.5">
                  Latest First
                </span>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-16 text-brand-charcoal/45 text-xs tracking-wider">
                  No form inquiries have been received yet.
                </div>
              ) : (
                <div className="divide-y divide-brand-charcoal/5 max-h-[500px] overflow-y-auto pr-2 space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      onClick={() => setSelectedInquiry(inq)}
                      className={`
                        pt-4 pb-1 cursor-pointer transition-all duration-300 group flex items-start justify-between gap-4 border-b border-transparent
                        ${selectedInquiry?.id === inq.id ? 'border-brand-gold bg-brand-light-gold/20 -mx-4 px-4' : 'hover:bg-brand-beige/30'}
                      `}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-brand-charcoal tracking-wide truncate">
                            {inq.name}
                          </span>
                          <span className="text-[8px] uppercase tracking-widest bg-brand-charcoal/5 text-brand-charcoal/60 px-1.5 py-0.2">
                            {inq.eventType}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-brand-charcoal/60 font-light tracking-wide">
                          <span className="flex items-center gap-1">
                            <MapPin size={10} className="text-brand-gold" />
                            {inq.location}
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[9px]">
                            <Calendar size={10} className="text-brand-gold" />
                            {inq.eventDate}
                          </span>
                        </div>
                        <p className="text-[11px] text-brand-charcoal/50 leading-relaxed font-light truncate max-w-[340px]">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-brand-charcoal/30">
                          {formatDate(inq.createdAt).split(',')[0]}
                        </span>
                        <button
                          onClick={(e) => handleDeleteInquiry(inq.id, e)}
                          className="text-brand-charcoal/30 hover:text-red-500 transition-colors p-1.5 cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Col: Inquiry Detail Viewer */}
            <div className="lg:col-span-5 bg-brand-ivory border border-brand-charcoal/5 p-6 md:p-8 shadow-sm space-y-6 lg:sticky lg:top-10">
              <h3 className="font-serif text-lg text-brand-charcoal uppercase tracking-wider font-medium border-b border-brand-charcoal/5 pb-4">
                Inquiry Detail Concierge
              </h3>

              {!selectedInquiry ? (
                <div className="text-center py-24 text-brand-charcoal/45 text-xs tracking-wider flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 bg-brand-beige border border-brand-charcoal/5 flex items-center justify-center text-brand-gold">
                    <Eye size={16} />
                  </div>
                  Select an inquiry from the list to view full client wedding specifications.
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Primary Client Block */}
                  <div className="bg-brand-beige/40 p-4 border border-brand-charcoal/5 space-y-2">
                    <span className="text-[8px] uppercase tracking-widest text-brand-gold font-mono block">Client Details</span>
                    <h4 className="font-serif text-xl text-brand-charcoal leading-none font-medium">{selectedInquiry.name}</h4>
                    <p className="text-xs text-brand-charcoal/70 font-light">{selectedInquiry.email} • {selectedInquiry.phone}</p>
                  </div>

                  {/* Specification Table */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Celebration Type</span>
                      <span className="font-medium text-brand-charcoal tracking-wide">{selectedInquiry.eventType}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Event Date</span>
                      <span className="font-medium font-mono text-brand-charcoal">{selectedInquiry.eventDate}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Location / Venue</span>
                      <span className="font-medium text-brand-charcoal tracking-wide">{selectedInquiry.location}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Estimated Guests</span>
                      <span className="font-medium text-brand-charcoal">{selectedInquiry.guestCount || 'Not Specified'}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Referral Source</span>
                      <span className="font-medium text-brand-charcoal">{selectedInquiry.source}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Received Timestamp</span>
                      <span className="font-medium font-mono text-[10px] text-brand-charcoal/65">{formatDate(selectedInquiry.createdAt)}</span>
                    </div>
                  </div>

                  {/* Message Detail Block */}
                  <div className="space-y-2 pt-2 border-t border-brand-charcoal/5">
                    <span className="text-[8px] uppercase tracking-widest text-brand-charcoal/40 block">Client Message & Requirements</span>
                    <p className="text-xs text-brand-charcoal/85 leading-relaxed font-light whitespace-pre-wrap bg-brand-beige/25 p-4 border border-brand-charcoal/5 italic">
                      &ldquo;{selectedInquiry.message}&rdquo;
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-2">
                    <a
                      href={`mailto:${selectedInquiry.email}?subject=Photography Inquiry - PhotographyWorlds Studio`}
                      className="flex-grow bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-xs uppercase tracking-[0.2em] py-3 font-medium transition-colors text-center block"
                    >
                      Respond via Email
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      )}
    </AdminLayout>
  );
}
