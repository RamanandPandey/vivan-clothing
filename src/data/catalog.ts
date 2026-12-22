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
    id: "v-k-01",
    name: "Soft Cotton Festive Set",
    category: "Kids",
    priceInr: 5800,
    tag: "Essentials",
    imageUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80",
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
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}