import { ArrowLeft, Heart } from "lucide-react";
import { CATEGORY_META, formatInr, type CategoryKey, type ProductItem } from "../data/catalog";
import "./CategoryDetailPage.css";

interface CategoryDetailPageProps {
  category: Exclude<CategoryKey, "All"> | null;
  products: ProductItem[];
  wishlistIds: string[];
  onBack: () => void;
  onToggleWish: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function CategoryDetailPage({
  category,
  products,
  wishlistIds,
  onBack,
  onToggleWish,
  onAddToBag,
  onSelectProduct,
}: CategoryDetailPageProps) {
  if (!category) return null;

  const meta = CATEGORY_META[category];
  const list = products.filter((p) => p.category === category);

  return (
    <section className="cd-section">
      <button type="button" onClick={onBack} className="cd-back-btn">
        <ArrowLeft size={14} /> Back to Storefront
      </button>

      <div className="cd-banner">
        <img src={meta.coverUrl} alt={meta.title} />
        <div className="cd-banner-overlay">
          <p className="cd-eyebrow">{list.length} Curated Pieces</p>
          <h1 className="cd-title">{meta.title} Collection</h1>
          <p className="cd-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="cd-grid">
        {list.map((item) => {
          const wished = wishlistIds.includes(item.id);
          return (
            <article
              key={item.id}
              onClick={() => onSelectProduct(item)}
              className="cd-card"
            >
              <div className="cd-media">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== item.fallbackUrl) {
                      e.currentTarget.src = item.fallbackUrl;
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWish(item.id);
                  }}
                  aria-label="Toggle wishlist"
                  className="cd-wish-btn"
                >
                  <Heart
                    size={16}
                    fill={wished ? "#F8FAFC" : "none"}
                    color={wished ? "#F8FAFC" : "#FFFFFF"}
                  />
                </button>
              </div>

              <div className="cd-body">
                <div>
                  <span className="cd-tag">{item.tag}</span>
                  <h2 className="cd-item-title">{item.name}</h2>
                  <p className="cd-price">{formatInr(item.priceInr)}</p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToBag(item);
                  }}
                  className="cd-add-btn"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}