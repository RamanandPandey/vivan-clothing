import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, MapPin, Package, Plus, Shield, Trash2, User } from "lucide-react";
import { formatInr } from "../data/catalog";
import type { OrderRecord } from "../components/AccountDashboardModal";

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  pincode: string;
  line: string;
}

interface AccountPageProps {
  user: UserProfile | null;
  orders: OrderRecord[];
  addresses: SavedAddress[];
  onAddAddress: (addr: Omit<SavedAddress, "id">) => void;
  onDeleteAddress: (id: string) => void;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

export function AccountPage({
  user,
  orders,
  addresses,
  onAddAddress,
  onDeleteAddress,
  onLogout,
  onOpenAdmin,
}: AccountPageProps) {
  const navigate = useNavigate();
  const [label, setLabel] = useState("Home");
  const [pincode, setPincode] = useState("380001");
  const [line, setLine] = useState("");

  if (!user) {
    return (
      <section className="mx-auto min-h-[70vh] max-w-[760px] px-5 py-16 text-center lg:px-10">
        <div className="rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-10 dark:border-[#262930] dark:bg-[#15171B]">
          <User className="mx-auto size-10 text-[#B87A4B]" />
          <h1 className="mt-4 text-2xl font-bold tracking-tight">Sign in to your account</h1>
          <p className="mt-2 text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
            View your order history, saved addresses, and dispatch status.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/login"
              className="rounded-full bg-[#111214] px-6 py-2.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="rounded-full border border-[#E4E2DD] px-6 py-2.5 text-xs font-semibold hover:border-[#B87A4B] dark:border-[#262930]"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleSaveAddress = (e: FormEvent) => {
    e.preventDefault();
    if (!line.trim() || !pincode.trim()) return;
    onAddAddress({ label: label.trim() || "Home", pincode: pincode.trim(), line: line.trim() });
    setLine("");
  };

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
          <h1 className="mt-2 text-3xl font-bold tracking-tight">My Account</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DD] px-4 py-2 text-xs font-semibold hover:border-[#B87A4B] dark:border-[#262930]"
          >
            <Shield className="size-3.5 text-[#B87A4B]" /> Admin Studio
          </button>
          <button
            type="button"
            onClick={() => {
              onLogout();
              navigate("/");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DD] px-4 py-2 text-xs font-semibold text-red-600 hover:border-red-500 dark:border-[#262930]"
          >
            <LogOut className="size-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-6 dark:border-[#262930] dark:bg-[#15171B]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B87A4B]">Profile</p>
            <h2 className="mt-2 text-xl font-bold">{user.name}</h2>
            <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">{user.email}</p>
            {user.phone && (
              <p className="mt-0.5 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">{user.phone}</p>
            )}
          </div>

          <div className="rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-6 dark:border-[#262930] dark:bg-[#15171B]">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B87A4B]">
              <MapPin className="size-3.5" /> Saved Addresses
            </p>

            <div className="mt-4 space-y-2.5">
              {addresses.length === 0 ? (
                <p className="text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                  No saved addresses yet.
                </p>
              ) : (
                addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#E4E2DD] bg-[#FAF9F7] p-3 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                  >
                    <div>
                      <p className="font-semibold">
                        {addr.label} · {addr.pincode}
                      </p>
                      <p className="mt-0.5 text-[#5A5E66] dark:text-[#9CA3AF]">{addr.line}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteAddress(addr.id)}
                      aria-label="Delete address"
                      className="text-[#5A5E66] hover:text-red-600"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSaveAddress} className="mt-4 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Label (Home / Office)"
                  className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode"
                  className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                />
              </div>
              <input
                value={line}
                onChange={(e) => setLine(e.target.value)}
                placeholder="Street address, landmark, city"
                className="w-full rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#111214] py-2.5 text-xs font-semibold text-[#FAF9F7] transition hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
              >
                <Plus className="size-3.5" /> Save Address
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-6 dark:border-[#262930] dark:bg-[#15171B]">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B87A4B]">
            <Package className="size-3.5" /> Order History ({orders.length})
          </p>

          {orders.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#E4E2DD] p-10 text-center dark:border-[#262930]">
              <p className="text-sm font-semibold">No orders placed yet</p>
              <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                Once you place an order, it will appear here with dispatch updates.
              </p>
              <Link
                to="/"
                className="mt-4 inline-flex rounded-full bg-[#111214] px-5 py-2 text-xs font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#E4E2DD] bg-[#FAF9F7] p-4 dark:border-[#262930] dark:bg-[#0B0C0E]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold">{order.id}</p>
                      <p className="text-[11px] text-[#5A5E66] dark:text-[#9CA3AF]">
                        {order.date} · {order.itemsCount} item{order.itemsCount > 1 ? "s" : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex rounded-full border border-[#B87A4B]/40 bg-[#B87A4B]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#B87A4B]">
                        {order.status}
                      </span>
                      <p className="mt-1 text-sm font-bold tabular-nums">
                        {formatInr(order.totalInr)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 border-t border-[#E4E2DD] pt-2 text-[11px] text-[#5A5E66] dark:border-[#262930] dark:text-[#9CA3AF]">
                    {order.addressSummary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}