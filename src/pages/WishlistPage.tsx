import { Link } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";

interface WishlistPageProps {
  products: ProductItem[];
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function WishlistPage({
  products,
  wishlistIds,
  onToggleWish,
  onAddToBag,
}: WishlistPageProps) {
  const savedItems = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <section className="mx-auto min-h-[75vh] max-w-[1440px] px-5 py-10 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DD] pb-5 dark:border-[#262930]">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5E66] hover:text-[#B87A4B] dark:text-[#9CA3AF]"
          >
            <ArrowLeft className="size-3.5" /> Back to Storefront
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Saved Wishlist</h1>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B87A4B]">
          {savedItems.length} Saved
        </span>
      </div>

      {savedItems.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-12 text-center dark:border-[#262930] dark:bg-[#15171B]">
          <Heart className="mx-auto size-10 text-[#B87A4B]" />
          <h2 className="mt-4 text-xl font-semibold">Your wishlist is empty</h2>
          <p className="mt-2 text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
            Tap the heart icon on any piece to save it for later.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-full bg-[#111214] px-6 py-2.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] dark:border-[#262930] dark:bg-[#15171B]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackUrl) {
                      e.currentTarget.src = item.fallbackUrl;
                    }
                  }}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onToggleWish(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="absolute right-3 top-3 rounded-full bg-black/55 p-2 text-white hover:text-red-400"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase text-[#B87A4B]">
                    {item.category}
                  </span>
                  <h2 className="text-base font-semibold">{item.name}</h2>
                  <p className="mt-1 text-sm font-bold tabular-nums">{formatInr(item.priceInr)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToBag(item)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111214] px-4 py-2 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                >
                  <ShoppingBag className="size-3.5" /> Move to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}