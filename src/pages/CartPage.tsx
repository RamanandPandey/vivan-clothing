import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";
import "./CartPage.css";

export interface BagLine {
  product: ProductItem;
  qty: number;
}

interface CartPageProps {
  lines: BagLine[];
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onPlaceOrder: (payload: {
    customerName: string;
    phone: string;
    pincode: string;
    address: string;
    paymentMode: "COD" | "UPI_QR_VERIFY";
  }) => string;
}

export function CartPage({ lines, onInc, onDec, onRemove, onPlaceOrder }: CartPageProps) {
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("380001");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState<"COD" | "UPI_QR_VERIFY">("UPI_QR_VERIFY");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const subtotal = lines.reduce((sum, l) => sum + l.product.priceInr * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 9999 ? 0 : 250;
  const total = subtotal + shipping;
  const totalItems = lines.reduce((s, l) => s + l.qty, 0);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 10 || !address.trim()) {
      setError("Please enter your full name, 10-digit mobile number, and delivery address.");
      return;
    }
    setError(null);
    const orderId = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      pincode: pincode.trim() || "380001",
      address: address.trim(),
      paymentMode,
    });
    setConfirmedOrderId(orderId);
  };

  if (confirmedOrderId) {
    return (
      <section className="cp-section">
        <div className="cp-confirmed">
          <CheckCircle2 size={46} color="#0D1B2A" />
          <p className="cp-count" style={{ marginTop: 14 }}>
            Order Confirmed
          </p>
          <h1 className="cp-confirmed-title">Order #{confirmedOrderId}</h1>
          <p className="cp-confirmed-copy">
            Your order has been placed successfully. You can track status and dispatch details in
            your account.
          </p>
          <div className="cp-confirmed-actions">
            <button type="button" onClick={() => navigate("/account")} className="cp-primary-btn">
              View Order in Account
            </button>
            <Link to="/" className="cp-secondary-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cp-section">
      <div className="cp-header">
        <div>
          <Link to="/" className="cp-back-link">
            <ArrowLeft size={14} /> Back to Storefront
          </Link>
          <h1 className="cp-title">Shopping Bag</h1>
        </div>
        <span className="cp-count">{totalItems} Items</span>
      </div>

      {lines.length === 0 ? (
        <div className="cp-empty">
          <ShoppingBag size={40} color="#0D1B2A" />
          <h2 className="cp-empty-title">Your bag is currently empty</h2>
          <p className="cp-empty-copy">
            Add pieces from our catalog or category collections to get started.
          </p>
          <Link to="/" className="cp-primary-btn" style={{ marginTop: 24 }}>
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="cp-grid">
          <div className="cp-items">
            {lines.map(({ product, qty }) => (
              <div key={product.id} className="cp-item">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  onError={(e) => {
                    if (e.currentTarget.src !== product.fallbackUrl) {
                      e.currentTarget.src = product.fallbackUrl;
                    }
                  }}
                  className="cp-item-img"
                />

                <div className="cp-item-meta">
                  <p className="cp-item-tag">
                    {product.category} · {product.tag}
                  </p>
                  <h2 className="cp-item-title">{product.name}</h2>
                  <p className="cp-item-price">{formatInr(product.priceInr)}</p>
                </div>

                <div className="cp-item-actions">
                  <div className="cp-qty-box">
                    <button
                      type="button"
                      onClick={() => onDec(product.id)}
                      aria-label="Decrease quantity"
                      className="cp-qty-btn"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="cp-qty-val">{qty}</span>
                    <button
                      type="button"
                      onClick={() => onInc(product.id)}
                      aria-label="Increase quantity"
                      className="cp-qty-btn"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="cp-remove-btn"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleCheckout} className="cp-summary">
            <h2 className="cp-summary-title">Order Summary & Dispatch</h2>

            <div className="cp-breakdown">
              <div className="cp-row">
                <span>Subtotal</span>
                <strong>{formatInr(subtotal)}</strong>
              </div>
              <div className="cp-row">
                <span>Shipping (Delhivery)</span>
                <strong>{shipping === 0 ? "FREE" : formatInr(shipping)}</strong>
              </div>
              <div className="cp-row cp-total">
                <span>Total</span>
                <strong>{formatInr(total)}</strong>
              </div>
            </div>

            <div className="cp-fields">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="cp-input"
              />
              <div className="cp-field-row">
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Mobile"
                  className="cp-input"
                />
                <input
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode (e.g. 380001)"
                  className="cp-input"
                />
              </div>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Street / Landmark / City"
                className="cp-textarea"
              />

              <div className="cp-pay-grid">
                <button
                  type="button"
                  onClick={() => setPaymentMode("UPI_QR_VERIFY")}
                  className={`cp-pay-btn ${paymentMode === "UPI_QR_VERIFY" ? "active" : ""}`}
                >
                  UPI / Online
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMode("COD")}
                  className={`cp-pay-btn ${paymentMode === "COD" ? "active" : ""}`}
                >
                  Cash on Delivery
                </button>
              </div>
            </div>

            {error && <p className="cp-error">{error}</p>}

            <button type="submit" className="cp-submit">
              Place Order · {formatInr(total)}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}