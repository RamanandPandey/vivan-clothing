import { useState } from "react";
import { Heart, ArrowUpDown } from "lucide-react";
import { formatInr, type CategoryKey, type ProductItem } from "../data/catalog";
import "./CatalogPreview.css";

const TABS: CategoryKey[] = ["All", "New Launch", "Men", "Women", "Kids", "Lookbook", "Winter Wear"];
type SortKey = "featured" | "price-asc" | "price-desc";

interface CatalogPreviewProps {
  products: ProductItem[];
  activeCategory: CategoryKey;
  onChangeCategory: (cat: CategoryKey) => void;
  onAddToBag: (product: ProductItem) => void;
  onSelectProduct: (product: ProductItem) => void;
  wishlistIds: string[];
  onToggleWish: (id: string) => void;
}

export function CatalogPreview({
  products,
  activeCategory,
  onChangeCategory,
  onAddToBag,
  onSelectProduct,
  wishlistIds,
  onToggleWish,
}: CatalogPreviewProps) {
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const safeProducts = Array.isArray(products) ? products : [];

  const filtered =
    activeCategory === "All"
      ? safeProducts
      : safeProducts.filter((p) => p.category === activeCategory);

  const items = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.priceInr - b.priceInr;
    if (sortBy === "price-desc") return b.priceInr - a.priceInr;
    return 0;
  });

  return (
    <section id="catalog" className="vc-section">
      <div className="vc-header">
        <div>
          <p className="vc-eyebrow">Catalog — {items.length} Pieces</p>
          <h2 className="vc-title">Selected Pieces</h2>
        </div>

        <div className="vc-controls">
          <div className="vc-tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeCategory(tab)}
                className={`vc-tab ${activeCategory === tab ? "active" : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <label className="vc-sort">
            <ArrowUpDown size={14} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="vc-grid">
        {items.map((item) => {
          const wished = wishlistIds.includes(item.id);
          const isHover = hoveredId === item.id;
          const secondaryImg = item.gallery?.[1] || item.imageUrl;
          const hasSecondary = secondaryImg !== item.imageUrl;

          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectProduct(item)}
              className="vc-card"
            >
              <div className="vc-media">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackUrl) {
                      e.currentTarget.src = item.fallbackUrl;
                    }
                  }}
                  className={`primary ${isHover && hasSecondary ? "hidden-hover" : ""}`}
                />
                {hasSecondary && (
                  <img
                    src={secondaryImg}
                    alt={`${item.name} alternate view`}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackUrl) {
                        e.currentTarget.src = item.fallbackUrl;
                      }
                    }}
                    className={`secondary ${isHover ? "visible" : ""}`}
                  />
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWish(item.id);
                  }}
                  aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  className="vc-wish-btn"
                >
                  <Heart
                    size={16}
                    fill={wished ? "#F8FAFC" : "none"}
                    color={wished ? "#F8FAFC" : "#FFFFFF"}
                  />
                </button>
              </div>

              <div className="vc-body">
                <div>
                  <span className="vc-tag">
                    {item.tag} · {item.category}
                  </span>
                  <h3 className="vc-card-title">{item.name}</h3>
                </div>

                <div className="vc-footer">
                  <span className="vc-price">{formatInr(item.priceInr)}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToBag(item);
                    }}
                    className="vc-add-btn"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}