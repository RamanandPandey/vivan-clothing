import { Link } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";
import "./WishlistPage.css";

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
    <section className="wp-section">
      <div className="wp-header">
        <div>
          <Link to="/" className="wp-back-link">
            <ArrowLeft size={14} /> Back to Storefront
          </Link>
          <h1 className="wp-title">Saved Wishlist</h1>
        </div>
        <span className="wp-count">{savedItems.length} Saved</span>
      </div>

      {savedItems.length === 0 ? (
        <div className="wp-empty">
          <Heart size={40} color="#0D1B2A" />
          <h2 className="wp-empty-title">Your wishlist is empty</h2>
          <p className="wp-empty-copy">
            Tap the heart icon on any piece to save it for later.
          </p>
          <Link to="/" className="wp-primary-btn" style={{ marginTop: 24 }}>
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="wp-grid">
          {savedItems.map((item) => (
            <article key={item.id} className="wp-card">
              <div className="wp-media">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackUrl) {
                      e.currentTarget.src = item.fallbackUrl;
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => onToggleWish(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="wp-remove-btn"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="wp-body">
                <div>
                  <span className="wp-tag">{item.category}</span>
                  <h2 className="wp-item-title">{item.name}</h2>
                  <p className="wp-price">{formatInr(item.priceInr)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToBag(item)}
                  className="wp-primary-btn"
                >
                  <ShoppingBag size={14} /> Move to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}