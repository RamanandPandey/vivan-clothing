import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Moon, Sun, Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import type { CategoryKey, ProductItem } from "../data/catalog";
import { PolicyModal, type PolicyKey } from "./PolicyModal";
import "./SiteLayout.css";

const THEME_KEY = "vivan_theme";
const NEWSLETTER_KEY = "vivan_newsletter";
const NAV_ITEMS: Exclude<CategoryKey, "All">[] = ["Men", "Women", "Kids", "Lookbook", "Winter Wear"];
const BRAND_LINKS: PolicyKey[] = ["About Us", "Careers", "Contact"];
const POLICY_LINKS: PolicyKey[] = ["Shipping", "Returns", "Privacy", "Terms"];

interface SiteLayoutProps {
  children: ReactNode;
  products?: ProductItem[];
  bagCount?: number;
  onOpenBag?: () => void;
  onOpenSearch?: () => void;
  onOpenWishlist?: () => void;
  onOpenAccount?: () => void;
  onOpenAdmin?: () => void;
  wishlistCount?: number;
  onSelectCategory?: (category: CategoryKey) => void;
  onOpenCategoryPage?: (category: Exclude<CategoryKey, "All">) => void;
  onSelectProduct?: (product: ProductItem) => void;
  brandLogoUrl?: string;
}

