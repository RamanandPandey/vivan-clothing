import { useEffect, useState } from "react";
import { SiteLayout } from "./components/SiteLayout";
import { VivanFoundation } from "./components/VivanFoundation";
import { CatalogPreview } from "./components/CatalogPreview";
import { BagDrawer, type BagLine } from "./components/BagDrawer";
import type { ProductItem } from "./data/catalog";

const BAG_KEY = "vivan_bag";

export function App() {
  const [bagOpen, setBagOpen] = useState(false);
  const [lines, setLines] = useState<BagLine[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(lines));
  }, [lines]);

  const addToBag = (product: ProductItem) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { product, qty: 1 }];
    });
    setBagOpen(true);
  };

  const inc = (id: string) =>
    setLines((prev) => prev.map((l) => (l.product.id === id ? { ...l, qty: l.qty + 1 } : l)));

  const dec = (id: string) =>
    setLines((prev) =>
      prev
        .map((l) => (l.product.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );

  const remove = (id: string) => setLines((prev) => prev.filter((l) => l.product.id !== id));

  const bagCount = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <SiteLayout bagCount={bagCount} onOpenBag={() => setBagOpen(true)}>
      <VivanFoundation />
      <CatalogPreview onAddToBag={addToBag} />
      <CatalogPreview onAddToBag={addToBag} />
      <BagDrawer
        open={bagOpen}
        lines={lines}
        onClose={() => setBagOpen(false)}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onClearBag={() => setLines([])}
      />
    </SiteLayout>
  );
}

export default App;