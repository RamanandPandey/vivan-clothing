import { ArrowLeft, Heart } from "lucide-react";
import { CATEGORY_META, formatInr, type CategoryKey, type ProductItem } from "../data/catalog";

interface CategoryDetailPageProps {
  category: Exclude<CategoryKey, "All"> | null;
  products: ProductItem[];
  wishlistIds: string[];
  onBack: () => void;
  onToggleWish: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function CategoryDetailPage({
  category,
  products,
  wishlistIds,
  onBack,
  onToggleWish,
  onAddToBag,
  onSelectProduct,
}: CategoryDetailPageProps) {
  if (!category) return null;

  const meta = CATEGORY_META[category];
  const list = products.filter((p) => p.category === category);

  return (
    <section className="mx-auto min-h-[75vh] max-w-[1440px] px-5 py-10 lg:px-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DD] px-4 py-2 text-xs font-semibold hover:border-[#B87A4B] dark:border-[#262930]"
      >
        <ArrowLeft className="size-3.5" /> Back to Storefront
      </button>

      <div className="relative mt-6 h-56 overflow-hidden rounded-3xl bg-[#111214]">
        <img
          src={meta.coverUrl}
          alt={meta.title}
          className="h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-7 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D49A6A]">
            {list.length} Curated Pieces
          </p>
          <h1 className="mt-1 text-3xl font-bold">{meta.title} Collection</h1>
          <p className="mt-1 text-sm text-white/85">{meta.subtitle}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => {
          const wished = wishlistIds.includes(item.id);
          return (
            <article
              key={item.id}
              onClick={() => onSelectProduct(item)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] transition hover:-translate-y-1 hover:border-[#B87A4B] dark:border-[#262930] dark:bg-[#15171B]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWish(item.id);
                  }}
                  aria-label="Toggle wishlist"
                  className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white"
                >
                  <Heart className={`size-4 ${wished ? "fill-[#D49A6A] text-[#D49A6A]" : ""}`} />
                </button>
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase text-[#B87A4B]">
                    {item.tag}
                  </span>
                  <h2 className="text-base font-semibold">{item.name}</h2>
                  <p className="mt-1 text-sm font-bold tabular-nums">{formatInr(item.priceInr)}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToBag(item);
                  }}
                  className="rounded-full bg-[#111214] px-4 py-2 text-xs font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}