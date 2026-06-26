export type PhotoCategory =
  | 'bride'
  | 'groom'
  | 'couple'
  | 'decor'
  | 'portraits'
  | 'family'
  | 'ceremony'
  | 'candid'
  | 'details';

export interface ImageItem {
  id: string;
  src: string;
  alt: string;
  categories: PhotoCategory[];
  aspectRatio: 'portrait' | 'landscape' | 'square' | 'tall';
  caption?: string;
}

export interface GalleryStory {
  id: string;
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  coverImage: string;
  heroImage: string;
  photographerName: string;
  categories: PhotoCategory[];
  images: ImageItem[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export interface PhotographerProfile {
  name: string;
  role: string;
  specialization: string;
  bio: string;
  extendedBio: string;
  portraitUrl: string;
  availability: string;
  instagram: string;
  instagramUrl?: string;
  email: string;
  phone: string;
  phones?: string[];
  facebook?: string;
  facebookUrl?: string;
  youtube?: string;
  youtubeUrl?: string;
  address?: string;
  addressLink?: string;
}
