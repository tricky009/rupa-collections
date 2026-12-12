export type CollectionCategory =
  | 'All'
  | 'Designer Blouses'
  | 'Bridal Blouses'
  | 'Maggam Work'
  | 'Embroidery Designs'
  | 'Traditional Wear'
  | 'Party Wear'
  | "Women's Fashion Collections";

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<CollectionCategory, 'All'>;
  description: string;
  image: string;
  /** Optional subtle visual framing hint if sharing photography across sample items */
  imagePosition?: string;
  tag?: string;
  fabric?: string;
}

export interface EmbroideryShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Sparkles' | 'ShieldCheck' | 'Tag' | 'HeartHandshake' | 'Scissors' | 'Palette';
}

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
  rating: number;
}

export type GalleryCategory =
  | 'All'
  | 'Bridal Designs'
  | 'Blouse Collections'
  | 'Embroidery Work'
  | 'Traditional Collections'
  | 'Boutique Designs';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  /**
   * Path to image inside `/public/images/...`.
   * Replace with actual shop photography anytime (e.g., `/images/gallery/shop-photo-1.jpg`).
   */
  image?: string;
  imagePosition?: string;
  /**
   * When true or when `image` is omitted, renders an artistic boutique placeholder frame
   * ready for the business owner to replace with actual shop photographs.
   */
  isOwnerPlaceholder?: boolean;
  placeholderSlotHint?: string;
}
