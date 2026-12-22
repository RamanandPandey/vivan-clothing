import { useState } from "react";
import { X, Heart, Search, User, Trash2 } from "lucide-react";
import { PRODUCTS, formatInr, type ProductItem } from "../data/catalog";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onAddToBag: (product: ProductItem) => void;
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
}

export function SearchModal({
  open,
  onClose,
  onAddToBag,
  wishlistIds,
  onToggleWish,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
    : PRODUCTS;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] p-6 text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        <div className="flex items-center gap-3 border-b border-[#E4E2DD] pb-4 dark:border-[#262930]">
          <Search className="size-4 text-[#B87A4B]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bandhgala, kurta, linen, kids..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 max-h-96 space-y-2.5 overflow-y-auto">
          {matches.map((item) => {
            const wished = wishlistIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-3 dark:border-[#262930] dark:bg-[#15171B]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackUrl) {
                        e.currentTarget.src = item.fallbackUrl;
                      }
                    }}
                    className="size-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-[#B87A4B] tabular-nums">
                      {item.category} · {formatInr(item.priceInr)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleWish(item.id)}
                    aria-label="Toggle wishlist"
                    className="rounded-full border border-[#E4E2DD] p-2 dark:border-[#262930]"
                  >
                    <Heart className={`size-3.5 ${wished ? "fill-[#B87A4B] text-[#B87A4B]" : ""}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(item);
                      onClose();
                    }}
                    className="rounded-full bg-[#111214] px-3.5 py-1.5 text-xs font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                  >
                    Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface WishlistModalProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function WishlistModal({
  open,
  onClose,
  wishlistIds,
  onToggleWish,
  onAddToBag,
}: WishlistModalProps) {
  if (!open) return null;

  const saved = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]">
      <aside className="flex h-full w-full max-w-md flex-col border-l border-[#E4E2DD] bg-[#FAF9F7] text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        <div className="flex items-center justify-between border-b border-[#E4E2DD] px-6 py-4 dark:border-[#262930]">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em]">
            <Heart className="size-4 text-[#B87A4B]" /> Wishlist ({saved.length})
          </h2>
          <button type="button" onClick={onClose} aria-label="Close wishlist" className="p-1.5 hover:text-[#B87A4B]">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          {saved.length === 0 ? (
            <p className="text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
              No saved items yet. Tap the heart icon on any piece to save it here.
            </p>
          ) : (
            saved.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-3 dark:border-[#262930] dark:bg-[#15171B]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackUrl) {
                        e.currentTarget.src = item.fallbackUrl;
                      }
                    }}
                    className="size-14 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-[#B87A4B] tabular-nums">{formatInr(item.priceInr)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(item);
                      onClose();
                    }}
                    className="rounded-full bg-[#111214] px-3 py-1.5 text-[11px] font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWish(item.id)}
                    aria-label="Remove from wishlist"
                    className="p-1 text-[#5A5E66] hover:text-red-500"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const [phone, setPhone] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] p-6 text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        <div className="flex items-center justify-between border-b border-[#E4E2DD] pb-3 dark:border-[#262930]">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em]">
            <User className="size-4 text-[#B87A4B]" /> Account
          </h2>
          <button type="button" onClick={onClose} aria-label="Close account">
            <X className="size-4" />
          </button>
        </div>

        {signedIn ? (
          <div className="mt-5 text-center">
            <p className="text-sm font-semibold">Signed in as {phone}</p>
            <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
              Your Ahmedabad studio orders & wishlist are synced locally.
            </p>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setPhone("");
              }}
              className="mt-5 w-full rounded-full border border-[#E4E2DD] py-2.5 text-xs font-semibold uppercase tracking-wider dark:border-[#262930]"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!phone.trim()) return;
              setSignedIn(true);
            }}
            className="mt-5 space-y-4"
          >
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider">
                Phone or Email
              </label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-2.5 text-sm dark:border-[#262930] dark:bg-[#15171B]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#111214] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}