export function SiteLayout({
  children,
  products = [],
  bagCount = 0,
  onOpenBag,
  onOpenSearch,
  onOpenWishlist,
  onOpenAccount,
  onOpenAdmin,
  wishlistCount = 0,
  onSelectCategory,
  onOpenCategoryPage,
  onSelectProduct,
  brandLogoUrl = "",
}: SiteLayoutProps) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(THEME_KEY) === "dark";
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inlineQuery, setInlineQuery] = useState("");
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute("data-theme", "dark");
      root.classList.add("dark");
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      root.removeAttribute("data-theme");
      root.classList.remove("dark");
      localStorage.setItem(THEME_KEY, "light");
    }
  }, [isDark]);

  const handleNavCategory = (cat: Exclude<CategoryKey, "All">) => {
    setDrawerOpen(false);
    if (onOpenCategoryPage) {
      onOpenCategoryPage(cat);
    } else {
      onSelectCategory?.(cat);
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = newsletterEmail.trim();
    if (!clean || !clean.includes("@")) {
      setNewsletterMsg("Valid email enter karein.");
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || "[]");
      const list = Array.isArray(existing) ? existing : [];
      if (!list.includes(clean)) {
        list.push(clean);
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(list));
      }
    } catch {
      // ignore storage errors
    }
    setNewsletterEmail("");
    setNewsletterMsg("Subscribed — Vivan updates active.");
  };

  const normalizedQuery = inlineQuery.trim().toLowerCase();
  const inlineMatches = normalizedQuery
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(normalizedQuery) ||
            p.category.toLowerCase().includes(normalizedQuery) ||
            p.tag.toLowerCase().includes(normalizedQuery)
        )
        .slice(0, 6)
    : [];

  return (
    <div className="v-app-shell">
      <div className="v-header-wrap">
        <header className="v-header-main">
          <div className="v-brand-group">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Menu"
              className="v-icon-btn"
            >
              <Menu size={22} />
            </button>

            <a href="#" className="v-brand-link">
              {brandLogoUrl ? (
                <img
                  src={brandLogoUrl}
                  alt="Vivan Clothing"
                  style={{ width: 30, height: 30, borderRadius: 6, objectFit: "contain", background: "#fff" }}
                />
              ) : (
                <span className="v-brand-mark">V</span>
              )}
              <span className="v-brand-name">VIVAN CLOTHING</span>
            </a>
          </div>

          <div className="v-search-wrap">
            <div className="v-search-box">
              <Search size={18} color="#52606D" />
              <input
                type="search"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && onOpenSearch) onOpenSearch();
                }}
                placeholder="Search shirts, t-shirts, winter wear..."
                className="v-search-input"
              />
              {inlineQuery && (
                <button
                  type="button"
                  onClick={() => setInlineQuery("")}
                  aria-label="Clear search"
                  style={{ border: "none", background: "transparent", cursor: "pointer", color: "#52606D" }}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {normalizedQuery.length > 0 && (
              <div className="v-search-dropdown">
                {inlineMatches.length === 0 ? (
                  <p style={{ padding: "8px 10px", fontSize: 13, color: "#52606D" }}>
                    No matching products found.
                  </p>
                ) : (
                  inlineMatches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct?.(item);
                        setInlineQuery("");
                      }}
                      className="v-search-item"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        onError={(e) => {
                          if (e.currentTarget.src !== item.fallbackUrl) {
                            e.currentTarget.src = item.fallbackUrl;
                          }
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: "#52606D" }}>{item.category}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="v-actions">
            <button type="button" onClick={onOpenAccount} className="v-action-label">
              <User size={19} />
              <span className="v-action-text">Account</span>
            </button>

            <button type="button" onClick={onOpenWishlist} className="v-action-label">
              <Heart size={19} />
              <span className="v-action-text">Wishlist</span>
              {wishlistCount > 0 && <span className="v-badge">{wishlistCount}</span>}
            </button>

            <button type="button" onClick={onOpenBag} className="v-action-label">
              <ShoppingBag size={19} />
              <span className="v-action-text">Bag</span>
              <span className="v-badge">{bagCount}</span>
            </button>
          </div>
        </header>

        <nav className="v-subnav">
          <div className="v-subnav-inner">
            <button
              type="button"
              onClick={() => {
                onSelectCategory?.("All");
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="v-subnav-btn"
            >
              All Products
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleNavCategory(item)}
                className="v-subnav-btn"
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActivePolicy("About Us")}
              className="v-subnav-btn"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy("Contact")}
              className="v-subnav-btn"
            >
              Contact Us
            </button>
          </div>
        </nav>
      </div>

      {drawerOpen && (
        <>
          <div className="v-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <aside className="v-drawer">
            <div className="v-drawer-head">
              <strong>Vivan Menu</strong>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="v-icon-btn"
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="v-drawer-body">
              <div className="v-drawer-section">Shop by Category</div>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavCategory(item)}
                  className="v-drawer-item"
                >
                  {item}
                </button>
              ))}

              <div className="v-drawer-section">Account & Preferences</div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenAccount?.();
                }}
                className="v-drawer-item"
              >
                My Account & Orders
              </button>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="v-drawer-item"
              >
                <span>Appearance: {isDark ? "Dark" : "Light"}</span>
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAdmin();
                  }}
                  className="v-drawer-item"
                >
                  Admin Studio Manager
                </button>
              )}

              <div className="v-drawer-section">Support</div>
              {[...BRAND_LINKS, ...POLICY_LINKS].map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setActivePolicy(link);
                  }}
                  className="v-drawer-item"
                >
                  {link}
                </button>
              ))}
            </div>
          </aside>
        </>
      )}

      <main className="v-main">{children}</main>

      <footer className="v-footer">
        <div className="v-footer-grid">
          <div>
            <div className="v-footer-title">VIVAN CLOTHING</div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: "#CBD5E1" }}>
              Ahmedabad, Gujarat, India
              <br />
              support@vivanclothing.in
            </p>
          </div>

          <div>
            <div className="v-footer-title">Brand</div>
            {BRAND_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActivePolicy(link)}
                className="v-footer-link"
              >
                {link}
              </button>
            ))}
          </div>

          <div>
            <div className="v-footer-title">Policies</div>
            {POLICY_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActivePolicy(link)}
                className="v-footer-link"
              >
                {link}
              </button>
            ))}
          </div>

          <div>
            <div className="v-footer-title">Newsletter</div>
            <form onSubmit={handleNewsletterSubmit} className="v-newsletter-form">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Email address"
                className="v-newsletter-input"
              />
              <button type="submit" className="v-newsletter-btn">
                Join
              </button>
            </form>
            {newsletterMsg && (
              <p style={{ marginTop: 8, fontSize: 12, color: "#93C5FD" }}>{newsletterMsg}</p>
            )}
          </div>
        </div>
        <div className="v-footer-bottom">
          © {new Date().getFullYear()} Vivan Clothing. All rights reserved.
        </div>
      </footer>

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}