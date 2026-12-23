import heroFallback from "../assets/hero.png";

export type CategoryKey =
  | "All"
  | "New Launch"
  | "Men"
  | "Women"
  | "Kids"
  | "Lookbook"
  | "Winter Wear";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<CategoryKey, "All">;
  priceInr: number;
  tag: string;
  imageUrl: string;
  fallbackUrl: string;
  gallery?: string[];
  colors?: ProductColor[];
}

export const CATEGORY_ORDER: Exclude<CategoryKey, "All">[] = [
  "New Launch",
  "Men",
  "Women",
  "Kids",
  "Lookbook",
  "Winter Wear",
];

export const CATEGORY_META: Record<
  Exclude<CategoryKey, "All">,
  { title: string; subtitle: string; coverUrl: string }
> = {
  "New Launch": {
    title: "New Launch",
    subtitle: "Fresh drops & flagship silhouettes",
    coverUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80",
  },
  Men: {
    title: "Men",
    subtitle: "Tailored essentials & bandhgalas",
    coverUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80",
  },
  Women: {
    title: "Women",
    subtitle: "Modern silhouettes & zari drapes",
    coverUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80",
  },
  Kids: {
    title: "Kids",
    subtitle: "Soft, playful festive staples",
    coverUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=80",
  },
  Lookbook: {
    title: "Lookbook",
    subtitle: "The season in editorial frames",
    coverUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=80",
  },
  "Winter Wear": {
    title: "Winter Wear",
    subtitle: "Puffer jackets, bikers & fleece hoodies",
    coverUrl: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1000&q=80",
  },
};

export const DEFAULT_COLORS: ProductColor[] = [
  { name: "Warm Ivory", hex: "#F2EFE9" },
  { name: "Obsidian Black", hex: "#141517" },
  { name: "Atelier Copper", hex: "#B87A4B" },
  { name: "Sandstone Beige", hex: "#C8B8A2" },
];

const IMG = {
  suitBlue: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
  menOvershirt: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
  menBlazer: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  menShirt: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
  menCoat: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80",
  menCasual: "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80",

  womenKurta: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
  womenCoord: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  womenTrench: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  womenDress: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
  womenBlazer: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=900&q=80",
  womenSilk: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",

  kidsFestive: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80",
  kidsDungaree: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=900&q=80",
  kidsKurta: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=900&q=80",
  kidsSet: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=80",
  kidsJacket: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80",
  kidsCasual: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80",

  lookCapsule: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
  lookStudio: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
  lookNoir: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80",
  lookEditorial: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
  lookRunway: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
  lookMonochrome: "https://images.unsplash.com/photo-1509319117193-57751513834c?auto=format&fit=crop&w=900&q=80",

  winterPuffer: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80",
  winterHoodie: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  winterBiker: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
  winterFleece: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80",
  winterParka: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
  winterBomber: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80",
};

