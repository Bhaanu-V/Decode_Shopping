export interface Category {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  coverImage: string;
  accentTag: string;
  featured?: boolean;
}

export interface Product {
  id: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  description: string;
  images: string[];
  customizationDetails: string[];
  occasionTags: string[];
  styleTag: string;
  featured?: boolean;
  priceNote?: string;
}

export interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  recommendedCategories: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hampers' | 'Florals' | 'Personalized' | 'Celebrations' | 'Decor';
  image: string;
  aspect: 'portrait' | 'square' | 'landscape';
  caption: string;
}

export interface ReelHighlight {
  id: string;
  title: string;
  duration: string;
  tag: string;
  coverImage: string;
  description: string;
}
