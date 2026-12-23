import { useEffect, useState } from "react";
import { SiteLayout } from "./components/SiteLayout";
import { VivanFoundation } from "./components/VivanFoundation";
import { CatalogPreview } from "./components/CatalogPreview";
import { CategoryDetailPage } from "./components/CategoryDetailPage";
import { BagDrawer, type BagLine } from "./components/BagDrawer";
import { SearchModal, WishlistModal } from "./components/UtilityModals";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { AccountDashboardModal, type OrderRecord } from "./components/AccountDashboardModal";
import { AdminProductModal } from "./components/AdminProductModal";
import { PRODUCTS, type CategoryKey, type ProductItem } from "./data/catalog";

const BAG_KEY = "vivan_bag";
const WISH_KEY = "vivan_wishlist";
const ORDERS_KEY = "vivan_orders";
const CATALOG_KEY = "vivan_catalog_v2";
const LOGO_KEY = "vivan_brand_logo";

export function App() {
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("All");
  const [detailCategory, setDetailCategory] = useState<Exclude<CategoryKey, "All"> | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const [brandLogoUrl, setBrandLogoUrl] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem(LOGO_KEY) || "";
  });

  const [catalog, setCatalog] = useState<ProductItem[]>(() => {
    if (typeof window === "undefined") return PRODUCTS;
    try {
      const parsed = JSON.parse(localStorage.getItem(CATALOG_KEY) || "null");
      return Array.isArray(parsed) && parsed.length >= 12 ? parsed : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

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

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CATALOG_KEY, JSON.stringify(catalog));
    } catch {
      // ignore quota
    }
  }, [catalog]);

  useEffect(() => {
    try {
      if (brandLogoUrl) localStorage.setItem(LOGO_KEY, brandLogoUrl);
      else localStorage.removeItem(LOGO_KEY);
    } catch {
      // ignore quota
    }
  }, [brandLogoUrl]);

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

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

  const handleClearBagAndRecordOrder = () => {
    const totalInr = lines.reduce((sum, l) => sum + l.product.priceInr * l.qty, 0);
    const itemsCount = lines.reduce((sum, l) => sum + l.qty, 0);
    if (itemsCount > 0) {
      setOrders((prev) => [
        {
          id: `VVN-${Math.floor(100000 + Math.random() * 900000)}`,
          date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          totalInr,
          itemsCount,
          status: "Confirmed",
          addressSummary: "Ahmedabad Studio Dispatch",
        },
        ...prev,
      ]);
    }
    setLines([]);
  };

  const bagCount = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <SiteLayout
      products={catalog}
      bagCount={bagCount}
      onOpenBag={() => setBagOpen(true)}
      onOpenSearch={() => setSearchOpen(true)}
      onOpenWishlist={() => setWishOpen(true)}
      onOpenAccount={() => setAccountOpen(true)}
      onOpenAdmin={() => setAdminOpen(true)}
      wishlistCount={wishlistIds.length}
      onSelectCategory={(cat) => {
        setDetailCategory(null);
        setActiveCategory(cat);
      }}
      onOpenCategoryPage={(cat) => {
        setDetailCategory(cat);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      onSelectProduct={setSelectedProduct}
      brandLogoUrl={brandLogoUrl}
    >
      {detailCategory ? (
        <CategoryDetailPage
          category={detailCategory}
          products={catalog}
          wishlistIds={wishlistIds}
          onBack={() => setDetailCategory(null)}
          onToggleWish={toggleWish}
          onAddToBag={addToBag}
          onSelectProduct={setSelectedProduct}
        />
      ) : (
        <>
          <VivanFoundation
            onOpenCategoryPage={(cat) => {
              setDetailCategory(cat);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
          <CatalogPreview
            products={catalog}
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
            onAddToBag={addToBag}
            onSelectProduct={setSelectedProduct}
            wishlistIds={wishlistIds}
            onToggleWish={toggleWish}
          />
        </>
      )}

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
        onClearBag={handleClearBagAndRecordOrder}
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
      <AccountDashboardModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        orders={orders}
      />
      <AdminProductModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        products={catalog}
        onAddProduct={(item) => setCatalog((prev) => [item, ...prev])}
        onDeleteProduct={(id) => setCatalog((prev) => prev.filter((p) => p.id !== id))}
        brandLogoUrl={brandLogoUrl}
        onChangeBrandLogo={setBrandLogoUrl}
      />
    </SiteLayout>
  );
}

export default App;