export const PRODUCTS: ProductItem[] = [
  // New Launch (6)
  { id: "v-nl-01", name: "Flagship Linen Co-ord", category: "New Launch", priceInr: 19900, tag: "NEW", imageUrl: IMG.lookCapsule, fallbackUrl: heroFallback, gallery: [IMG.lookCapsule, IMG.lookStudio], colors: DEFAULT_COLORS },
  { id: "v-nl-02", name: "Edition 05 Silk Blazer", category: "New Launch", priceInr: 24500, tag: "NEW", imageUrl: IMG.menBlazer, fallbackUrl: heroFallback, gallery: [IMG.menBlazer, IMG.suitBlue], colors: DEFAULT_COLORS },
  { id: "v-nl-03", name: "Studio Draped Gown", category: "New Launch", priceInr: 27900, tag: "DROP", imageUrl: IMG.lookNoir, fallbackUrl: heroFallback, gallery: [IMG.lookNoir, IMG.womenTrench], colors: DEFAULT_COLORS },
  { id: "v-nl-04", name: "Atelier Copper Kurta", category: "New Launch", priceInr: 21400, tag: "NEW", imageUrl: IMG.womenKurta, fallbackUrl: heroFallback, gallery: [IMG.womenKurta, IMG.womenSilk], colors: DEFAULT_COLORS },
  { id: "v-nl-05", name: "Alpine Puffer Capsule", category: "New Launch", priceInr: 13900, tag: "WINTER", imageUrl: IMG.winterPuffer, fallbackUrl: heroFallback, gallery: [IMG.winterPuffer, IMG.winterHoodie], colors: DEFAULT_COLORS },
  { id: "v-nl-06", name: "Monochrome Trench Edit", category: "New Launch", priceInr: 25800, tag: "LIMITED", imageUrl: IMG.lookMonochrome, fallbackUrl: heroFallback, gallery: [IMG.lookMonochrome, IMG.lookRunway], colors: DEFAULT_COLORS },

  // Men (6)
  { id: "v-m-01", name: "Ahmedabad Linen Bandhgala", category: "Men", priceInr: 18500, tag: "TAILORED", imageUrl: IMG.suitBlue, fallbackUrl: heroFallback, gallery: [IMG.suitBlue, IMG.menBlazer], colors: DEFAULT_COLORS },
  { id: "v-m-02", name: "Obsidian Silk Overshirt", category: "Men", priceInr: 12900, tag: "FLAGSHIP", imageUrl: IMG.menOvershirt, fallbackUrl: heroFallback, gallery: [IMG.menOvershirt, IMG.menShirt], colors: DEFAULT_COLORS },
  { id: "v-m-03", name: "Sandstone Structured Blazer", category: "Men", priceInr: 16200, tag: "NEW", imageUrl: IMG.menBlazer, fallbackUrl: heroFallback, gallery: [IMG.menBlazer, IMG.suitBlue], colors: DEFAULT_COLORS },
  { id: "v-m-04", name: "Heritage Poplin Shirt", category: "Men", priceInr: 7900, tag: "ESSENTIAL", imageUrl: IMG.menShirt, fallbackUrl: heroFallback, gallery: [IMG.menShirt, IMG.menCasual], colors: DEFAULT_COLORS },
  { id: "v-m-05", name: "Camel Overcoat Studio", category: "Men", priceInr: 22900, tag: "ATELIER", imageUrl: IMG.menCoat, fallbackUrl: heroFallback, gallery: [IMG.menCoat, IMG.winterBomber], colors: DEFAULT_COLORS },
  { id: "v-m-06", name: "Urban Knit Set", category: "Men", priceInr: 9800, tag: "NEW", imageUrl: IMG.menCasual, fallbackUrl: heroFallback, gallery: [IMG.menCasual, IMG.menOvershirt], colors: DEFAULT_COLORS },

  // Women (6)
  { id: "v-w-01", name: "Copper Zari Drape Kurta", category: "Women", priceInr: 22400, tag: "ATELIER", imageUrl: IMG.womenKurta, fallbackUrl: heroFallback, gallery: [IMG.womenKurta, IMG.womenSilk], colors: DEFAULT_COLORS },
  { id: "v-w-02", name: "Ivory Crepe Co-ord Set", category: "Women", priceInr: 14600, tag: "NEW", imageUrl: IMG.womenCoord, fallbackUrl: heroFallback, gallery: [IMG.womenCoord, IMG.womenDress], colors: DEFAULT_COLORS },
  { id: "v-w-03", name: "Evening Silk Trench Coat", category: "Women", priceInr: 19800, tag: "SIGNATURE", imageUrl: IMG.womenTrench, fallbackUrl: heroFallback, gallery: [IMG.womenTrench, IMG.womenBlazer], colors: DEFAULT_COLORS },
  { id: "v-w-04", name: "Noir Midi Atelier Dress", category: "Women", priceInr: 17500, tag: "LIMITED", imageUrl: IMG.womenDress, fallbackUrl: heroFallback, gallery: [IMG.womenDress, IMG.womenCoord], colors: DEFAULT_COLORS },
  { id: "v-w-05", name: "Tailored Studio Blazer", category: "Women", priceInr: 16400, tag: "TAILORED", imageUrl: IMG.womenBlazer, fallbackUrl: heroFallback, gallery: [IMG.womenBlazer, IMG.womenTrench], colors: DEFAULT_COLORS },
  { id: "v-w-06", name: "Champagne Silk Ensemble", category: "Women", priceInr: 23900, tag: "EDITION", imageUrl: IMG.womenSilk, fallbackUrl: heroFallback, gallery: [IMG.womenSilk, IMG.womenKurta], colors: DEFAULT_COLORS },

  // Kids (6)
  { id: "v-k-01", name: "Soft Cotton Festive Set", category: "Kids", priceInr: 5800, tag: "ESSENTIALS", imageUrl: IMG.kidsFestive, fallbackUrl: heroFallback, gallery: [IMG.kidsFestive, IMG.kidsKurta], colors: DEFAULT_COLORS },
  { id: "v-k-02", name: "Weekend Linen Dungaree", category: "Kids", priceInr: 4900, tag: "NEW", imageUrl: IMG.kidsDungaree, fallbackUrl: heroFallback, gallery: [IMG.kidsDungaree, IMG.kidsSet], colors: DEFAULT_COLORS },
  { id: "v-k-03", name: "Handloom Cotton Kurta Set", category: "Kids", priceInr: 6400, tag: "FESTIVE", imageUrl: IMG.kidsKurta, fallbackUrl: heroFallback, gallery: [IMG.kidsKurta, IMG.kidsFestive], colors: DEFAULT_COLORS },
  { id: "v-k-04", name: "Junior Lounge Co-ord", category: "Kids", priceInr: 4200, tag: "COMFORT", imageUrl: IMG.kidsSet, fallbackUrl: heroFallback, gallery: [IMG.kidsSet, IMG.kidsCasual], colors: DEFAULT_COLORS },
  { id: "v-k-05", name: "Mini Varsity Jacket", category: "Kids", priceInr: 6900, tag: "WINTER", imageUrl: IMG.kidsJacket, fallbackUrl: heroFallback, gallery: [IMG.kidsJacket, IMG.winterHoodie], colors: DEFAULT_COLORS },
  { id: "v-k-06", name: "Sunday Knit Romper", category: "Kids", priceInr: 3900, tag: "NEW", imageUrl: IMG.kidsCasual, fallbackUrl: heroFallback, gallery: [IMG.kidsCasual, IMG.kidsDungaree], colors: DEFAULT_COLORS },

  // Lookbook (6)
  { id: "v-l-01", name: "Monsoon Editorial Capsule", category: "Lookbook", priceInr: 26000, tag: "ARCHIVE", imageUrl: IMG.lookCapsule, fallbackUrl: heroFallback, gallery: [IMG.lookCapsule, IMG.lookEditorial], colors: DEFAULT_COLORS },
  { id: "v-l-02", name: "Minimal Studio Layer Set", category: "Lookbook", priceInr: 24500, tag: "LIMITED", imageUrl: IMG.lookStudio, fallbackUrl: heroFallback, gallery: [IMG.lookStudio, IMG.lookRunway], colors: DEFAULT_COLORS },
  { id: "v-l-03", name: "Noir Tailored Edit", category: "Lookbook", priceInr: 29900, tag: "EDITION 05", imageUrl: IMG.lookNoir, fallbackUrl: heroFallback, gallery: [IMG.lookNoir, IMG.lookMonochrome], colors: DEFAULT_COLORS },
  { id: "v-l-04", name: "Atelier Street Frame", category: "Lookbook", priceInr: 21500, tag: "EDITORIAL", imageUrl: IMG.lookEditorial, fallbackUrl: heroFallback, gallery: [IMG.lookEditorial, IMG.lookCapsule], colors: DEFAULT_COLORS },
  { id: "v-l-05", name: "Runway Silk Capsule", category: "Lookbook", priceInr: 31200, tag: "RUNWAY", imageUrl: IMG.lookRunway, fallbackUrl: heroFallback, gallery: [IMG.lookRunway, IMG.lookStudio], colors: DEFAULT_COLORS },
  { id: "v-l-06", name: "Ivory Archival Coat", category: "Lookbook", priceInr: 28400, tag: "ARCHIVE", imageUrl: IMG.lookMonochrome, fallbackUrl: heroFallback, gallery: [IMG.lookMonochrome, IMG.lookNoir], colors: DEFAULT_COLORS },

  // Winter Wear (6)
  { id: "v-ww-01", name: "Obsidian Puffer Jacket", category: "Winter Wear", priceInr: 11900, tag: "WINTER", imageUrl: IMG.winterPuffer, fallbackUrl: heroFallback, gallery: [IMG.winterPuffer, IMG.winterParka], colors: DEFAULT_COLORS },
  { id: "v-ww-02", name: "Heavyweight Fleece Hoodie", category: "Winter Wear", priceInr: 5900, tag: "NEW", imageUrl: IMG.winterHoodie, fallbackUrl: heroFallback, gallery: [IMG.winterHoodie, IMG.winterFleece], colors: DEFAULT_COLORS },
  { id: "v-ww-03", name: "Classic Leather Biker Jacket", category: "Winter Wear", priceInr: 16900, tag: "LIMITED", imageUrl: IMG.winterBiker, fallbackUrl: heroFallback, gallery: [IMG.winterBiker, IMG.winterBomber], colors: DEFAULT_COLORS },
  { id: "v-ww-04", name: "Thermal Pullover Hoodie", category: "Winter Wear", priceInr: 6400, tag: "ESSENTIAL", imageUrl: IMG.winterFleece, fallbackUrl: heroFallback, gallery: [IMG.winterFleece, IMG.winterHoodie], colors: DEFAULT_COLORS },
  { id: "v-ww-05", name: "Expedition Parka Coat", category: "Winter Wear", priceInr: 15400, tag: "WINTER", imageUrl: IMG.winterParka, fallbackUrl: heroFallback, gallery: [IMG.winterParka, IMG.winterPuffer], colors: DEFAULT_COLORS },
  { id: "v-ww-06", name: "Suede Bomber Jacket", category: "Winter Wear", priceInr: 13800, tag: "NEW", imageUrl: IMG.winterBomber, fallbackUrl: heroFallback, gallery: [IMG.winterBomber, IMG.winterBiker], colors: DEFAULT_COLORS },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}