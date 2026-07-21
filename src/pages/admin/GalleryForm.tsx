import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { db, storage } from '../../firebase';
import { collection, addDoc, getDoc, doc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { PhotoCategory } from '../../types';
import { generateResponsiveVariants, optimizeSingleImage, getImageDimensions } from '../../utils/imageOptimizer';
import { ArrowLeft, Upload, Trash2, Move, HelpCircle, Sparkles, Check, Play, RefreshCw } from 'lucide-react';
import OptimizedImage from '../../components/OptimizedImage';

interface FormImage {
  id: string;
  file?: File; // undefined for already-uploaded images
  previewUrl: string;
  categories: PhotoCategory[];
  aspectRatio: 'portrait' | 'landscape' | 'square' | 'tall';
  alt: string;
  // If already uploaded:
  src?: string;
  sizes?: {
    thumbnail: string;
    medium: string;
    large: string;
    original: string;
  };
}

export default function GalleryForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;

  // Metadata form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [photographerName, setPhotographerName] = useState('Deepak Kumar');
  const [category, setCategory] = useState('Wedding');
  const [description, setDescription] = useState('');
  const [published, setPublished] = useState(true);

  // File states
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [existingCoverUrl, setExistingCoverUrl] = useState<string | null>(null);

  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [heroPreview, setHeroPreview] = useState<string | null>(null);
  const [existingHeroUrl, setExistingHeroUrl] = useState<string | null>(null);

  const [images, setImages] = useState<FormImage[]>([]);

  // Drag & drop sorting state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Status & Progress States
  const [loading, setLoading] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [percentComplete, setPercentComplete] = useState(0);

  // Refs
  const coverInputRef = useRef<HTMLInputElement>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // Auto-generate slug from title
  useEffect(() => {
    if (!isEditMode && title) {
      const generated = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // remove special chars
        .trim()
        .replace(/\s+/g, '-'); // replace spaces with dashes
      setSlug(generated);
    }
  }, [title, isEditMode]);

  // Load existing gallery data for Edit Mode
  useEffect(() => {
    if (isEditMode && id) {
      const loadGallery = async () => {
        setLoading(true);
        try {
          const docRef = doc(db, 'galleries', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setTitle(data.title || '');
            setSlug(data.slug || '');
            setLocation(data.location || '');
            setDate(data.date || '');
            setPhotographerName(data.photographerName || 'Deepak Kumar');
            setCategory(data.category || 'Wedding');
            setDescription(data.description || '');
            setPublished(data.published !== false);
            setExistingCoverUrl(data.coverImage || null);
            setExistingHeroUrl(data.heroImage || null);

            if (data.images && Array.isArray(data.images)) {
              const loadedImages: FormImage[] = data.images.map((img: any, idx: number) => ({
                id: img.id || `uploaded_${idx}_${Date.now()}`,
                previewUrl: img.sizes?.thumbnail || img.src || '',
                categories: img.categories || ['couple'],
                aspectRatio: img.aspectRatio || 'portrait',
                alt: img.alt || '',
                src: img.src || '',
                sizes: img.sizes || undefined
              }));
              setImages(loadedImages);
            }
          } else {
            alert('Gallery not found.');
            navigate('/admin/portfolio');
          }
        } catch (err) {
          console.error('Error fetching gallery details:', err);
          alert('Failed to load gallery data.');
        } finally {
          setLoading(false);
        }
      };

      loadGallery();
    }
  }, [id, isEditMode, navigate]);

  // Handle Cover image selection
  const handleCoverSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  // Handle Hero image selection
  const handleHeroSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setHeroFile(file);
      setHeroPreview(URL.createObjectURL(file));
    }
  };

  // Handle multiple Gallery images selection
  const handleGallerySelect = async (filesList: FileList | null) => {
    if (!filesList) return;
    const newFiles = Array.from(filesList);

    const processedImages: FormImage[] = [];
    for (const file of newFiles) {
      try {
        const { aspectRatio } = await getImageDimensions(file);
        processedImages.push({
          id: `local_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`,
          file,
          previewUrl: URL.createObjectURL(file),
          categories: ['couple'],
          aspectRatio,
          alt: title ? `${title} Detail` : 'Wedding Details'
        });
      } catch (err) {
        console.error('Error parsing dimensions for file:', file.name, err);
      }
    }

    setImages(prev => [...prev, ...processedImages]);
  };

  const removeImage = (idToRemove: string) => {
    setImages(prev => prev.filter(img => img.id !== idToRemove));
  };

  const updateImageCategory = (idToUpdate: string, categoryVal: PhotoCategory) => {
    setImages(prev =>
      prev.map(img =>
        img.id === idToUpdate ? { ...img, categories: [categoryVal] } : img
      )
    );
  };

  const updateImageAlt = (idToUpdate: string, altText: string) => {
    setImages(prev =>
      prev.map(img => (img.id === idToUpdate ? { ...img, alt: altText } : img))
    );
  };

  // HTML5 Drag and Drop Sorting Handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    setImages(prev => {
      const updated = [...prev];
      const [draggedItem] = updated.splice(draggedIndex, 1);
      updated.splice(index, 0, draggedItem);
      return updated;
    });
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // Submit Handler: Saves Metadata & Optimizes Images
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditMode && !coverFile) {
      alert('Please upload a cover image for the portfolio grid.');
      return;
    }
    if (!isEditMode && !heroFile) {
      alert('Please upload a hero header image.');
      return;
    }
    if (images.length === 0) {
      alert('Please select at least one gallery image.');
      return;
    }

    setLoading(true);
    setProgressMsg('Step 1/4: Authenticating & generating gallery workspace ID...');
    setPercentComplete(5);

    try {
      // 1. Generate / Obtain document ID
      const galleryId = isEditMode && id ? id : doc(collection(db, 'galleries')).id;

      // 2. Process and Upload Cover Image
      let coverImageUrl = existingCoverUrl;
      if (coverFile) {
        setProgressMsg('Step 2/4: Optimizing & compressing cover image client-side...');
        setPercentComplete(15);
        const coverBlob = await optimizeSingleImage(coverFile, 1200, 0.85);
        
        setProgressMsg('Step 2/4: Uploading optimized cover to storage...');
        setPercentComplete(25);
        const coverRef = ref(storage, `galleries/${galleryId}/cover.webp`);
        await uploadBytes(coverRef, coverBlob);
        coverImageUrl = await getDownloadURL(coverRef);
      }

      // 3. Process and Upload Hero Image
      let heroImageUrl = existingHeroUrl;
      if (heroFile) {
        setProgressMsg('Step 3/4: Optimizing & compressing hero header image...');
        setPercentComplete(35);
        const heroBlob = await optimizeSingleImage(heroFile, 1920, 0.85);

        setProgressMsg('Step 3/4: Uploading optimized hero to storage...');
        setPercentComplete(45);
        const heroRef = ref(storage, `galleries/${galleryId}/hero.webp`);
        await uploadBytes(heroRef, heroBlob);
        heroImageUrl = await getDownloadURL(heroRef);
      }

      // 4. Process and Upload Gallery Images
      setProgressMsg('Step 4/4: Beginning batch processing of gallery images...');
      setPercentComplete(55);

      const finalGalleryImages = [];
      const totalImages = images.length;

      for (let index = 0; index < totalImages; index++) {
        const img = images[index];
        const stepPercent = Math.round(55 + (index / totalImages) * 40);

        if (!img.file) {
          // Already uploaded file, keep as is
          finalGalleryImages.push({
            id: img.id,
            alt: img.alt,
            categories: img.categories,
            aspectRatio: img.aspectRatio,
            src: img.src,
            sizes: img.sizes
          });
        } else {
          // New file needs conversion, compression & multi-size responsive sizing
          setProgressMsg(`Step 4/4: Optimizing image ${index + 1} of ${totalImages} client-side...`);
          setPercentComplete(stepPercent);

          const variants = await generateResponsiveVariants(img.file);
          const photoId = `photo_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;

          // Upload all 4 sizes
          const sizesRefs = {
            thumbnail: ref(storage, `galleries/${galleryId}/images/${photoId}_thumbnail.webp`),
            medium: ref(storage, `galleries/${galleryId}/images/${photoId}_medium.webp`),
            large: ref(storage, `galleries/${galleryId}/images/${photoId}_large.webp`),
            original: ref(storage, `galleries/${galleryId}/images/${photoId}_original.webp`),
          };

          await uploadBytes(sizesRefs.thumbnail, variants.thumbnail);
          await uploadBytes(sizesRefs.medium, variants.medium);
          await uploadBytes(sizesRefs.large, variants.large);
          await uploadBytes(sizesRefs.original, variants.original);

          const urls = {
            thumbnail: await getDownloadURL(sizesRefs.thumbnail),
            medium: await getDownloadURL(sizesRefs.medium),
            large: await getDownloadURL(sizesRefs.large),
            original: await getDownloadURL(sizesRefs.original),
          };

          finalGalleryImages.push({
            id: photoId,
            alt: img.alt || `${title} celebration image`,
            categories: img.categories,
            aspectRatio: img.aspectRatio,
            src: urls.original,
            sizes: urls
          });
        }
      }

      setProgressMsg('Finalizing: Writing metadata collection to Firestore...');
      setPercentComplete(98);

      const metadataPayload = {
        title,
        slug,
        location,
        date,
        photographerName,
        category,
        categories: [category],
        description,
        coverImage: coverImageUrl,
        heroImage: heroImageUrl,
        images: finalGalleryImages,
        published,
        updatedAt: serverTimestamp(),
        ...(isEditMode ? {} : { createdAt: serverTimestamp() })
      };

      if (isEditMode) {
        await updateDoc(doc(db, 'galleries', galleryId), metadataPayload);
      } else {
        await setDoc(doc(db, 'galleries', galleryId), metadataPayload);
      }

      setProgressMsg('Done! Redirecting...');
      setPercentComplete(100);

      setTimeout(() => {
        navigate('/admin/portfolio');
      }, 500);

    } catch (err) {
      console.error('Error writing/uploading gallery:', err);
      alert('An error occurred while saving the gallery. See developer logs.');
      setLoading(false);
    }
  };

  return (
    <AdminLayout title={isEditMode ? 'Edit Gallery Story' : 'Create Gallery Story'}>
      
      {/* Loading Overlay */}
      {loading && progressMsg && (
        <div className="fixed inset-0 z-[100] bg-brand-charcoal/80 flex flex-col items-center justify-center p-6 text-brand-ivory">
          <div className="max-w-md w-full bg-brand-dark-gray p-8 border border-brand-gold/15 space-y-6 text-center shadow-2xl">
            <RefreshCw size={24} className="animate-spin text-brand-gold mx-auto" />
            <div className="space-y-2">
              <span className="text-[9px] uppercase tracking-widest text-brand-gold font-mono block">Image Resizing & Cloud Uploading</span>
              <p className="text-sm font-light tracking-wide">{progressMsg}</p>
            </div>
            
            {/* Progress Bar */}
            <div className="relative w-full h-[2px] bg-brand-charcoal/50">
              <div
                className="absolute top-0 bottom-0 left-0 bg-brand-gold transition-all duration-300"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-brand-gold/75 block">{percentComplete}% Complete</span>
          </div>
        </div>
      )}

      {/* Main Form container */}
      <form onSubmit={handleSubmit} className="space-y-12 pb-20">
        
        {/* Upper Return block */}
        <div className="flex items-center gap-4">
          <Link
            to="/admin/portfolio"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-charcoal/65 hover:text-brand-charcoal transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft size={14} />
            Back to Catalog
          </Link>
        </div>

        {/* 1. METADATA SECTION */}
        <div className="bg-brand-ivory p-6 md:p-8 border border-brand-charcoal/5 shadow-sm space-y-8">
          <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-brand-gold border-b border-brand-charcoal/5 pb-4">
            <Sparkles size={12} />
            Collection Metadata Information
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Gallery Title */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Gallery Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Poonam & Virendra Wedding"
                className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>

            {/* Slug */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Web URL Slug *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                placeholder="e.g. poonam-virendra-wedding"
                className="w-full bg-transparent border-none text-xs font-mono tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>

            {/* Location */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Event Location *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Lake Como, Italy"
                className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>

            {/* Date */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Event Date *
              </label>
              <input
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. October 15, 2026"
                className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1 cursor-pointer"
              />
            </div>

            {/* Photographer Name */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Photographer Name *
              </label>
              <input
                type="text"
                required
                value={photographerName}
                onChange={(e) => setPhotographerName(e.target.value)}
                placeholder="Deepak Kumar"
                className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1"
              />
            </div>

            {/* Category */}
            <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
              <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
                Primary Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent border-none text-xs tracking-wider text-brand-charcoal focus:outline-none focus:ring-0 py-1 cursor-pointer"
              >
                <option value="Wedding">Wedding Celebration</option>
                <option value="Pre-Wedding">Pre-Wedding / Engagement Editorial</option>
                <option value="Destination">International Destination Project</option>
                <option value="Bespoke Portrait">Bespoke Fine Art Portraiture</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-gold transition-colors duration-500 pb-2">
            <label className="text-[9px] uppercase tracking-[0.25em] text-brand-charcoal/40 block mb-1">
              Editorial Description & Story Summary *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the aesthetic, wardrobe details, day schedules, and creative highlights of this collection..."
              className="w-full bg-transparent border-none text-xs tracking-wider placeholder:text-brand-charcoal/25 text-brand-charcoal focus:outline-none focus:ring-0 py-1 resize-none"
            />
          </div>
        </div>

        {/* 2. CORE IMAGES UPLOAD (COVER & HERO) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Cover image Zone */}
          <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-[8px] uppercase tracking-widest text-brand-gold font-mono block mb-1">Portfolio Cover Image</span>
              <h4 className="font-serif text-sm uppercase text-brand-charcoal font-medium">Cover Thumbnail Image</h4>
              <p className="text-[10px] text-brand-charcoal/50 font-light mt-1">
                Will represent this gallery as a 3:4 portrait card inside the public Portfolio directory grid.
              </p>
            </div>

            <div
              onClick={() => coverInputRef.current?.click()}
              className="border border-dashed border-brand-charcoal/20 hover:border-brand-gold transition-colors p-8 text-center cursor-pointer bg-brand-beige/20 relative aspect-[4/3] flex flex-col items-center justify-center group"
            >
              {coverPreview || existingCoverUrl ? (
                <div className="absolute inset-0 p-3 bg-brand-ivory">
                  <OptimizedImage
                    src={coverPreview || existingCoverUrl || ''}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Upload size={18} className="text-brand-ivory" />
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-brand-charcoal/45">
                  <Upload size={20} className="mx-auto text-brand-gold/60" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium block">Drag or Click to upload Cover</span>
                  <span className="text-[9px] block">JPEG or PNG format</span>
                </div>
              )}
            </div>
            
            <input
              type="file"
              ref={coverInputRef}
              onChange={handleCoverSelect}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Hero image Zone */}
          <div className="bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-[8px] uppercase tracking-widest text-brand-gold font-mono block mb-1">Gallery Header Hero</span>
              <h4 className="font-serif text-sm uppercase text-brand-charcoal font-medium">Landscape Header Image</h4>
              <p className="text-[10px] text-brand-charcoal/50 font-light mt-1">
                A majestic widescreen landscape image positioned at the top of this gallery's detailed page.
              </p>
            </div>

            <div
              onClick={() => heroInputRef.current?.click()}
              className="border border-dashed border-brand-charcoal/20 hover:border-brand-gold transition-colors p-8 text-center cursor-pointer bg-brand-beige/20 relative aspect-[4/3] flex flex-col items-center justify-center group"
            >
              {heroPreview || existingHeroUrl ? (
                <div className="absolute inset-0 p-3 bg-brand-ivory">
                  <OptimizedImage
                    src={heroPreview || existingHeroUrl || ''}
                    alt="Hero preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Upload size={18} className="text-brand-ivory" />
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-brand-charcoal/45">
                  <Upload size={20} className="mx-auto text-brand-gold/60" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium block">Drag or Click to upload Hero</span>
                  <span className="text-[9px] block">JPEG or PNG format</span>
                </div>
              )}
            </div>

            <input
              type="file"
              ref={heroInputRef}
              onChange={handleHeroSelect}
              accept="image/*"
              className="hidden"
            />
          </div>

        </div>

        {/* 3. MULTIPLE GALLERY IMAGES SECTION */}
        <div className="bg-brand-ivory p-6 md:p-8 border border-brand-charcoal/5 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-charcoal/5 pb-4 gap-4">
            <div>
              <span className="text-[8px] uppercase tracking-widest text-brand-gold font-mono block mb-1">Gallery Collection</span>
              <h4 className="font-serif text-lg uppercase text-brand-charcoal font-medium">Stories Photos</h4>
            </div>

            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-[10px] uppercase tracking-[0.2em] px-5 py-3 font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Upload size={12} />
              Add Multiple Images
            </button>

            <input
              type="file"
              ref={galleryInputRef}
              onChange={(e) => handleGallerySelect(e.target.files)}
              accept="image/*"
              multiple
              className="hidden"
            />
          </div>

          {/* Drag and drop zone helper text */}
          <div className="text-center py-6 border border-dashed border-brand-charcoal/10 bg-brand-beige/10 flex flex-col items-center justify-center gap-2">
            <p className="text-[11px] text-brand-charcoal/50 font-light">
              Tip: Reorder uploaded photos by **dragging and dropping** cards. Categorize images to coordinate visitor filters.
            </p>
          </div>

          {/* Grid list of images */}
          {images.length === 0 ? (
            <div className="text-center py-20 text-brand-charcoal/40 text-xs tracking-wider">
              No photos have been added to this gallery story collection.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {images.map((img, index) => (
                <div
                  key={img.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`
                    bg-brand-beige border border-brand-charcoal/5 p-3 relative space-y-3 shadow-sm select-none
                    ${draggedIndex === index ? 'opacity-40 border-brand-gold border-2' : ''}
                  `}
                >
                  
                  {/* Photo aspect wrap */}
                  <div className="aspect-[3/4] overflow-hidden bg-brand-charcoal/5 relative group">
                    <OptimizedImage
                      src={img.previewUrl}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Drag indicator icon */}
                    <div className="absolute top-2 left-2 z-10 p-1.5 bg-brand-charcoal/50 text-brand-ivory cursor-move">
                      <Move size={10} />
                    </div>

                    {/* Delete item button */}
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      className="absolute top-2 right-2 z-10 p-1.5 bg-red-600/90 text-brand-ivory hover:bg-red-600 transition-colors cursor-pointer shadow-md"
                      title="Remove image"
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>

                  {/* Ordering tag */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-brand-charcoal/40">
                    <span>Index #{index + 1}</span>
                    <span className="uppercase">{img.aspectRatio}</span>
                  </div>

                  {/* Input settings */}
                  <div className="space-y-2 pt-1 border-t border-brand-charcoal/5">
                    {/* Category */}
                    <div>
                      <label className="text-[7.5px] uppercase tracking-widest text-brand-charcoal/40 block mb-1">Category</label>
                      <select
                        value={img.categories[0] || 'couple'}
                        onChange={(e) => updateImageCategory(img.id, e.target.value as PhotoCategory)}
                        className="w-full text-[10px] bg-brand-ivory border border-brand-charcoal/10 px-1 py-0.5 rounded-none font-medium cursor-pointer"
                      >
                        <option value="all">All</option>
                        <option value="bride">Bride</option>
                        <option value="groom">Groom</option>
                        <option value="couple">Couple</option>
                        <option value="decor">Decor</option>
                        <option value="ceremony">Ceremony</option>
                        <option value="portraits">Portraits</option>
                        <option value="candid">Candid</option>
                        <option value="family">Family</option>
                        <option value="details">Details</option>
                      </select>
                    </div>

                    {/* Alt label */}
                    <div>
                      <label className="text-[7.5px] uppercase tracking-widest text-brand-charcoal/40 block mb-1">Alt Caption</label>
                      <input
                        type="text"
                        value={img.alt}
                        onChange={(e) => updateImageAlt(img.id, e.target.value)}
                        placeholder="Image description..."
                        className="w-full text-[10px] bg-brand-ivory border border-brand-charcoal/10 px-1 py-0.5 rounded-none focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4. SUBMIT / SAVE SECTION */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-brand-ivory p-6 border border-brand-charcoal/5 shadow-sm">
          {/* Status options */}
          <div className="flex items-center gap-6">
            <span className="text-xs uppercase tracking-widest text-brand-charcoal/40 font-mono font-semibold">Publish Settings:</span>
            
            <label className="flex items-center gap-2.5 text-xs text-brand-charcoal font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 border-brand-charcoal accent-brand-gold cursor-pointer"
              />
              Publish dynamically on visitor Portfolio catalog immediately
            </label>
          </div>

          <div className="flex gap-4 w-full sm:w-auto">
            <Link
              to="/admin/portfolio"
              className="flex-grow sm:flex-grow-0 border border-brand-charcoal/20 hover:border-brand-charcoal text-brand-charcoal text-xs uppercase tracking-[0.25em] px-8 py-4 font-medium transition-all text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-grow sm:flex-grow-0 bg-brand-charcoal hover:bg-brand-dark-gray text-brand-ivory text-xs uppercase tracking-[0.25em] px-10 py-4 font-medium transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Check size={14} />
              {isEditMode ? 'Save Collection' : 'Publish Story'}
            </button>
          </div>
        </div>

      </form>
    </AdminLayout>
  );
}
