import { useEffect, useState } from "react";
import { X, User, MapPin, Package, Plus, Trash2, CheckCircle2, LogOut } from "lucide-react";

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  id: string;
  date: string;
  totalInr: number;
  itemsCount: number;
  status: "Confirmed" | "Packed" | "Dispatched";
  addressSummary: string;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

const USER_KEY = "vivan_user";
const ADDR_KEY = "vivan_addresses";
const ORDERS_KEY = "vivan_orders";

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Ramanand Pandey",
    phone: "+91 96087 18780",
    line1: "SG Highway Flagship Zone",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380015",
    isDefault: true,
  },
];

interface AccountDashboardModalProps {
  open: boolean;
  onClose: () => void;
  orders: OrderRecord[];
  onSelectAddressForCheckout?: (addr: SavedAddress) => void;
}

export function AccountDashboardModal({
  open,
  onClose,
  orders,
  onSelectAddressForCheckout,
}: AccountDashboardModalProps) {
  const [tab, setTab] = useState<"profile" | "addresses" | "orders">("profile");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  });

  const [addresses, setAddresses] = useState<SavedAddress[]>(() => {
    if (typeof window === "undefined") return DEFAULT_ADDRESSES;
    try {
      const parsed = JSON.parse(localStorage.getItem(ADDR_KEY) || "null");
      return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_ADDRESSES;
    } catch {
      return DEFAULT_ADDRESSES;
    }
  });

  const [formAuth, setFormAuth] = useState({ name: "", email: "", phone: "" });
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: "Home",
    fullName: "",
    phone: "",
    line1: "",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "",
  });

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ADDR_KEY, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  if (!open) return null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formAuth.phone.trim()) return;
    setUser({
      name: formAuth.name.trim() || "Vivan Member",
      email: formAuth.email.trim() || "member@vivanclothing.in",
      phone: formAuth.phone.trim(),
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(newAddr.pincode.trim())) return;
    const item: SavedAddress = {
      id: `addr-${Date.now()}`,
      ...newAddr,
      pincode: newAddr.pincode.trim(),
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [item, ...prev]);
    setNewAddr({
      label: "Home",
      fullName: "",
      phone: "",
      line1: "",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "",
    });
    setShowAddAddr(false);
  };

  const setDefaultAddr = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const deleteAddr = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E2DD] px-6 py-4 dark:border-[#262930]">
          <div className="flex items-center gap-2.5">
            <User className="size-4 text-[#B87A4B]" />
            <h2 className="text-sm font-bold uppercase tracking-[0.18em]">
              {user ? `Account — ${user.name}` : "Vivan Account"}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close account" className="p-1 hover:text-[#B87A4B]">
            <X className="size-4" />
          </button>
        </div>

        {!user ? (
          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="mx-auto max-w-md">
              <div className="mb-6 flex rounded-full border border-[#E4E2DD] bg-[#F2F1EE] p-1 dark:border-[#262930] dark:bg-[#15171B]">
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className={`w-1/2 rounded-full py-2 text-xs font-semibold transition ${
                    authMode === "login"
                      ? "bg-[#111214] text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                      : "text-[#5A5E66]"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("signup")}
                  className={`w-1/2 rounded-full py-2 text-xs font-semibold transition ${
                    authMode === "signup"
                      ? "bg-[#111214] text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                      : "text-[#5A5E66]"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider">Full Name</label>
                    <input
                      required
                      value={formAuth.name}
                      onChange={(e) => setFormAuth({ ...formAuth, name: e.target.value })}
                      placeholder="Ramanand Pandey"
                      className="mt-1.5 w-full rounded-xl border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-2.5 text-sm dark:border-[#262930] dark:bg-[#15171B]"
                    />
                  </div>
                )}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider">Phone / WhatsApp</label>
                  <input
                    required
                    value={formAuth.phone}
                    onChange={(e) => setFormAuth({ ...formAuth, phone: e.target.value })}
                    placeholder="+91 96087 18780"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-2.5 text-sm dark:border-[#262930] dark:bg-[#15171B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    value={formAuth.email}
                    onChange={(e) => setFormAuth({ ...formAuth, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-2.5 text-sm dark:border-[#262930] dark:bg-[#15171B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#111214] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                >
                  {authMode === "login" ? "Continue to Account" : "Create Vivan Account"}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex gap-2 border-b border-[#E4E2DD] px-6 py-3 dark:border-[#262930]">
              {(
                [
                  { id: "profile", label: "Profile", icon: User },
                  { id: "addresses", label: `Addresses (${addresses.length})`, icon: MapPin },
                  { id: "orders", label: `Orders (${orders.length})`, icon: Package },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    tab === id
                      ? "bg-[#111214] text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                      : "border border-[#E4E2DD] text-[#5A5E66] dark:border-[#262930]"
                  }`}
                >
                  <Icon className="size-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {tab === "profile" && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-5 dark:border-[#262930] dark:bg-[#15171B]">
                    <p className="text-xs uppercase tracking-wider text-[#B87A4B]">Member Details</p>
                    <p className="mt-2 text-lg font-bold">{user.name}</p>
                    <p className="text-sm text-[#5A5E66] dark:text-[#9CA3AF]">{user.phone}</p>
                    <p className="text-sm text-[#5A5E66] dark:text-[#9CA3AF]">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUser(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DD] px-4 py-2 text-xs font-semibold hover:border-red-500 hover:text-red-500 dark:border-[#262930]"
                  >
                    <LogOut className="size-3.5" /> Sign Out
                  </button>
                </div>
              )}

              {tab === "addresses" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                      Manage delivery addresses with 6-digit pincodes.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAddAddr((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111214] px-4 py-1.5 text-xs font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
                    >
                      <Plus className="size-3.5" /> Add Address
                    </button>
                  </div>

                  {showAddAddr && (
                    <form
                      onSubmit={handleAddAddress}
                      className="grid gap-3 rounded-2xl border border-[#B87A4B]/50 bg-[#F2F1EE] p-4 dark:bg-[#15171B] sm:grid-cols-2"
                    >
                      <input
                        required
                        placeholder="Label (Home / Office)"
                        value={newAddr.label}
                        onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <input
                        required
                        placeholder="Full Name"
                        value={newAddr.fullName}
                        onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <input
                        required
                        placeholder="Phone (+91...)"
                        value={newAddr.phone}
                        onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <input
                        required
                        placeholder="6-digit Pincode"
                        value={newAddr.pincode}
                        onChange={(e) =>
                          setNewAddr({ ...newAddr, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })
                        }
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <input
                        required
                        placeholder="Street / House / Landmark"
                        value={newAddr.line1}
                        onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E] sm:col-span-2"
                      />
                      <input
                        required
                        placeholder="City"
                        value={newAddr.city}
                        onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <input
                        required
                        placeholder="State"
                        value={newAddr.state}
                        onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                        className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-[#B87A4B] py-2 text-xs font-semibold text-white sm:col-span-2"
                      >
                        Save Address
                      </button>
                    </form>
                  )}

                  <div className="space-y-3">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B]"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase text-[#B87A4B]">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="size-3" /> Default
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-semibold">
                            {addr.fullName} · {addr.phone}
                          </p>
                          <p className="text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                            {addr.line1}, {addr.city}, {addr.state} — <strong>{addr.pincode}</strong>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {onSelectAddressForCheckout && (
                            <button
                              type="button"
                              onClick={() => {
                                onSelectAddressForCheckout(addr);
                                onClose();
                              }}
                              className="rounded-full border border-[#B87A4B] px-3 py-1 text-[11px] font-semibold text-[#B87A4B]"
                            >
                              Use Address
                            </button>
                          )}
                          {!addr.isDefault && (
                            <button
                              type="button"
                              onClick={() => setDefaultAddr(addr.id)}
                              className="rounded-full border border-[#E4E2DD] px-3 py-1 text-[11px] dark:border-[#262930]"
                            >
                              Set Default
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteAddr(addr.id)}
                            aria-label="Delete address"
                            className="p-1.5 text-[#5A5E66] hover:text-red-500"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "orders" && (
                <div className="space-y-3">
                  {orders.length === 0 ? (
                    <p className="text-sm text-[#5A5E66] dark:text-[#9CA3AF]">
                      No orders placed yet. Add items to bag and complete checkout to see history here.
                    </p>
                  ) : (
                    orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold">{ord.id}</span>
                          <span className="rounded-full bg-[#B87A4B]/15 px-3 py-0.5 text-[11px] font-semibold text-[#B87A4B]">
                            {ord.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">
                          {ord.date} · {ord.itemsCount} item(s) · ₹{ord.totalInr.toLocaleString("en-IN")}
                        </p>
                        <p className="mt-1 text-xs">{ord.addressSummary}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}