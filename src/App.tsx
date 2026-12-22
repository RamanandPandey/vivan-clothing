import { useEffect, useState } from "react";
import { SiteLayout } from "./components/SiteLayout";
import { VivanFoundation } from "./components/VivanFoundation";
import { CatalogPreview } from "./components/CatalogPreview";
import { BagDrawer, type BagLine } from "./components/BagDrawer";
import { SearchModal, WishlistModal, AccountModal } from "./components/UtilityModals";
import { ProductDetailModal } from "./components/ProductDetailModal";
import type { CategoryKey, ProductItem } from "./data/catalog";

const BAG_KEY = "vivan_bag";
const WISH_KEY = "vivan_wishlist";

export function App() {
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("All");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const [lines, setLines] = useState<BagLine[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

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

  const toggleWish = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
    <SiteLayout
      bagCount={bagCount}
      onOpenBag={() => setBagOpen(true)}
      onOpenSearch={() => setSearchOpen(true)}
      onOpenWishlist={() => setWishOpen(true)}
      onOpenAccount={() => setAccountOpen(true)}
      wishlistCount={wishlistIds.length}
      onSelectCategory={(cat) => setActiveCategory(cat)}
    >
      <VivanFoundation />
      <CatalogPreview
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
        onAddToBag={addToBag}
        onSelectProduct={setSelectedProduct}
        wishlistIds={wishlistIds}
        onToggleWish={toggleWish}
      />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={addToBag}
        isWished={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWish={toggleWish}
      />
      <BagDrawer
        open={bagOpen}
        lines={lines}
        onClose={() => setBagOpen(false)}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onClearBag={() => setLines([])}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToBag={addToBag}
        wishlistIds={wishlistIds}
        onToggleWish={toggleWish}
      />
      <WishlistModal
        open={wishOpen}
        onClose={() => setWishOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWish={toggleWish}
        onAddToBag={addToBag}
      />
      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />
    </SiteLayout>
  );
}

export default App;