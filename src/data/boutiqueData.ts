import type {
  CollectionCategory,
  EmbroideryShowcaseItem,
  GalleryCategory,
  GalleryItem,
  ProductItem,
  ReviewItem,
  WhyChooseUsItem,
} from '../types/boutique';

/**
 * ============================================================================
 * RUPA COLLECTIONS – EDITABLE BOUTIQUE DATA
 * ============================================================================
 * Edit this file to update business details, products, embroidery showcases,
 * and gallery photographs. Images are stored in `public/images/`.
 */

export const BUSINESS_INFO = {
  brandName: 'RUPA COLLECTIONS',
  fullTitle: 'RUPA COLLECTIONS – Computer Embroidery Works',
  tagline: 'Elegance in Every Stitch',
  category: "Women's Clothing Store & Computer Embroidery Works",
  address: 'Mallavarapu, Karri Vari Veedhi, Anakapalli, Andhra Pradesh 531001, India',
  shortAddress: 'Mallavarapu, Karri Vari Veedhi, Anakapalli, Andhra Pradesh 531001.',
  phoneDisplay: '+91 89784 58377',
  phoneHref: 'tel:+918978458377',
  whatsappNumber: '918978458377',
  whatsappDefaultMessage:
    'Hello Rupa Collections, I would like to enquire about your collections and embroidery designs.',
  websiteDisplay: 'rupacollections.in',
  websiteUrl: 'https://rupacollections.in',
  instagramHandle: '@rupacollections.in',
  instagramUrl: 'https://instagram.com/', // Replace with official Instagram profile URL
  googleRating: '5.0/5',
  googleReviewCount: 19,
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=RUPA+COLLECTIONS+Mallavarapu+Karri+Vari+Veedhi+Anakapalli+Andhra+Pradesh+531001',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Mallavarapu,+Karri+Vari+Veedhi,+Anakapalli,+Andhra+Pradesh+531001&output=embed',
};

export function createWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? BUSINESS_INFO.whatsappDefaultMessage;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Embroidery Works', href: '#embroidery-works' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  'All',
  'Designer Blouses',
  'Bridal Blouses',
  'Maggam Work',
  'Embroidery Designs',
  'Traditional Wear',
  'Party Wear',
  "Women's Fashion Collections",
];

