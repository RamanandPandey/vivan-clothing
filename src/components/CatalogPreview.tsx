import { Heart } from "lucide-react";
import { PRODUCTS, formatInr, type CategoryKey, type ProductItem } from "../data/catalog";

const TABS: CategoryKey[] = ["All", "Men", "Women", "Kids", "Lookbook"];

interface CatalogPreviewProps {
  activeCategory: CategoryKey;
  onChangeCategory: (cat: CategoryKey) => void;
  onAddToBag: (product: ProductItem) => void;
  onSelectProduct: (product: ProductItem) => void;
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
}

export function CatalogPreview({
  activeCategory,
  onChangeCategory,
  onAddToBag,
  onSelectProduct,
  wishlistIds,
  onToggleWish,
}: CatalogPreviewProps) {
  const items =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" className="mx-auto w-full max-w-[1440px] scroll-mt-20 px-5 pb-24 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DD] pb-5 dark:border-[#262930]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B87A4B]">
            Catalog Preview
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight lg:text-3xl">
            Selected Pieces
          </h2>
        </div>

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
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const wished = wishlistIds.includes(item.id);
          return (
            <article
              key={item.id}
              onClick={() => onSelectProduct(item)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] transition hover:-translate-y-1 hover:border-[#B87A4B] dark:border-[#262930] dark:bg-[#15171B]"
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
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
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
                  <h3 className="mt-3 text-lg font-semibold">{item.name}</h3>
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