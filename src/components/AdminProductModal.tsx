import { useState, type ChangeEvent, type FormEvent } from "react";
import { X, Plus, Trash2, Shield, Upload, Image as ImageIcon } from "lucide-react";
import heroFallback from "../assets/hero.png";
import {
  CATEGORY_ORDER,
  DEFAULT_COLORS,
  formatInr,
  type CategoryKey,
  type ProductColor,
  type ProductItem,
} from "../data/catalog";
import "./AdminProductModal.css";

interface AdminProductModalProps {
  open: boolean;
  onClose: () => void;
  products: ProductItem[];
  onAddProduct: (item: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  brandLogoUrl: string;
  onChangeBrandLogo: (url: string) => void;
}

function readFilesAsDataUrls(files: FileList | null): Promise<string[]> {
  if (!files || files.length === 0) return Promise.resolve([]);
  return Promise.all(
    Array.from(files).map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    )
  );
}

export function AdminProductModal({
  open,
  onClose,
  products,
  onAddProduct,
  onDeleteProduct,
  brandLogoUrl,
  onChangeBrandLogo,
}: AdminProductModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Exclude<CategoryKey, "All">>("Men");
  const [priceInr, setPriceInr] = useState("15900");
  const [tag, setTag] = useState("NEW");
  const [imageUrl, setImageUrl] = useState("");
  const [gallery, setGallery] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<ProductColor[]>(DEFAULT_COLORS.slice(0, 2));
  const [customColorName, setCustomColorName] = useState("");
  const [customColorHex, setCustomColorHex] = useState("#0D1B2A");

  if (!open) return null;

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const [dataUrl] = await readFilesAsDataUrls(e.target.files);
    if (dataUrl) onChangeBrandLogo(dataUrl);
  };

  const handleGalleryUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const uploaded = (await readFilesAsDataUrls(e.target.files)).filter(Boolean);
    if (!uploaded.length) return;
    setGallery((prev) => [...prev, ...uploaded]);
    if (!imageUrl) setImageUrl(uploaded[0]);
  };

  const toggleColor = (color: ProductColor) => {
    setSelectedColors((prev) =>
      prev.some((c) => c.name === color.name)
        ? prev.filter((c) => c.name !== color.name)
        : [...prev, color]
    );
  };

  const addCustomColor = () => {
    const cleanName = customColorName.trim();
    if (!cleanName) return;
    const item = { name: cleanName, hex: customColorHex };
    setSelectedColors((prev) =>
      prev.some((c) => c.name.toLowerCase() === cleanName.toLowerCase())
        ? prev
        : [...prev, item]
    );
    setCustomColorName("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const price = Number(priceInr);
    if (!name.trim() || !Number.isFinite(price) || price <= 0) return;

    const cover = imageUrl.trim() || gallery[0] || heroFallback;
    const fullGallery = Array.from(new Set([cover, ...gallery, heroFallback].filter(Boolean)));

    const newItem: ProductItem = {
      id: `v-custom-${Date.now()}`,
      name: name.trim(),
      category,
      priceInr: Math.round(price),
      tag: tag.trim() || "NEW",
      imageUrl: cover,
      fallbackUrl: heroFallback,
      gallery: fullGallery,
      colors: selectedColors.length ? selectedColors : DEFAULT_COLORS,
    };

    onAddProduct(newItem);
    setName("");
    setPriceInr("15900");
    setImageUrl("");
    setGallery([]);
  };

  return (
    <div className="am-backdrop" onClick={onClose}>
      <div className="am-modal" onClick={(e) => e.stopPropagation()}>
        <div className="am-head">
          <h2 className="am-title">
            <Shield size={16} /> Admin Studio Manager ({products.length})
          </h2>
          <button type="button" onClick={onClose} aria-label="Close admin" className="am-close-btn">
            <X size={16} />
          </button>
        </div>

        <div className="am-body">
          <div className="am-logo-card">
            <div className="am-logo-left">
              {brandLogoUrl ? (
                <img src={brandLogoUrl} alt="Vivan Logo" className="am-logo-img" />
              ) : (
                <div className="am-logo-mark">V</div>
              )}
              <div>
                <p className="am-card-title">Brand Logo</p>
                <p className="am-card-sub">
                  Upload PNG/SVG/JPG from PC or reset to default V mark.
                </p>
              </div>
            </div>
            <div className="am-logo-actions">
              <label className="am-upload-btn">
                <Upload size={14} /> Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  style={{ display: "none" }}
                />
              </label>
              {brandLogoUrl && (
                <button
                  type="button"
                  onClick={() => onChangeBrandLogo("")}
                  className="am-reset-btn"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="am-form">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product Name (e.g. Royal Silk Sherwani)"
              className="am-input am-span-2"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Exclude<CategoryKey, "All">)}
              className="am-select"
            >
              {CATEGORY_ORDER.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              required
              type="number"
              min={100}
              value={priceInr}
              onChange={(e) => setPriceInr(e.target.value)}
              placeholder="Price in INR"
              className="am-input"
            />
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Tag (e.g. NEW / WINTER)"
              className="am-input"
            />
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Cover Image URL (optional)"
              className="am-input"
            />

            <div className="am-gallery-box am-span-2">
              <div className="am-gallery-head">
                <span className="am-gallery-label">
                  <ImageIcon size={14} /> Gallery Photos ({gallery.length})
                </span>
                <label className="am-choose-btn">
                  Choose Photos
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
              {gallery.length > 0 && (
                <div className="am-thumbs">
                  {gallery.map((src, idx) => (
                    <img
                      key={`${idx}-${src.slice(0, 20)}`}
                      src={src}
                      alt={`Gallery ${idx + 1}`}
                      className="am-thumb"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="am-colors-box am-span-2">
              <p className="am-card-title" style={{ textTransform: "none", letterSpacing: 0 }}>
                Colors
              </p>
              <div className="am-color-pills">
                {DEFAULT_COLORS.map((c) => {
                  const active = selectedColors.some((sc) => sc.name === c.name);
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => toggleColor(c)}
                      className={`am-color-pill ${active ? "active" : ""}`}
                    >
                      <span className="am-color-dot" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  );
                })}
              </div>
              <div className="am-custom-color-row">
                <input
                  value={customColorName}
                  onChange={(e) => setCustomColorName(e.target.value)}
                  placeholder="Custom color name"
                  className="am-custom-input"
                />
                <input
                  type="color"
                  value={customColorHex}
                  onChange={(e) => setCustomColorHex(e.target.value)}
                  className="am-color-picker"
                />
                <button type="button" onClick={addCustomColor} className="am-add-color-btn">
                  + Color
                </button>
              </div>
            </div>

            <button type="submit" className="am-submit-btn am-span-2">
              <Plus size={15} /> Add Product to Catalog
            </button>
          </form>

          <div className="am-list">
            {products.map((item) => (
              <div key={item.id} className="am-list-row">
                <div className="am-list-info">
                  <span className="am-list-name">{item.name}</span>
                  <span className="am-list-meta">
                    {item.category} · {formatInr(item.priceInr)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProduct(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="am-del-btn"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}