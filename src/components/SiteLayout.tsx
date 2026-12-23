import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Moon, Sun, Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import type { CategoryKey, ProductItem } from "../data/catalog";
import { PolicyModal, type PolicyKey } from "./PolicyModal";
import { VivanMegaMenu } from "./VivanMegaMenu";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [inlineQuery, setInlineQuery] = useState("");
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(THEME_KEY, "light");
    }
  }, [isDark]);

  useEffect(() => {
    if (searchExpanded) {
      searchInputRef.current?.focus();
    }
  }, [searchExpanded]);

  const handleNavCategory = (cat: Exclude<CategoryKey, "All">) => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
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
        .slice(0, 5)
    : [];

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#111214] transition-colors dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
      <div onMouseLeave={() => setMegaOpen(false)} className="sticky top-0 z-40">
        <header className="border-b border-[#E4E2DD] bg-[#FAF9F7]/92 backdrop-blur-xl dark:border-[#262930] dark:bg-[#0B0C0E]/92">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="rounded-lg border border-[#E4E2DD] p-1.5 md:hidden dark:border-[#262930]"
              >
                {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
              <a href="#" className="flex items-center gap-2.5">
                {brandLogoUrl ? (
                  <img
                    src={brandLogoUrl}
                    alt="Vivan Clothing"
                    className="size-7 rounded-md bg-white object-contain p-0.5"
                  />
                ) : (
                  <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#111214] text-xs font-bold text-[#FAF9F7] dark:bg-[#F5F6F8] dark:text-[#0B0C0E]">
                    V
                  </span>
                )}
                <span className="text-sm font-bold tracking-[0.18em]">VIVAN CLOTHING</span>
              </a>
            </div>

            <nav className="hidden items-center gap-6 text-xs font-medium uppercase tracking-wider lg:flex">
              <button
                type="button"
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-5 uppercase transition hover:text-[#B87A4B] ${
                  megaOpen ? "text-[#B87A4B]" : ""
                }`}
              >
                Category
                <ChevronDown
                  className={`size-3.5 transition-transform duration-300 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMegaOpen(false);
                  onSelectCategory?.("All");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="uppercase transition hover:text-[#B87A4B]"
              >
                Offers
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory("New Launch")}
                className="uppercase transition hover:text-[#B87A4B]"
              >
                New Launch
              </button>
              <a href="#explore" className="uppercase transition hover:text-[#B87A4B]">
                Gallery
              </a>
              <button
                type="button"
                onClick={() => setActivePolicy("About Us")}
                className="uppercase transition hover:text-[#B87A4B]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy("Contact")}
                className="uppercase transition hover:text-[#B87A4B]"
              >
                Contact Us
              </button>
            </nav>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="relative flex items-center">
                <div
                  className={`flex items-center overflow-hidden rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    searchExpanded
                      ? "w-44 border-[#B87A4B] bg-[#F2F1EE] px-3 py-1 sm:w-60 dark:bg-[#15171B]"
                      : "w-9 border-transparent bg-transparent"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!searchExpanded) {
                        setSearchExpanded(true);
                      } else if (onOpenSearch) {
                        onOpenSearch();
                      }
                    }}
                    aria-label="Search"
                    className="shrink-0 p-1 text-[#111214] transition hover:text-[#B87A4B] dark:text-[#F5F6F8]"
                  >
                    <Search className="size-4" />
                  </button>
                  <input
                    ref={searchInputRef}
                    value={inlineQuery}
                    onChange={(e) => setInlineQuery(e.target.value)}
                    placeholder="Search Vivan..."
                    className={`w-full bg-transparent text-xs outline-none transition-opacity duration-200 ${
                      searchExpanded ? "ml-2 opacity-100" : "pointer-events-none w-0 opacity-0"
                    }`}
                  />
                  {searchExpanded && (
                    <button
                      type="button"
                      onClick={() => {
                        setInlineQuery("");
                        setSearchExpanded(false);
                      }}
                      aria-label="Close inline search"
                      className="shrink-0 p-0.5 text-[#5A5E66] hover:text-[#B87A4B]"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>

                {searchExpanded && normalizedQuery.length > 0 && (
                  <div className="absolute right-0 top-11 z-50 w-72 rounded-2xl border border-[#E4E2DD] bg-[#FAF9F7] p-2 shadow-xl dark:border-[#262930] dark:bg-[#0B0C0E]">
                    {inlineMatches.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                        No matching pieces.
                      </p>
                    ) : (
                      inlineMatches.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct?.(item);
                            setSearchExpanded(false);
                            setInlineQuery("");
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl p-2 text-left transition hover:bg-[#F2F1EE] dark:hover:bg-[#15171B]"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            onError={(e) => {
                              if (e.currentTarget.src !== item.fallbackUrl) {
                                e.currentTarget.src = item.fallbackUrl;
                              }
                            }}
                            className="size-9 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold">{item.name}</p>
                            <p className="text-[10px] text-[#B87A4B]">{item.category}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="Account"
                className="p-1.5 transition hover:text-[#B87A4B]"
              >
                <User className="size-4" />
              </button>
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label="Wishlist"
                className="relative p-1.5 transition hover:text-[#B87A4B]"
              >
                <Heart className="size-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex size-4 items-center justify-center rounded-full bg-[#111214] text-[10px] font-semibold text-white dark:bg-[#D49A6A] dark:text-[#0B0C0E]">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={onOpenBag}
                aria-label="Bag"
                className="relative p-1.5 transition hover:text-[#B87A4B]"
              >
                <ShoppingBag className="size-4" />
                <span className="absolute -right-1 -top-1 inline-flex size-4 items-center justify-center rounded-full bg-[#B87A4B] text-[10px] font-semibold text-white">
                  {bagCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label="Toggle Theme"
                className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DD] px-3 py-1 text-xs font-medium transition hover:border-[#B87A4B] dark:border-[#262930]"
              >
                {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E4E2DD] bg-[#FAF9F7] px-5 py-4 lg:hidden dark:border-[#262930] dark:bg-[#0B0C0E]">
              <div className="flex flex-col gap-3 text-xs font-semibold uppercase tracking-wider">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleNavCategory(item)}
                    className="py-1 text-left transition hover:text-[#B87A4B]"
                  >
                    {item}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActivePolicy("About Us");
                  }}
                  className="py-1 text-left transition hover:text-[#B87A4B]"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActivePolicy("Contact");
                  }}
                  className="py-1 text-left transition hover:text-[#B87A4B]"
                >
                  Contact Us
                </button>
                <div className="mt-2 flex flex-col gap-2 border-t border-[#E4E2DD] pt-3 dark:border-[#262930]">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount?.();
                    }}
                    className="py-1 text-left text-[#B87A4B]"
                  >
                    My Account & Saved Addresses
                  </button>
                  {onOpenAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAdmin();
                      }}
                      className="py-1 text-left text-[#5A5E66] dark:text-[#9CA3AF]"
                    >
                      Admin Studio Manager
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </header>

        <VivanMegaMenu
          open={megaOpen}
          products={products}
          onClose={() => setMegaOpen(false)}
          onSelectCategory={(cat) => onSelectCategory?.(cat)}
          onOpenCategoryPage={(cat) => onOpenCategoryPage?.(cat)}
          onSelectProduct={(product) => onSelectProduct?.(product)}
        />
      </div>

      {children}

      <footer className="border-t border-[#E4E2DD] bg-[#F2F1EE] dark:border-[#262930] dark:bg-[#15171B]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <div>
            <p className="text-sm font-bold tracking-[0.18em]">VIVAN CLOTHING</p>
            <p className="mt-3 text-xs leading-relaxed text-[#5A5E66] dark:text-[#9CA3AF]">
              Ahmedabad, Gujarat, India
              <br />
              support@vivanclothing.in
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider">Brand</p>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-[#5A5E66] dark:text-[#9CA3AF]">
              {BRAND_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => setActivePolicy(link)}
                  className="transition hover:text-[#B87A4B]"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider">Policies</p>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-[#5A5E66] dark:text-[#9CA3AF]">
              {POLICY_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => setActivePolicy(link)}
                  className="transition hover:text-[#B87A4B]"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider">Newsletter</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded-full border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2 text-xs text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#111214] px-4 py-2 font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
              >
                Join
              </button>
            </form>
            {newsletterMsg && (
              <p className="text-[11px] font-medium text-[#B87A4B]">{newsletterMsg}</p>
            )}
          </div>
        </div>
      </footer>

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}