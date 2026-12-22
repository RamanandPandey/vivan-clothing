import heroFallback from "../assets/hero.png";

export type CategoryKey = "All" | "Men" | "Women" | "Kids" | "Lookbook";

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<CategoryKey, "All">;
  priceInr: number;
  tag: string;
  imageUrl: string;
  fallbackUrl: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "v-m-01",
    name: "Ahmedabad Linen Bandhgala",
    category: "Men",
    priceInr: 18500,
    tag: "Tailored",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-m-02",
    name: "Obsidian Silk Overshirt",
    category: "Men",
    priceInr: 12900,
    tag: "Flagship",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-m-03",
    name: "Sandstone Structured Blazer",
    category: "Men",
    priceInr: 16200,
    tag: "New",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-w-01",
    name: "Copper Zari Drape Kurta",
    category: "Women",
    priceInr: 22400,
    tag: "Atelier",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-w-02",
    name: "Ivory Crepe Co-ord Set",
    category: "Women",
    priceInr: 14600,
    tag: "New",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-w-03",
    name: "Evening Silk Trench Coat",
    category: "Women",
    priceInr: 19800,
    tag: "Signature",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-k-01",
    name: "Soft Cotton Festive Set",
    category: "Kids",
    priceInr: 5800,
    tag: "Essentials",
    imageUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-k-02",
    name: "Weekend Linen Dungaree",
    category: "Kids",
    priceInr: 4900,
    tag: "New",
    imageUrl: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-k-03",
    name: "Handloom Cotton Kurta Set",
    category: "Kids",
    priceInr: 6400,
    tag: "Festive",
    imageUrl: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-l-01",
    name: "Monsoon Editorial Capsule",
    category: "Lookbook",
    priceInr: 26000,
    tag: "Archive",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-l-02",
    name: "Minimal Studio Layer Set",
    category: "Lookbook",
    priceInr: 24500,
    tag: "Limited",
    imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
  {
    id: "v-l-03",
    name: "Noir Tailored Edit",
    category: "Lookbook",
    priceInr: 29900,
    tag: "Edition 05",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80",
    fallbackUrl: heroFallback,
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}