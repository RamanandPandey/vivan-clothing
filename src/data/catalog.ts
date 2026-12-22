export type CategoryKey = "All" | "Men" | "Women" | "Kids" | "Lookbook";

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<CategoryKey, "All">;
  priceInr: number;
  tag: string;
}

export const PRODUCTS: ProductItem[] = [
  { id: "v-m-01", name: "Ahmedabad Linen Bandhgala", category: "Men", priceInr: 18500, tag: "Tailored" },
  { id: "v-m-02", name: "Obsidian Silk Overshirt", category: "Men", priceInr: 12900, tag: "Flagship" },
  { id: "v-w-01", name: "Copper Zari Drape Kurta", category: "Women", priceInr: 22400, tag: "Atelier" },
  { id: "v-w-02", name: "Ivory Crepe Co-ord Set", category: "Women", priceInr: 14600, tag: "New" },
  { id: "v-k-01", name: "Soft Cotton Festive Set", category: "Kids", priceInr: 5800, tag: "Essentials" },
  { id: "v-l-01", name: "Monsoon Editorial Capsule", category: "Lookbook", priceInr: 26000, tag: "Archive" },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}