/**
 * Sample Boutique Products
 * ------------------------
 * Easily add, edit, or reorder products here. Replace `image` paths with your
 * own boutique photographs placed inside `public/images/`.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'db-01',
    name: 'Gulab Zari Scallop Blouse',
    category: 'Designer Blouses',
    tag: 'Signature Piece',
    fabric: 'Pure Mulberry Raw Silk',
    description:
      'Soft blush pink silk blouse finished with delicate champagne gold floral vines and hand-beaded pearl scalloped edges.',
    image: 'images/designer-blouse.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'db-02',
    name: 'Chandni Pastel Temple Blouse',
    category: 'Designer Blouses',
    tag: 'Custom Tailored',
    fabric: 'Tissue Silk Blend',
    description:
      'Elegant boat-neck designer saree blouse featuring crisp motif borders and custom back-tie detailing for festive occasions.',
    image: 'images/hero-boutique.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'bb-01',
    name: 'Padmavati Bridal Lotus Blouse',
    category: 'Bridal Blouses',
    tag: 'Bridal Exclusive',
    fabric: 'Kanjivaram Bridal Silk',
    description:
      'Opulent rose-blush bridal blouse adorned with antique gold zari lotus motifs, pearl clusters, and handcrafted silk tassels.',
    image: 'images/bridal-blouse.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'bb-02',
    name: 'Maharani Muhurtham Blouse',
    category: 'Bridal Blouses',
    tag: 'Made to Order',
    fabric: 'Heavy Raw Silk',
    description:
      'Richly detailed wedding blouse combining precision computer embroidery bases with heritage bridal sleeve artistry.',
    image: 'images/maggam-work.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'mw-01',
    name: 'Kundan & Pearl Maggam Sleeve',
    category: 'Maggam Work',
    tag: 'Artisan Crafted',
    fabric: 'Rose-Blush Silk',
    description:
      'Intricate hand-worked zardosi, cutdana, and pearl Maggam embroidery crafted to complement Kanjivaram and Banarasi sarees.',
    image: 'images/maggam-work.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'mw-02',
    name: 'Royal Paisley Zardosi Blouse',
    category: 'Maggam Work',
    tag: 'Bridal Favorite',
    fabric: 'Soft Crushed Silk',
    description:
      'Luminous gold threadwork intertwined with delicate stone accents along the elbow sleeves and deep bridal neckline.',
    image: 'images/bridal-blouse.jpg',
    imagePosition: 'object-bottom',
  },
  {
    id: 'ed-01',
    name: 'Heritage Peacock Computer Motif',
    category: 'Embroidery Designs',
    tag: 'High-Density Stitch',
    fabric: 'Custom Saree Blouse Piece',
    description:
      'Multi-needle precision computer embroidery in metallic champagne gold and blush silk threads with spotless back finishing.',
    image: 'images/computer-embroidery.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'ed-02',
    name: 'Botanical Vine Border Pattern',
    category: 'Embroidery Designs',
    tag: 'Custom Colors',
    fabric: 'Raw Silk / Cotton Silk',
    description:
      'Customizable floral vine and jaal embroidery patterns tailored accurately to match your saree pallu and border.',
    image: 'images/designer-blouse.jpg',
    imagePosition: 'object-bottom',
  },
  {
    id: 'tw-01',
    name: 'Noor Blush Silk Saree Ensemble',
    category: 'Traditional Wear',
    tag: 'Festive Classic',
    fabric: 'Handloom Silk Blend',
    description:
      'Graceful traditional saree paired with a richly embroidered champagne gold blouse for weddings, pujas, and family celebrations.',
    image: 'images/hero-boutique.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'tw-02',
    name: 'Kalyani Zari Border Ensemble',
    category: 'Traditional Wear',
    tag: 'Boutique Curated',
    fabric: 'Soft Silk & Zari',
    description:
      'Timeless South Indian traditional drape matched with bespoke blouse styling and fine threadwork finishing.',
    image: 'images/bridal-blouse.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'pw-01',
    name: 'Aanya Champagne Anarkali Set',
    category: 'Party Wear',
    tag: 'Evening Grace',
    fabric: 'Georgette & Organza',
    description:
      'Floor-length blush pink embroidered Anarkali styled with a scalloped sheer organza dupatta for receptions and sangeets.',
    image: 'images/party-wear.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'pw-02',
    name: 'Suhani Embroidered Festive Gown',
    category: 'Party Wear',
    tag: 'Limited Collection',
    fabric: 'Silk Organza',
    description:
      'Airy festive silhouette detailed with champagne shimmer motifs and tailored bodice comfort.',
    image: 'images/party-wear.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'wf-01',
    name: 'Rupa Signature Ethnic Edit',
    category: "Women's Fashion Collections",
    tag: 'New Arrival',
    fabric: 'Assorted Luxury Silks',
    description:
      'Curated everyday-to-occasion women’s fashion combining flattering silhouettes, rich textures, and boutique detailing.',
    image: 'images/hero-boutique.jpg',
    imagePosition: 'object-right',
  },
  {
    id: 'wf-02',
    name: 'Pastel Couture Blouse & Dupatta Set',
    category: "Women's Fashion Collections",
    tag: 'Boutique Special',
    fabric: 'Pure Silk & Organza',
    description:
      'Coordinated pastel ethnic separates with subtle metallic thread accents, curated for effortless modern grace.',
    image: 'images/designer-blouse.jpg',
    imagePosition: 'object-top',
  },
];

export const EMBROIDERY_SHOWCASE: EmbroideryShowcaseItem[] = [
  {
    id: 'comp-embroidery',
    title: 'Computer Embroidery Designs',
    subtitle: 'High-Precision Multi-Needle Artistry',
    description:
      'Uniform stitch density, balanced tension, and vibrant metallic zari or silk-thread palettes customized for sarees, kurtis, and lehengas.',
    highlights: ['Clean zero-pucker finish', 'Metallic & silk thread matching', 'Fast turnaround'],
    image: 'images/computer-embroidery.jpg',
  },
  {
    id: 'blouse-embroidery',
    title: 'Blouse Embroidery',
    subtitle: 'Necklines, Sleeves & Back Motifs',
    description:
      'Thoughtfully mapped necklines, elbow sleeves, and decorative back motifs designed to elevate both daily silk sarees and festive drapes.',
    highlights: ['Boat neck, deep V & pot-neck layouts', 'Scalloped & cutwork borders', 'Exact saree color match'],
    image: 'images/designer-blouse.jpg',
  },
  {
    id: 'bridal-embroidery',
    title: 'Bridal Embroidery',
    subtitle: 'Heirloom Wedding Craftsmanship',
    description:
      'Grand bridal storytelling featuring lotus, peacock, temple, and floral jaal motifs paired seamlessly with Maggam, pearl, and stone accents.',
    highlights: ['Custom bridal motifs & initials', 'Maggam + computer hybrid work', 'Rich zari luster'],
    image: 'images/bridal-blouse.jpg',
  },
  {
    id: 'custom-patterns',
    title: 'Customized Embroidery Patterns & Finishing',
    subtitle: 'Tailored to Your Fabric & Vision',
    description:
      'Bring your saree, reference inspiration, or occasion theme—we digitize and refine custom patterns with meticulous lining, piping, and finishing.',
    highlights: ['Pattern customization', 'Premium lining & neat seam finishing', 'Personal design consultation'],
    image: 'images/maggam-work.jpg',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'collections',
    title: 'Beautiful collections and designs',
    description:
      'Thoughtfully curated ethnic wear, bridal blouses, and contemporary embroidery motifs suited for every celebration.',
    iconName: 'Sparkles',
  },
  {
    id: 'materials',
    title: 'Quality materials',
    description:
      'Fine silks, lustrous zari threads, pearls, and breathable linings selected for lasting comfort and sheen.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'prices',
    title: 'Reasonable prices',
    description:
      'Transparent, accessible boutique pricing across both ready collections and custom computer embroidery orders.',
    iconName: 'Tag',
  },
  {
    id: 'service',
    title: 'Friendly customer service',
    description:
      'Warm, unhurried personal attention in Anakapalli to help you pick colors, patterns, and comfortable fits.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'finishing',
    title: 'Attention to detail and finishing',
    description:
      'Crisp stitch alignment, clean back-side threadwork, neat piping, and tailored drape checks on every piece.',
    iconName: 'Scissors',
  },
  {
    id: 'custom',
    title: 'Customized design enquiries',
    description:
      'Bespoke motif placement, thread color matching to your saree, and dedicated WhatsApp design consultations.',
    iconName: 'Palette',
  },
];

/**
 * Verified Customer Reviews (Strictly matching provided Google review highlights)
 */
