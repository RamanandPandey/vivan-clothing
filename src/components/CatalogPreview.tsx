import { useState } from "react";
import { Heart, ArrowUpDown } from "lucide-react";
import { formatInr, type CategoryKey, type ProductItem } from "../data/catalog";

const TABS: CategoryKey[] = ["All", "New Launch", "Men", "Women", "Kids", "Lookbook", "Winter Wear"];
type SortKey = "featured" | "price-asc" | "price-desc";

interface CatalogPreviewProps {
  products: ProductItem[];
  activeCategory: CategoryKey;
  onChangeCategory: (cat: CategoryKey) => void;
  onAddToBag: (product: ProductItem) => void;
  onSelectProduct: (product: ProductItem) => void;
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
}

export function CatalogPreview({
  products,
  activeCategory,
  onChangeCategory,
  onAddToBag,
  onSelectProduct,
  wishlistIds,
  onToggleWish,
}: CatalogPreviewProps) {
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const safeProducts = Array.isArray(products) ? products : [];

  const filtered =
    activeCategory === "All"
      ? safeProducts
      : safeProducts.filter((p) => p.category === activeCategory);

  const items = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.priceInr - b.priceInr;
    if (sortBy === "price-desc") return b.priceInr - a.priceInr;
    return 0;
  });

  return (
    <section id="catalog" className="mx-auto w-full max-w-[1440px] scroll-mt-20 px-5 pb-24 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E4E2DD] pb-5 dark:border-[#262930]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B87A4B]">
            Catalog — {items.length} Pieces
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight lg:text-3xl">
            Selected Pieces
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeCategory(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeCategory === tab
                    ? "bg-[#111214] text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                    : "border border-[#E4E2DD] text-[#5A5E66] hover:border-[#B87A4B] dark:border-[#262930] dark:text-[#9CA3AF]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DD] bg-[#F2F1EE] px-3 py-1.5 text-xs dark:border-[#262930] dark:bg-[#15171B]">
            <ArrowUpDown className="size-3.5 text-[#B87A4B]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort products"
              className="bg-transparent text-xs font-medium outline-none"
            >
              <option value="featured" className="text-[#111214]">Featured</option>
              <option value="price-asc" className="text-[#111214]">Price: Low to High</option>
              <option value="price-desc" className="text-[#111214]">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const wished = wishlistIds.includes(item.id);
          const isHover = hoveredId === item.id;
          const secondaryImg = item.gallery?.[1] || item.imageUrl;

          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectProduct(item)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] transition duration-300 hover:-translate-y-1.5 hover:border-[#B87A4B] hover:shadow-[0_20px_45px_-25px_rgba(184,122,75,0.45)] dark:border-[#262930] dark:bg-[#15171B]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E4E2DD]/50 dark:bg-[#0B0C0E]">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackUrl) {
                      e.currentTarget.src = item.fallbackUrl;
                    }
                  }}
                  className={`h-full w-full object-cover transition duration-700 ${
                    isHover && secondaryImg !== item.imageUrl
                      ? "scale-105 opacity-0"
                      : "scale-100 opacity-100 group-hover:scale-105"
                  }`}
                />
                {secondaryImg !== item.imageUrl && (
                  <img
                    src={secondaryImg}
                    alt={`${item.name} alternate view`}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackUrl) {
                        e.currentTarget.src = item.fallbackUrl;
                      }
                    }}
                    className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
                      isHover ? "scale-105 opacity-100" : "scale-100 opacity-0"
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWish(item.id);
                  }}
                  aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  className="absolute right-3 top-3 rounded-full border border-white/25 bg-black/45 p-2 text-white backdrop-blur transition hover:scale-105"
                >
                  <Heart
                    className={`size-4 ${wished ? "fill-[#D49A6A] text-[#D49A6A]" : ""}`}
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full border border-[#B87A4B]/40 px-3 py-0.5 text-[11px] font-medium text-[#B87A4B]">
                    {item.tag} · {item.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold transition-colors group-hover:text-[#B87A4B]">
                    {item.name}
                  </h3>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#E4E2DD] pt-4 dark:border-[#262930]">
                  <span className="text-base font-bold tabular-nums">{formatInr(item.priceInr)}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToBag(item);
                    }}
                    className="rounded-full bg-[#111214] px-4 py-1.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}