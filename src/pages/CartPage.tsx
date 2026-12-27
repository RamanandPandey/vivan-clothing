import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";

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
      <section className="mx-auto min-h-[70vh] max-w-[900px] px-5 py-16 lg:px-10">
        <div className="rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-8 text-center dark:border-[#262930] dark:bg-[#15171B]">
          <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B87A4B]">
            Order Confirmed
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Order #{confirmedOrderId}</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
            Your order has been placed successfully. You can track status and dispatch details in
            your account.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/account")}
              className="rounded-full bg-[#111214] px-6 py-2.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              View Order in Account
            </button>
            <Link
              to="/"
              className="rounded-full border border-[#E4E2DD] px-6 py-2.5 text-xs font-semibold hover:border-[#B87A4B] dark:border-[#262930]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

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
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Shopping Bag</h1>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B87A4B]">
          {lines.reduce((s, l) => s + l.qty, 0)} Items
        </span>
      </div>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-12 text-center dark:border-[#262930] dark:bg-[#15171B]">
          <ShoppingBag className="mx-auto size-10 text-[#B87A4B]" />
          <h2 className="mt-4 text-xl font-semibold">Your bag is currently empty</h2>
          <p className="mt-2 text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
            Add pieces from our catalog or category collections to get started.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-full bg-[#111214] px-6 py-2.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <div className="space-y-4">
            {lines.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 sm:flex-row sm:items-center dark:border-[#262930] dark:bg-[#15171B]"
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  onError={(e) => {
                    if (e.currentTarget.src !== product.fallbackUrl) {
                      e.currentTarget.src = product.fallbackUrl;
                    }
                  }}
                  className="h-28 w-full rounded-2xl object-cover sm:w-24"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B87A4B]">
                    {product.category} · {product.tag}
                  </p>
                  <h2 className="mt-0.5 text-base font-semibold">{product.name}</h2>
                  <p className="mt-1 text-sm font-bold tabular-nums">
                    {formatInr(product.priceInr)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border border-[#E4E2DD] bg-[#FAF9F7] dark:border-[#262930] dark:bg-[#0B0C0E]">
                    <button
                      type="button"
                      onClick={() => onDec(product.id)}
                      aria-label="Decrease quantity"
                      className="p-2 hover:text-[#B87A4B]"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => onInc(product.id)}
                      aria-label="Increase quantity"
                      className="p-2 hover:text-[#B87A4B]"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="p-2 text-[#5A5E66] hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCheckout}
            className="h-fit space-y-4 rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-6 dark:border-[#262930] dark:bg-[#15171B]"
          >
            <h2 className="text-lg font-bold">Order Summary & Dispatch</h2>

            <div className="space-y-2 border-y border-[#E4E2DD] py-4 text-sm dark:border-[#262930]">
              <div className="flex justify-between">
                <span className="text-[#5A5E66] dark:text-[#9CA3AF]">Subtotal</span>
                <span className="font-semibold tabular-nums">{formatInr(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A5E66] dark:text-[#9CA3AF]">Shipping (Delhivery)</span>
                <span className="font-semibold tabular-nums">
                  {shipping === 0 ? "FREE" : formatInr(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold">
                <span>Total</span>
                <span className="text-[#B87A4B] tabular-nums">{formatInr(total)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2.5 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Mobile"
                  className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2.5 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
                <input
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode (e.g. 380001)"
                  className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2.5 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
              </div>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Street / Landmark / City"
                className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3.5 py-2.5 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
              />

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMode("UPI_QR_VERIFY")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    paymentMode === "UPI_QR_VERIFY"
                      ? "border-[#B87A4B] bg-[#B87A4B]/15 text-[#B87A4B]"
                      : "border-[#E4E2DD] dark:border-[#262930]"
                  }`}
                >
                  UPI / Online
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMode("COD")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    paymentMode === "COD"
                      ? "border-[#B87A4B] bg-[#B87A4B]/15 text-[#B87A4B]"
                      : "border-[#E4E2DD] dark:border-[#262930]"
                  }`}
                >
                  Cash on Delivery
                </button>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#111214] py-3 text-xs font-bold uppercase tracking-wider text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              Place Order · {formatInr(total)}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}