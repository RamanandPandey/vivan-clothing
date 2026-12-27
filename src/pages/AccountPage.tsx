import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, MapPin, Package, Plus, Shield, Trash2, User } from "lucide-react";
import { formatInr } from "../data/catalog";
import type { OrderRecord } from "../components/AccountDashboardModal";
import "./AccountPage.css";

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
      <section className="ap-section">
        <div className="ap-guest-wrap">
          <User size={40} color="#0D1B2A" />
          <h1 className="ap-guest-title">Sign in to your account</h1>
          <p className="ap-guest-copy">
            View your order history, saved addresses, and dispatch status.
          </p>
          <div className="ap-guest-actions">
            <Link to="/login" className="ap-primary-btn">
              Sign In
            </Link>
            <Link to="/signup" className="ap-outline-btn">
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
    <section className="ap-section">
      <div className="ap-header">
        <div>
          <Link to="/" className="ap-back-link">
            <ArrowLeft size={14} /> Back to Storefront
          </Link>
          <h1 className="ap-title">My Account</h1>
        </div>
        <div className="ap-header-actions">
          <button type="button" onClick={onOpenAdmin} className="ap-outline-btn">
            <Shield size={14} /> Admin Studio
          </button>
          <button
            type="button"
            onClick={() => {
              onLogout();
              navigate("/");
            }}
            className="ap-logout-btn"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div className="ap-grid">
        <div className="ap-left-col">
          <div className="ap-card">
            <p className="ap-eyebrow">Profile</p>
            <h2 className="ap-user-name">{user.name}</h2>
            <p className="ap-user-meta">{user.email}</p>
            {user.phone && <p className="ap-user-meta">{user.phone}</p>}
          </div>

          <div className="ap-card">
            <p className="ap-eyebrow">
              <MapPin size={14} /> Saved Addresses
            </p>

            <div className="ap-addr-list">
              {addresses.length === 0 ? (
                <p className="ap-muted">No saved addresses yet.</p>
              ) : (
                addresses.map((addr) => (
                  <div key={addr.id} className="ap-addr-item">
                    <div>
                      <p className="ap-addr-label">
                        {addr.label} · {addr.pincode}
                      </p>
                      <p className="ap-addr-line">{addr.line}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteAddress(addr.id)}
                      aria-label="Delete address"
                      className="ap-del-btn"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSaveAddress} className="ap-addr-form">
              <div className="ap-addr-row">
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Label (Home / Office)"
                  className="ap-input"
                />
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode"
                  className="ap-input"
                />
              </div>
              <input
                value={line}
                onChange={(e) => setLine(e.target.value)}
                placeholder="Street address, landmark, city"
                className="ap-input"
              />
              <button type="submit" className="ap-primary-btn" style={{ width: "100%" }}>
                <Plus size={14} /> Save Address
              </button>
            </form>
          </div>
        </div>

        <div className="ap-card">
          <p className="ap-eyebrow">
            <Package size={14} /> Order History ({orders.length})
          </p>

          {orders.length === 0 ? (
            <div className="ap-empty-orders">
              <p className="ap-empty-orders-title">No orders placed yet</p>
              <p className="ap-muted" style={{ marginTop: 6 }}>
                Once you place an order, it will appear here with dispatch updates.
              </p>
              <Link to="/" className="ap-primary-btn" style={{ marginTop: 18 }}>
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="ap-orders-list">
              {orders.map((order) => (
                <div key={order.id} className="ap-order-item">
                  <div className="ap-order-top">
                    <div>
                      <p className="ap-order-id">{order.id}</p>
                      <p className="ap-order-meta">
                        {order.date} · {order.itemsCount} item{order.itemsCount > 1 ? "s" : ""}
                      </p>
                    </div>
                    <div className="ap-order-right">
                      <span className="ap-status-badge">{order.status}</span>
                      <p className="ap-order-total">{formatInr(order.totalInr)}</p>
                    </div>
                  </div>
                  <p className="ap-order-addr">{order.addressSummary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}