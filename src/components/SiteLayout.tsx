import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun, Search, User, Heart, ShoppingBag } from "lucide-react";
import type { CategoryKey } from "../data/catalog";

const THEME_KEY = "vivan_theme";
const NAV_ITEMS: Exclude<CategoryKey, "All">[] = ["Men", "Women", "Kids", "Lookbook"];

interface SiteLayoutProps {
  children: ReactNode;
  bagCount?: number;
  onOpenBag?: () => void;
  onOpenSearch?: () => void;
  onOpenWishlist?: () => void;
  onOpenAccount?: () => void;
  wishlistCount?: number;
  onSelectCategory?: (category: CategoryKey) => void;
}

export function SiteLayout({
  children,
  bagCount = 0,
  onOpenBag,
  onOpenSearch,
  onOpenWishlist,
  onOpenAccount,
  wishlistCount = 0,
  onSelectCategory,
}: SiteLayoutProps) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(THEME_KEY) === "dark";
  });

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

  const handleNavClick = (cat: CategoryKey) => {
    onSelectCategory?.(cat);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#111214] transition-colors dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
      <header className="sticky top-0 z-40 border-b border-[#E4E2DD] bg-[#FAF9F7]/90 backdrop-blur dark:border-[#262930] dark:bg-[#0B0C0E]/90">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <a href="#" className="flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#111214] text-xs font-bold text-[#FAF9F7] dark:bg-[#F5F6F8] dark:text-[#0B0C0E]">
              V
            </span>
            <span className="text-sm font-bold tracking-[0.18em]">VIVAN CLOTHING</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium tracking-wider uppercase md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleNavClick(item)}
                className="uppercase hover:text-[#B87A4B]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="p-1.5 hover:text-[#B87A4B]"
            >
              <Search className="size-4" />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="p-1.5 hover:text-[#B87A4B]"
            >
              <User className="size-4" />
            </button>
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-1.5 hover:text-[#B87A4B]"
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
              className="relative p-1.5 hover:text-[#B87A4B]"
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
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DD] px-3 py-1 text-xs font-medium hover:border-[#B87A4B] dark:border-[#262930]"
            >
              {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
              <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>
      </header>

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
          <div className="text-xs space-y-2">
            <p className="font-semibold uppercase tracking-wider">Brand</p>
            <p className="text-[#5A5E66] dark:text-[#9CA3AF]">About Us · Careers · Contact</p>
          </div>
          <div className="text-xs space-y-2">
            <p className="font-semibold uppercase tracking-wider">Policies</p>
            <p className="text-[#5A5E66] dark:text-[#9CA3AF]">
              Shipping · Returns · Privacy · Terms
            </p>
          </div>
          <div className="text-xs space-y-2">
            <p className="font-semibold uppercase tracking-wider">Newsletter</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-full border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2 text-xs text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]"
              />
              <button
                type="button"
                className="rounded-full bg-[#111214] px-4 py-2 font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
              >
                Join
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}