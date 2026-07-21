import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { db, storage } from '../../firebase';
import { collection, getDocs, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, deleteObject, listAll } from 'firebase/storage';
import { galleryStories } from '../../galleryData';
import { Plus, Edit, Trash2, Globe, EyeOff, Calendar, MapPin, Sparkles, Image as ImageIcon } from 'lucide-react';
import OptimizedImage from '../../components/OptimizedImage';

interface DynamicGallery {
  id: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  photographerName: string;
  category: string;
  description: string;
  coverImage: string;
  heroImage: string;
  published: boolean;
  createdAt: any;
}

export default function PortfolioManager() {
  const navigate = useNavigate();
  const [dynamicGalleries, setDynamicGalleries] = useState<DynamicGallery[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch dynamic galleries
  useEffect(() => {
    const fetchDynamicGalleries = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'galleries'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const list = snap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as DynamicGallery));
        setDynamicGalleries(list);
      } catch (err) {
        console.error('Error fetching dynamic galleries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDynamicGalleries();
  }, []);

  // Toggle published status
  const handleTogglePublish = async (gallery: DynamicGallery) => {
    const newStatus = !gallery.published;
    try {
      await updateDoc(doc(db, 'galleries', gallery.id), {
        published: newStatus
      });
      setDynamicGalleries(prev =>
        prev.map(g => (g.id === gallery.id ? { ...g, published: newStatus } : g))
      );
    } catch (err) {
      console.error('Error updating published status:', err);
      alert('Failed to update published status. Please try again.');
    }
  };

  // Delete gallery
  const handleDeleteGallery = async (gallery: DynamicGallery) => {
    const confirmText = `Are you sure you want to permanently delete "${gallery.title}"?\nThis will remove the database entries and all associated files from Firebase Storage.`;
    if (!window.confirm(confirmText)) return;

    try {
      // 1. Delete Firestore document
      await deleteDoc(doc(db, 'galleries', gallery.id));

      // 2. Clean up Firebase Storage folder (galleries/galleryId/*)
      // Since Firebase JS Client SDK does not support directory deletes directly,
      // we must list all files inside /galleries/{id} and delete them individually.
      const listFolderRef = (path: string) => {
        const folderRef = ref(storage, path);
        return listAll(folderRef);
      };

      const cleanFolder = async (folderPath: string) => {
        try {
          const listResult = await listFolderRef(folderPath);
          
          // Delete files in current directory
          const deleteFiles = listResult.items.map(item => deleteObject(item));
          await Promise.all(deleteFiles);

          // Recursively clean sub-folders
          const cleanSubFolders = listResult.prefixes.map(subFolder => cleanFolder(subFolder.fullPath));
          await Promise.all(cleanSubFolders);
        } catch (err) {
          console.warn(`Storage cleanup note for path ${folderPath}:`, err);
        }
      };

      await cleanFolder(`galleries/${gallery.id}`);

      // 3. Remove from UI list
      setDynamicGalleries(prev => prev.filter(g => g.id !== gallery.id));
    } catch (err) {
      console.error('Error deleting gallery:', err);
      alert('Failed to delete gallery. Check console logs for details.');
    }
  };

  return (
    <AdminLayout title="Portfolio Collections">
      <div className="space-y-12">
        {/* Upper Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm">
          <div className="space-y-1">
            <h3 className="text-xs uppercase tracking-widest text-brand-charcoal/40 font-mono font-semibold">Active Catalog</h3>
            <p className="text-xs text-brand-charcoal/60 font-light">
              Create, hide, publish, or delete dynamic wedding editorial collections.
            </p>
          </div>
          <Link
            to="/admin/portfolio/create"
            className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-xs uppercase tracking-[0.25em] px-6 py-3.5 font-medium transition-colors flex items-center gap-2 group cursor-pointer shadow-md"
          >
            <Plus size={14} className="stroke-[2]" />
            Create Gallery Collection
          </Link>
        </div>

        {/* Dynamic Galleries (Firestore) */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 border-b border-brand-charcoal/10 pb-3">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-mono font-bold">Dynamic Galleries</span>
            <span className="text-[10px] font-mono bg-brand-charcoal/5 text-brand-charcoal/50 px-2 py-0.5 font-semibold">
              {dynamicGalleries.length} Total
            </span>
          </div>

          {loading ? (
            <div className="text-center py-20 bg-brand-ivory border border-brand-charcoal/5">
              <div className="w-8 h-[1px] bg-brand-gold animate-pulse mx-auto mb-3" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-charcoal/40 animate-pulse">
                Fetching Portfolio collections...
              </span>
            </div>
          ) : dynamicGalleries.length === 0 ? (
            <div className="text-center py-20 bg-brand-ivory border border-brand-charcoal/5 text-xs text-brand-charcoal/40 tracking-wider">
              No dynamic galleries have been created yet. Click "Create Gallery Collection" to publish your first one.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dynamicGalleries.map((gallery) => (
                <div
                  key={gallery.id}
                  className="bg-brand-ivory border border-brand-charcoal/5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
                >
                  {/* Card Header Image */}
                  <div className="relative aspect-[3/2] bg-brand-charcoal/10 overflow-hidden group">
                    <OptimizedImage
                      src={gallery.coverImage}
                      alt={gallery.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className={`
                        text-[8px] uppercase tracking-widest px-2.5 py-1 font-mono font-semibold shadow-md
                        ${gallery.published 
                          ? 'bg-brand-charcoal text-brand-gold' 
                          : 'bg-yellow-600 text-brand-ivory'}
                      `}>
                        {gallery.published ? 'Published' : 'Draft / Hidden'}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-grow space-y-4">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-widest text-brand-gold font-mono block">
                        {gallery.category}
                      </span>
                      <h4 className="font-serif text-lg text-brand-charcoal leading-snug font-medium uppercase tracking-wide truncate">
                        {gallery.title}
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] text-brand-charcoal/60 font-light tracking-wide">
                      <span className="flex items-center gap-1.5 truncate">
                        <MapPin size={11} className="text-brand-gold" />
                        {gallery.location}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono truncate">
                        <Calendar size={11} className="text-brand-gold" />
                        {gallery.date}
                      </span>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="border-t border-brand-charcoal/5 px-5 py-4 bg-brand-beige/20 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleTogglePublish(gallery)}
                      className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-medium text-brand-charcoal/65 hover:text-brand-gold transition-colors cursor-pointer"
                    >
                      {gallery.published ? (
                        <>
                          <EyeOff size={12} />
                          Hide
                        </>
                      ) : (
                        <>
                          <Globe size={12} />
                          Publish
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/admin/portfolio/edit/${gallery.id}`)}
                        className="p-2 border border-brand-charcoal/10 hover:border-brand-charcoal text-brand-charcoal/70 hover:text-brand-charcoal transition-all cursor-pointer"
                        title="Edit Gallery"
                      >
                        <Edit size={12} />
                      </button>
                      <button
                        onClick={() => handleDeleteGallery(gallery)}
                        className="p-2 border border-red-200 hover:border-red-500 text-red-500 hover:bg-red-500/5 transition-all cursor-pointer"
                        title="Delete Gallery"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Static Pre-installed Galleries */}
        <div className="space-y-6 pt-6 border-t border-brand-charcoal/10">
          <div className="flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-charcoal/40 font-mono font-bold">Static / Pre-installed Collections</span>
            <span className="text-[10px] font-mono bg-brand-charcoal/5 text-brand-charcoal/50 px-2 py-0.5 font-semibold">
              {galleryStories.length} Read-only
            </span>
          </div>
          <p className="text-[11px] text-brand-charcoal/50 font-light leading-relaxed max-w-2xl">
            These galleries are compiled directly into the application bundle (defined in `galleryData.ts`). They cannot be edited or deleted through this console interface to protect system presets.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryStories.map((gallery) => (
              <div
                key={gallery.id}
                className="bg-brand-beige border border-brand-charcoal/5 p-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="aspect-[3/2] bg-brand-charcoal/5 overflow-hidden">
                    <OptimizedImage
                      src={gallery.coverImage}
                      alt={gallery.title}
                      className="w-full h-full object-cover grayscale opacity-60"
                    />
                  </div>
                  <h5 className="font-serif text-sm text-brand-charcoal uppercase tracking-wider font-medium truncate">
                    {gallery.title}
                  </h5>
                  <div className="flex items-center justify-between text-[9px] text-brand-charcoal/50 font-mono">
                    <span>{gallery.location.split(',')[0]}</span>
                    <span>{gallery.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
