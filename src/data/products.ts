import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'prod-blush-signature',
    name: 'The Blush Ribbon Keepsake Box',
    categorySlug: 'luxury-gift-hampers',
    categoryName: 'Luxury Gift Hampers',
    description:
      'Our signature satin-lined blush keepsake box curated with an aromatic candle, artisan confections, preserved rose accents, and a wax-sealed greeting card.',
    images: ['/images/hero-gift-box-1.jpg', '/images/brand-story.jpg', '/images/chocolate-gift.jpg'],
    customizationDetails: [
      'Choice of recipient monogram tag',
      'Hand-written calligraphy message card',
      'Custom ribbon shade: Champagne Gold or Rose Gold',
    ],
    occasionTags: ['Birthday', 'Anniversary', 'Surprise'],
    styleTag: 'Romantic Luxury',
    featured: true,
  },
  {
    id: 'prod-velvet-anniversary',
    name: 'Velvet Rose Anniversary Suite',
    categorySlug: 'anniversary-gifts',
    categoryName: 'Anniversary Gifts',
    description:
      'A deeply romantic presentation dressed in soft rose velvet and double-faced champagne satin, paired with keepsake fragrance and floral accents.',
    images: ['/images/hero-gift-box-2.jpg', '/images/flower-bouquet.jpg'],
    customizationDetails: [
      'Milestone year embossed keepsake card',
      'Optional preserved rose accent',
      'Custom scent profile selection',
    ],
    occasionTags: ['Anniversary', "Valentine's Day"],
    styleTag: 'Romantic Classic',
    featured: true,
  },
  {
    id: 'prod-ivory-birthday',
    name: 'Champagne Sparkle Birthday Edit',
    categorySlug: 'birthday-gifts',
    categoryName: 'Birthday Gifts',
    description:
      'Designed to feel like unwrapping pure celebration—layered tissue reveals, celebratory treats, and a keepsake box made to treasure long after the party.',
    images: ['/images/hero-gift-box-1.jpg', '/images/chocolate-gift.jpg', '/images/hero-gift-box-3.jpg'],
    customizationDetails: [
      'Personalized name sleeve on outer box',
      'Choice of sweet or self-care pairing',
      'Custom shimmer ribbon finish',
    ],
    occasionTags: ['Birthday', 'Surprise'],
    styleTag: 'Joyful Editorial',
    featured: true,
  },
  {
    id: 'prod-wax-seal-personal',
    name: 'Monogram & Wax Seal Keepsake Box',
    categorySlug: 'personalized-gifts',
    categoryName: 'Personalized Gifts',
    description:
      'An intimate, custom-built gift box centered around personalization—featuring bespoke stationery, a hand-stamped gold wax seal, and tailored keepsake items.',
    images: ['/images/brand-story.jpg', '/images/hero-gift-box-2.jpg'],
    customizationDetails: [
      'Initial or full name gold-foil detail',
      'Bespoke letterpress sentiment card',
      'Curated interior palette',
    ],
    occasionTags: ['Birthday', 'Anniversary', 'Wedding'],
    styleTag: 'Bespoke Keepsake',
    featured: true,
  },
  {
    id: 'prod-garden-rose-bouquet',
    name: 'Blush Garden Rose & Ivory Wrap',
    categorySlug: 'flower-bouquets',
    categoryName: 'Flower Bouquets',
    description:
      'Soft blush roses and cream petals arranged with airy foliage, cradled in textured ivory paper and bound with a lustrous champagne-gold bow.',
    images: ['/images/flower-bouquet.jpg', '/images/hero-gift-box-2.jpg'],
    customizationDetails: [
      'Fresh seasonal or long-lasting preserved option',
      'Satin ribbon message tag',
      'Pairable with chocolate or candle box',
    ],
    occasionTags: ['Anniversary', "Valentine's Day", 'Birthday'],
    styleTag: 'Botanical Elegance',
    featured: true,
  },
  {
    id: 'prod-gold-truffle-atelier',
    name: 'Artisan Gold-Dusted Truffle Box',
    categorySlug: 'chocolate-gifts',
    categoryName: 'Chocolate Gifts',
    description:
      'Velvety assorted pralines and truffles presented in a blush-and-gold presentation tray, ready to sweeten milestones and spontaneous surprises alike.',
    images: ['/images/chocolate-gift.jpg', '/images/hero-gift-box-1.jpg'],
    customizationDetails: [
      'Assorted dark, milk, or nutty selection',
      'Custom occasion sleeve',
      'Personal gift note enclosed',
    ],
    occasionTags: ['Birthday', 'Festivals', 'Surprise'],
    styleTag: 'Gourmet Indulgence',
    featured: true,
  },
  {
    id: 'prod-pearl-wedding-trunk',
    name: 'Ivory & Blush Wedding Keepsake',
    categorySlug: 'wedding-gifts',
    categoryName: 'Wedding Gifts',
    description:
      'A graceful celebration hamper dressed in warm ivory and blush silk—crafted for couple milestones, bridal showers, and trousseau gifting.',
    images: ['/images/hero-gift-box-2.jpg', '/images/hero-gift-box-3.jpg'],
    customizationDetails: [
      'Couple initials tag',
      'Coordinated bridesmaid or family sets available',
      'Custom silk ribbon trim',
    ],
    occasionTags: ['Wedding', 'Anniversary'],
    styleTag: 'Heirloom Grace',
  },
  {
    id: 'prod-layered-surprise-tower',
    name: 'The Grand Reveal Surprise Stack',
    categorySlug: 'surprise-gifts',
    categoryName: 'Surprise Gifts',
    description:
      'A dramatic tiered duo of blush and ivory gift boxes tied with champagne satin, inviting layer-by-layer discovery for unforgettable moments.',
    images: ['/images/hero-gift-box-3.jpg', '/images/hero-gift-box-1.jpg'],
    customizationDetails: [
      'Multi-tier reveal sequencing',
      'Hidden keepsake envelope on top tier',
      'Tailored theme curation',
    ],
    occasionTags: ['Birthday', 'Surprise', "Valentine's Day"],
    styleTag: 'Dramatic Reveal',
  },
  {
    id: 'prod-pastel-welcome-baby',
    name: 'Little Star Pastel Welcome Box',
    categorySlug: 'baby-shower-gifts',
    categoryName: 'Baby Shower Gifts',
    description:
      'Tender pastel blush and ivory curation with gentle keepsakes and delicate floral touches to celebrate new parents and little ones.',
    images: ['/images/flower-bouquet.jpg', '/images/brand-story.jpg'],
    customizationDetails: [
      'Neutral, blush, or ivory palette option',
      'Baby name or welcome card calligraphy',
      'Gentle keepsake wrapping',
    ],
    occasionTags: ['Baby Shower'],
    styleTag: 'Tender Pastel',
  },
  {
    id: 'prod-boutique-return-favors',
    name: 'Artisanal Celebration Return Favors',
    categorySlug: 'return-gifts',
    categoryName: 'Return Gifts',
    description:
      'Thoughtfully matched mini gift boxes adorned with wax seals and satin bows so every guest leaves with a tangible memory of your celebration.',
    images: ['/images/brand-story.jpg', '/images/chocolate-gift.jpg'],
    customizationDetails: [
      'Coordinated event color palette',
      'Custom thank-you tags for guests',
      'Scalable batch curation on enquiry',
    ],
    occasionTags: ['Wedding', 'Baby Shower', 'Birthday', 'Festivals'],
    styleTag: 'Coordinated Charm',
  },
  {
    id: 'prod-burgundy-festive-hamper',
    name: 'Champagne & Gold Festive Luminary',
    categorySlug: 'festive-gifts',
    categoryName: 'Festive Gifts',
    description:
      'Warm cream and blush gift boxes finished with radiant champagne-gold ribbons—bringing warmth and luxury to festive traditions.',
    images: ['/images/chocolate-gift.jpg', '/images/hero-gift-box-3.jpg'],
    customizationDetails: [
      'Festive greeting sleeve',
      'Custom gourmet and decor mix',
      'Group & family gifting options',
    ],
    occasionTags: ['Festivals', 'Housewarming'],
    styleTag: 'Radiant Heritage',
  },
  {
    id: 'prod-sculptural-ceramic-decor',
    name: 'Rose & Ivory Console Decor Set',
    categorySlug: 'home-decor',
    categoryName: 'Home Decor',
    description:
      'Hand-selected sculptural accents paired with dried blush botanicals and warm decorative details for effortless interior styling.',
    images: ['/images/brand-story.jpg', '/images/flower-bouquet.jpg'],
    customizationDetails: [
      'Botanical and ceramic color pairing',
      'Gift-wrapped presentation ready for housewarming',
      'Care & styling card included',
    ],
    occasionTags: ['Housewarming', 'Wedding'],
    styleTag: 'Warm Minimalism',
  },
  {
    id: 'prod-brass-accent-trio',
    name: 'Champagne Ribbon & Accent Trio',
    categorySlug: 'decorative-accessories',
    categoryName: 'Decorative Accessories',
    description:
      'Refined tabletop decorative accessories in warm gold and muted blush tones that elevate coffee tables, vanities, and dining consoles.',
    images: ['/images/hero-gift-box-1.jpg', '/images/brand-story.jpg'],
    customizationDetails: [
      'Curated piece combinations',
      'Luxury gift box presentation',
      'Optional housewarming card',
    ],
    occasionTags: ['Housewarming', 'Festivals'],
    styleTag: 'Refined Accents',
  },
  {
    id: 'prod-executive-burgundy-suite',
    name: 'Executive Appreciation Gift Suite',
    categorySlug: 'corporate-gifts',
    categoryName: 'Corporate Gifts',
    description:
      'Sophisticated ivory and blush presentation boxes tailored for client milestones, leadership welcomes, and seasonal corporate gratitude.',
    images: ['/images/hero-gift-box-3.jpg', '/images/chocolate-gift.jpg'],
    customizationDetails: [
      'Subtle brand card & ribbon customization',
      'Curated executive desk & gourmet pairings',
      'Bespoke multi-recipient coordination',
    ],
    occasionTags: ['Corporate Celebrations', 'Festivals'],
    styleTag: 'Executive Poise',
  },
];
