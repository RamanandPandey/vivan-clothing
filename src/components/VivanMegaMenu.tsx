import { useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid } from "lucide-react";
import heroFallback from "../assets/hero.png";
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  PRODUCTS,
  formatInr,
  type CategoryKey,
  type ProductItem,
} from "../data/catalog";

interface VivanMegaMenuProps {
  open: boolean;
  products: ProductItem[];
  onClose: () => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenCategoryPage: (cat: Exclude<CategoryKey, "All">) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function VivanMegaMenu({
  open,
  products,
  onClose,
  onSelectCategory,
  onOpenCategoryPage,
  onSelectProduct,
}: VivanMegaMenuProps) {
  const [activeTab, setActiveTab] = useState<Exclude<CategoryKey, "All">>("New Launch");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const sourceList = Array.isArray(products) && products.length > 0 ? products : PRODUCTS;

  const tabs = useMemo(() => {
    const present = Array.from(new Set(sourceList.map((p) => p.category)));
    const ordered = CATEGORY_ORDER.filter((c) => present.includes(c));
    const extras = present.filter((c) => !CATEGORY_ORDER.includes(c));
    return [...ordered, ...extras];
  }, [sourceList]);

  const tabItems = sourceList.filter((p) => p.category === activeTab);
  const sixItems = (tabItems.length > 0 ? tabItems : sourceList).slice(0, 6);
  const activeMeta = CATEGORY_META[activeTab];

  return (
    <div
      className={`fixed inset-x-0 top-16 z-30 origin-top border-b border-[#E4E2DD] bg-[#FAF9F7] font-sans shadow-[0_28px_70px_-20px_rgba(17,18,20,0.3)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-[#262930] dark:bg-[#0B0C0E] ${
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-3 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-6 lg:px-10">
        {/* Full-Width Category Strip — Hover/Click switches INSIDE menu only */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E2DD] pb-3.5 dark:border-[#262930]">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onMouseEnter={() => setActiveTab(tab)}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-tight transition-all duration-200 ${
                    active
                      ? "bg-[#111214] text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                      : "text-[#5A5E66] hover:bg-[#F2F1EE] hover:text-[#111214] dark:text-[#9CA3AF] dark:hover:bg-[#15171B]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectCategory("All");
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B87A4B] hover:underline"
          >
            All Categories <ArrowUpRight className="size-3.5" />
          </button>
        </div>

        {/* Full Banner Coverage: 6 Product Cards + See More Detail Card */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {sixItems.map((item) => {
            const altImg = item.gallery?.[1] || item.gallery?.[0] || item.imageUrl;
            const isHover = hoveredId === item.id;
            const imgSrc = isHover ? altImg : item.imageUrl || item.fallbackUrl || heroFallback;

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  onSelectProduct(item);
                  onClose();
                }}
                className="group flex flex-col items-center rounded-2xl border border-transparent p-2 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#E4E2DD] hover:bg-[#F2F1EE] dark:hover:border-[#262930] dark:hover:bg-[#15171B]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F2F1EE] dark:bg-[#15171B]">
                  <img
                    src={imgSrc}
                    alt={item.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== (item.fallbackUrl || heroFallback)) {
                        e.currentTarget.src = item.fallbackUrl || heroFallback;
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 line-clamp-1 text-xs font-semibold group-hover:text-[#B87A4B]">
                  {item.name}
                </p>
                <span className="mt-1 text-[11px] font-semibold text-[#B87A4B] tabular-nums">
                  {formatInr(item.priceInr)}
                </span>
              </button>
            );
          })}

          {/* Right-side See More Card -> Opens Dedicated Full Category Detail Page */}
          <button
            type="button"
            onClick={() => {
              onOpenCategoryPage(activeTab);
              onClose();
            }}
            className="group flex flex-col items-center justify-between rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B87A4B] dark:border-[#262930] dark:bg-[#15171B]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#111214]">
              <img
                src={activeMeta?.coverUrl || heroFallback}
                alt={`${activeTab} collection`}
                className="h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-75"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 p-2 text-white">
                <span className="inline-flex size-11 items-center justify-center rounded-full border border-white/40 bg-black/50 backdrop-blur transition group-hover:border-[#D49A6A] group-hover:text-[#D49A6A]">
                  <LayoutGrid className="size-5" />
                </span>
              </div>
            </div>
            <div className="mt-2.5">
              <p className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#111214] group-hover:text-[#B87A4B] dark:text-[#F5F6F8]">
                See More <ArrowUpRight className="size-3.5" />
              </p>
              <p className="mt-0.5 text-[10px] text-[#5A5E66] dark:text-[#9CA3AF]">
                {activeTab} Full Page
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}