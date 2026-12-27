import { useState } from "react";
import { X, Truck, ShieldCheck, RotateCcw, MapPin, Heart } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";
import "./ProductDetailModal.css";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Platinum Ivory", hex: "#F3F5F8" },
  { name: "Midnight Navy", hex: "#0D1B2A" },
  { name: "Slate Steel", hex: "#334155" },
  { name: "Sandstone", hex: "#C8B8A2" },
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
    <div className="pd-backdrop" onClick={onClose}>
      <div className="pd-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="pd-close-btn"
        >
          <X size={16} />
        </button>

        <div className="pd-media">
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={(e) => {
              if (e.currentTarget.src !== product.fallbackUrl) {
                e.currentTarget.src = product.fallbackUrl;
              }
            }}
          />
        </div>

        <div className="pd-body">
          <div>
            <span className="pd-tag">
              {product.tag} · {product.category}
            </span>

            <h2 className="pd-title">{product.name}</h2>
            <div className="pd-price-row">
              <span className="pd-price">{formatInr(product.priceInr)}</span>
              <span className="pd-tax-note">Incl. of all taxes</span>
            </div>

            <div className="pd-block">
              <div className="pd-label-row">
                <span>
                  Color: <span className="pd-label-muted">{color}</span>
                </span>
              </div>
              <div className="pd-colors">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    title={c.name}
                    className={`pd-swatch ${color === c.name ? "active" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="pd-block">
              <div className="pd-label-row">
                <span>Select Size</span>
                <span className="pd-label-muted">Selected: {size}</span>
              </div>
              <div className="pd-sizes">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`pd-size-btn ${size === s ? "active" : ""}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pd-pincode-box">
              <div className="pd-pincode-head">
                <MapPin size={14} /> Delivery & Pincode Check
              </div>
              <div className="pd-pincode-row">
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="Enter 6-digit pincode (e.g. 380001)"
                  className="pd-pincode-input"
                />
                <button type="button" onClick={checkPincode} className="pd-check-btn">
                  Check
                </button>
              </div>
              {pinMsg && (
                <p className={`pd-pin-msg ${pinMsg.ok ? "ok" : "err"}`}>{pinMsg.text}</p>
              )}
            </div>

            <div className="pd-trust-grid">
              <div className="pd-trust-card">
                <Truck size={15} />
                <span>Free Shipping</span>
              </div>
              <div className="pd-trust-card">
                <RotateCcw size={15} />
                <span>7-Day Exchange</span>
              </div>
              <div className="pd-trust-card">
                <ShieldCheck size={15} />
                <span>Quality Checked</span>
              </div>
            </div>
          </div>

          <div className="pd-footer">
            <button
              type="button"
              onClick={() => onToggleWish(product.id)}
              aria-label="Toggle wishlist"
              className="pd-wish-btn"
            >
              <Heart size={18} fill={isWished ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToBag(product);
                onClose();
              }}
              className="pd-add-btn"
            >
              Add to Bag — {size}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}