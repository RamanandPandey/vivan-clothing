import { useState } from "react";
import { X, Heart, Search, User, Trash2 } from "lucide-react";
import { PRODUCTS, formatInr, type ProductItem } from "../data/catalog";
import "./UtilityModals.css";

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
    <div className="um-backdrop um-backdrop-top" onClick={onClose}>
      <div className="um-modal um-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="um-head">
          <Search size={18} color="#52606D" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bandhgala, kurta, linen, kids..."
            className="um-search-input"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="um-icon-btn">
            <X size={16} />
          </button>
        </div>

        <div className="um-list">
          {matches.length === 0 ? (
            <p className="um-empty" style={{ padding: "12px 4px" }}>
              No matching pieces found.
            </p>
          ) : (
            matches.map((item) => {
              const wished = wishlistIds.includes(item.id);
              return (
                <div key={item.id} className="um-row-card">
                  <div className="um-row-left">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      onError={(e) => {
                        if (e.currentTarget.src !== item.fallbackUrl) {
                          e.currentTarget.src = item.fallbackUrl;
                        }
                      }}
                      className="um-thumb"
                    />
                    <div>
                      <p className="um-item-title">{item.name}</p>
                      <p className="um-item-meta">
                        {item.category} · {formatInr(item.priceInr)}
                      </p>
                    </div>
                  </div>
                  <div className="um-row-actions">
                    <button
                      type="button"
                      onClick={() => onToggleWish(item.id)}
                      aria-label="Toggle wishlist"
                      className="um-wish-btn"
                    >
                      <Heart size={14} fill={wished ? "currentColor" : "none"} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToBag(item);
                        onClose();
                      }}
                      className="um-primary-btn"
                    >
                      Add
                    </button>
                  </div>
                </div>
              );
            })
          )}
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
    <div className="um-backdrop um-backdrop-end" onClick={onClose}>
      <aside className="um-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="um-head um-drawer-head">
          <h2 className="um-head-title">
            <Heart size={16} /> Wishlist ({saved.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="um-icon-btn"
          >
            <X size={16} />
          </button>
        </div>

        <div className="um-drawer-body">
          {saved.length === 0 ? (
            <p className="um-empty">
              No saved items yet. Tap the heart icon on any piece to save it here.
            </p>
          ) : (
            saved.map((item) => (
              <div key={item.id} className="um-row-card">
                <div className="um-row-left">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackUrl) {
                        e.currentTarget.src = item.fallbackUrl;
                      }
                    }}
                    className="um-thumb um-thumb-lg"
                  />
                  <div>
                    <p className="um-item-title">{item.name}</p>
                    <p className="um-item-meta">{formatInr(item.priceInr)}</p>
                  </div>
                </div>
                <div className="um-row-actions">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(item);
                      onClose();
                    }}
                    className="um-primary-btn"
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWish(item.id)}
                    aria-label="Remove from wishlist"
                    className="um-remove-btn"
                  >
                    <Trash2 size={15} />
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
    <div className="um-backdrop" onClick={onClose}>
      <div className="um-modal um-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="um-head">
          <h2 className="um-head-title">
            <User size={16} /> Account
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account"
            className="um-icon-btn"
          >
            <X size={16} />
          </button>
        </div>

        {signedIn ? (
          <div className="um-signed-in">
            <p className="um-item-title">Signed in as {phone}</p>
            <p className="um-empty" style={{ marginTop: 6 }}>
              Your Ahmedabad studio orders & wishlist are synced locally.
            </p>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setPhone("");
              }}
              className="um-outline-btn-full"
              style={{ marginTop: 18 }}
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
            className="um-form"
          >
            <div>
              <label className="um-label">Phone or Email</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="um-input"
              />
            </div>
            <button type="submit" className="um-primary-btn um-primary-btn-full">
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}