import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { VivanFoundation } from "./components/VivanFoundation";
import { CatalogPreview } from "./components/CatalogPreview";
import { CategoryDetailPage } from "./components/CategoryDetailPage";
import { CartPage, type BagLine } from "./pages/CartPage";
import { WishlistPage } from "./pages/WishlistPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { AccountPage, type SavedAddress, type UserProfile } from "./pages/AccountPage";
import { SearchModal } from "./components/UtilityModals";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { type OrderRecord } from "./components/AccountDashboardModal";
import { AdminProductModal } from "./components/AdminProductModal";
import { PRODUCTS, type CategoryKey, type ProductItem } from "./data/catalog";
import { createOrderInDb, fetchProductsFromDb, logAnalyticsEvent } from "./lib/db";

const BAG_KEY = "vivan_bag";
const WISH_KEY = "vivan_wishlist";
const ORDERS_KEY = "vivan_orders";
const CATALOG_KEY = "vivan_catalog_v2";
const LOGO_KEY = "vivan_brand_logo";
const USER_KEY = "vivan_user";
const ADDRESS_KEY = "vivan_addresses";
const SESSION_KEY = "vivan_session_id";

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  const existing = sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const created = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  sessionStorage.setItem(SESSION_KEY, created);
  return created;
}

function StorefrontRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const sessionId = getSessionId();

  const [searchOpen, setSearchOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("All");
  const [detailCategory, setDetailCategory] = useState<Exclude<CategoryKey, "All"> | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  });

  const [addresses, setAddresses] = useState<SavedAddress[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(ADDRESS_KEY) || "[]");
    } catch {
      return [];
    }
  });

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
    let active = true;
    fetchProductsFromDb().then((rows) => {
      if (active && rows && rows.length > 0) {
        setCatalog(rows);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    void logAnalyticsEvent({
      sessionId,
      eventName: "page_view",
      routePath: location.pathname,
    });
  }, [location.pathname, sessionId]);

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
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const addToBag = (product: ProductItem, openBagPage = false) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { product, qty: 1 }];
    });
    void logAnalyticsEvent({
      sessionId,
      eventName: "add_to_cart",
      routePath: location.pathname,
      productId: product.id,
      metadata: { priceInr: product.priceInr },
    });
    if (openBagPage) navigate("/cart");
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

  const handlePlaceOrder = (payload: {
    customerName: string;
    phone: string;
    pincode: string;
    address: string;
    paymentMode: "COD" | "UPI_QR_VERIFY";
  }) => {
    const orderId = `VVN-${Math.floor(100000 + Math.random() * 900000)}`;
    const subtotalInr = lines.reduce((sum, l) => sum + l.product.priceInr * l.qty, 0);
    const shippingInr = subtotalInr === 0 || subtotalInr >= 9999 ? 0 : 250;
    const totalInr = subtotalInr + shippingInr;
    const itemsCount = lines.reduce((sum, l) => sum + l.qty, 0);

    if (itemsCount > 0) {
      const orderItems = lines.map((l) => ({
        productId: l.product.id,
        productName: l.product.name,
        unitPriceInr: l.product.priceInr,
        qty: l.qty,
      }));

      setOrders((prev) => [
        {
          id: orderId,
          date: new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          totalInr,
          itemsCount,
          status: "Confirmed",
          addressSummary: `${payload.paymentMode === "COD" ? "COD" : "UPI"} · ${payload.customerName} · ${payload.pincode} · ${payload.address}`,
        },
        ...prev,
      ]);

      void createOrderInDb({
        id: orderId,
        customerName: payload.customerName,
        phone: payload.phone,
        pincode: payload.pincode,
        addressLine: payload.address,
        paymentMode: payload.paymentMode === "COD" ? "COD" : "UPI_GATEWAY",
        subtotalInr,
        shippingInr,
        totalInr,
        items: orderItems,
      });

      void logAnalyticsEvent({
        sessionId,
        eventName: "purchase",
        routePath: "/cart",
        metadata: { orderId, totalInr, itemsCount },
      });
    }
    setLines([]);
    return orderId;
  };

  const bagCount = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <SiteLayout
      products={catalog}
      bagCount={bagCount}
      onOpenBag={() => navigate("/cart")}
      onOpenSearch={() => setSearchOpen(true)}
      onOpenWishlist={() => navigate("/wishlist")}
      onOpenAccount={() => navigate(user ? "/account" : "/login")}
      onOpenAdmin={() => setAdminOpen(true)}
      wishlistCount={wishlistIds.length}
      onSelectCategory={(cat) => {
        setDetailCategory(null);
        setActiveCategory(cat);
        navigate("/");
      }}
      onOpenCategoryPage={(cat) => {
        setDetailCategory(cat);
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      onSelectProduct={(p) => {
        setSelectedProduct(p);
        void logAnalyticsEvent({
          sessionId,
          eventName: "view_product",
          routePath: location.pathname,
          productId: p.id,
        });
      }}
      brandLogoUrl={brandLogoUrl}
    >
      <Routes>
        <Route
          path="/"
          element={
            detailCategory ? (
              <CategoryDetailPage
                category={detailCategory}
                products={catalog}
                wishlistIds={wishlistIds}
                onBack={() => setDetailCategory(null)}
                onToggleWish={toggleWish}
                onAddToBag={(p) => addToBag(p, true)}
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
                  onAddToBag={(p) => addToBag(p, false)}
                  onSelectProduct={setSelectedProduct}
                  wishlistIds={wishlistIds}
                  onToggleWish={toggleWish}
                />
              </>
            )
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              lines={lines}
              onInc={inc}
              onDec={dec}
              onRemove={remove}
              onPlaceOrder={handlePlaceOrder}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              products={catalog}
              wishlistIds={wishlistIds}
              onToggleWish={toggleWish}
              onAddToBag={(p) => addToBag(p, true)}
            />
          }
        />
        <Route path="/login" element={<LoginPage onLogin={(u) => setUser(u)} />} />
        <Route path="/signup" element={<SignupPage onSignup={(u) => setUser(u)} />} />
        <Route
          path="/account"
          element={
            <AccountPage
              user={user}
              orders={orders}
              addresses={addresses}
              onAddAddress={(addr) =>
                setAddresses((prev) => [{ ...addr, id: `addr-${Date.now()}` }, ...prev])
              }
              onDeleteAddress={(id) => setAddresses((prev) => prev.filter((a) => a.id !== id))}
              onLogout={() => setUser(null)}
              onOpenAdmin={() => setAdminOpen(true)}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(p) => addToBag(p, true)}
        isWished={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWish={toggleWish}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToBag={(p) => addToBag(p, true)}
        wishlistIds={wishlistIds}
        onToggleWish={toggleWish}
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

export function App() {
  return (
    <BrowserRouter>
      <StorefrontRoutes />
    </BrowserRouter>
  );
}

export default App;