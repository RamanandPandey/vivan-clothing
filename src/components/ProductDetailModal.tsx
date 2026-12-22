import { useState } from "react";
import { X, Truck, ShieldCheck, RotateCcw, MapPin, Heart } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Warm Ivory", hex: "#F2EFE9" },
  { name: "Obsidian Black", hex: "#141517" },
  { name: "Atelier Copper", hex: "#B87A4B" },
  { name: "Sandstone Beige", hex: "#C8B8A2" },
];

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (product: ProductItem) => void;
  isWished: boolean;
  onToggleWish: (id: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
  isWished,
  onToggleWish,
}: ProductDetailModalProps) {
  const [size, setSize] = useState("M");
  const [color, setColor] = useState(COLORS[0].name);
  const [pincode, setPincode] = useState("");
  const [pinMsg, setPinMsg] = useState<{ ok: boolean; text: string } | null>(null);

  if (!product) return null;

  const checkPincode = () => {
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPinMsg({ ok: false, text: "Please enter a valid 6-digit Indian pincode." });
      return;
    }
    if (clean.startsWith("38")) {
      setPinMsg({
        ok: true,
        text: "Ahmedabad Express: Delivery in 1–2 business days. COD & UPI available.",
      });
    } else if (clean.startsWith("36") || clean.startsWith("39") || clean.startsWith("40")) {
      setPinMsg({
        ok: true,
        text: "West Zone Priority: Delivery in 2–4 business days. Free shipping & COD available.",
      });
    } else {
      setPinMsg({
        ok: true,
        text: "Standard Insured Shipping: Delivery in 4–6 business days. Prepaid & COD available.",
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div className="relative grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8] md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 rounded-full border border-[#E4E2DD] bg-[#FAF9F7]/90 p-2 backdrop-blur hover:border-[#B87A4B] dark:border-[#262930] dark:bg-[#15171B]/90"
        >
          <X className="size-4" />
        </button>

        {/* Left: Image */}
        <div className="aspect-[4/3] w-full bg-[#F2F1EE] dark:bg-[#15171B] md:aspect-auto md:h-full">
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={(e) => {
              if (e.currentTarget.src !== product.fallbackUrl) {
                e.currentTarget.src = product.fallbackUrl;
              }
            }}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8">
          <div>
            <span className="inline-block rounded-full border border-[#B87A4B]/40 px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#B87A4B]">
              {product.tag} · {product.category}
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight">{product.name}</h2>
            <p className="mt-2 text-xl font-bold text-[#B87A4B] tabular-nums">
              {formatInr(product.priceInr)}
              <span className="ml-2 text-xs font-normal text-[#5A5E66] dark:text-[#9CA3AF]">
                Incl. of all taxes
              </span>
            </p>

            {/* Color Selection */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider">
                Color: <span className="font-normal text-[#5A5E66] dark:text-[#9CA3AF]">{color}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    title={c.name}
                    className={`size-7 rounded-full border-2 transition ${
                      color === c.name
                        ? "scale-110 border-[#B87A4B]"
                        : "border-[#E4E2DD] dark:border-[#262930]"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider">Select Size</p>
                <span className="text-[11px] text-[#B87A4B]">Selected: {size}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-w-[46px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      size === s
                        ? "border-[#111214] bg-[#111214] text-[#FAF9F7] dark:border-[#D49A6A] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                        : "border-[#E4E2DD] hover:border-[#B87A4B] dark:border-[#262930]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Pincode Delivery Check */}
            <div className="mt-6 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B]">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                <MapPin className="size-3.5 text-[#B87A4B]" /> Delivery & Pincode Check
              </p>
              <div className="mt-2.5 flex gap-2">
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="Enter 6-digit pincode (e.g. 380001)"
                  className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs outline-none dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
                <button
                  type="button"
                  onClick={checkPincode}
                  className="rounded-xl bg-[#111214] px-4 py-2 text-xs font-semibold text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                >
                  Check
                </button>
              </div>
              {pinMsg && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    pinMsg.ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"
                  }`}
                >
                  {pinMsg.text}
                </p>
              )}
            </div>

            {/* Trust Badges */}
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[10px] text-[#5A5E66] dark:text-[#9CA3AF]">
              <div className="rounded-xl border border-[#E4E2DD] p-2 dark:border-[#262930]">
                <Truck className="mx-auto mb-1 size-3.5 text-[#B87A4B]" />
                Free Shipping
              </div>
              <div className="rounded-xl border border-[#E4E2DD] p-2 dark:border-[#262930]">
                <RotateCcw className="mx-auto mb-1 size-3.5 text-[#B87A4B]" />
                7-Day Exchange
              </div>
              <div className="rounded-xl border border-[#E4E2DD] p-2 dark:border-[#262930]">
                <ShieldCheck className="mx-auto mb-1 size-3.5 text-[#B87A4B]" />
                Quality Checked
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3 border-t border-[#E4E2DD] pt-4 dark:border-[#262930]">
            <button
              type="button"
              onClick={() => onToggleWish(product.id)}
              aria-label="Toggle wishlist"
              className="rounded-full border border-[#E4E2DD] px-4 py-3 hover:border-[#B87A4B] dark:border-[#262930]"
            >
              <Heart className={`size-4 ${isWished ? "fill-[#B87A4B] text-[#B87A4B]" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToBag(product);
                onClose();
              }}
              className="flex-1 rounded-full bg-[#111214] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              Add to Bag — {size}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}