export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'Nice collection, reasonable price, friendly staff.',
    source: 'Google Review Highlight',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote: 'Very nice service and plenty of options and models.',
    source: 'Google Review Highlight',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote: 'Unbelievable collections and designs. Great services.',
    source: 'Google Review Highlight',
    rating: 5,
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Bridal Designs',
  'Blouse Collections',
  'Embroidery Work',
  'Traditional Collections',
  'Boutique Designs',
];

/**
 * Boutique Gallery Items
 * ----------------------
 * Includes boutique showcase images alongside dedicated owner photo slots
 * (`isOwnerPlaceholder: true`) so you can easily swap in real shop photos.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Rose-Blush Bridal Zari Blouse',
    category: 'Bridal Designs',
    caption: 'Lotus and floral vine bridal embroidery finished with pearl latkans.',
    image: 'images/bridal-blouse.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-2',
    title: 'Bridal Studio Fitting Showcase',
    category: 'Bridal Designs',
    caption: 'Replace with your latest bridal blouse or bride order photograph.',
    isOwnerPlaceholder: true,
    placeholderSlotHint: 'public/images/gallery/bridal-shop-01.jpg',
  },
  {
    id: 'gal-3',
    title: 'Champagne Gold Scallop Silk Blouse',
    category: 'Blouse Collections',
    caption: 'Soft blush raw silk with neat pearl-edged floral embroidery.',
    image: 'images/designer-blouse.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Custom Saree Blouse Wall Display',
    category: 'Blouse Collections',
    caption: 'Replace with an actual boutique rack or blouse model display photo.',
    isOwnerPlaceholder: true,
    placeholderSlotHint: 'public/images/gallery/blouse-display-01.jpg',
  },
  {
    id: 'gal-5',
    title: 'Precision Multi-Needle Embroidery',
    category: 'Embroidery Work',
    caption: 'Fine metallic champagne gold threadwork stitched on ivory silk.',
    image: 'images/computer-embroidery.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'Handcrafted Maggam Sleeve Detailing',
    category: 'Embroidery Work',
    caption: 'Cutdana, pearl beads, and antique zari motifs on bridal sleeves.',
    image: 'images/maggam-work.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-7',
    title: 'Heritage Silk Saree & Blouse Edit',
    category: 'Traditional Collections',
    caption: 'Blush silk saree paired with richly embroidered champagne gold blouse.',
    image: 'images/hero-boutique.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-8',
    title: 'Festive Silk & Pattu Collection',
    category: 'Traditional Collections',
    caption: 'Replace with your in-store traditional saree & pattu blouse photos.',
    isOwnerPlaceholder: true,
    placeholderSlotHint: 'public/images/gallery/traditional-shop-01.jpg',
  },
  {
    id: 'gal-9',
    title: 'Festive Organza Anarkali Ensemble',
    category: 'Boutique Designs',
    caption: 'Embroidered blush pink Anarkali with scalloped sheer dupatta.',
    image: 'images/party-wear.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-10',
    title: 'Rupa Collections Storefront & Interior',
    category: 'Boutique Designs',
    caption: 'Replace with your Anakapalli boutique interior and storefront photograph.',
    isOwnerPlaceholder: true,
    placeholderSlotHint: 'public/images/gallery/boutique-interior-01.jpg',
  },
];
