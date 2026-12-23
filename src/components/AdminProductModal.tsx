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
  const [customColorHex, setCustomColorHex] = useState("#B87A4B");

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        <div className="flex items-center justify-between border-b border-[#E4E2DD] px-6 py-4 dark:border-[#262930]">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em]">
            <Shield className="size-4 text-[#B87A4B]" /> Admin Studio Manager ({products.length})
          </h2>
          <button type="button" onClick={onClose} aria-label="Close admin" className="p-1 hover:text-[#B87A4B]">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B]">
            <div className="flex items-center gap-3">
              {brandLogoUrl ? (
                <img
                  src={brandLogoUrl}
                  alt="Vivan Logo"
                  className="size-11 rounded-xl border border-[#E4E2DD] bg-white p-1 object-contain"
                />
              ) : (
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#111214] text-sm font-bold text-[#FAF9F7]">
                  V
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Brand Logo</p>
                <p className="text-[11px] text-[#5A5E66] dark:text-[#9CA3AF]">
                  Upload PNG/SVG/JPG from PC or reset to default V mark.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#111214] px-3.5 py-2 text-xs font-semibold text-[#FAF9F7] dark:bg-[#D49A6A] dark:text-[#0B0C0E]">
                <Upload className="size-3.5" /> Upload Logo
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
              {brandLogoUrl && (
                <button
                  type="button"
                  onClick={() => onChangeBrandLogo("")}
                  className="rounded-full border border-[#E4E2DD] px-3 py-2 text-xs dark:border-[#262930]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-3 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B] sm:grid-cols-2"
          >
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product Name (e.g. Royal Silk Sherwani)"
              className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E] sm:col-span-2"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Exclude<CategoryKey, "All">)}
              className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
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
              className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
            />
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Tag (e.g. NEW / WINTER)"
              className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
            />
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Cover Image URL (optional)"
              className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] px-3 py-2 text-xs dark:border-[#262930] dark:bg-[#0B0C0E]"
            />

            <div className="rounded-xl border border-dashed border-[#B87A4B]/60 bg-[#FAF9F7] p-3 dark:bg-[#0B0C0E] sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <ImageIcon className="size-3.5 text-[#B87A4B]" /> Gallery Photos ({gallery.length})
                </span>
                <label className="cursor-pointer rounded-full border border-[#B87A4B] px-3 py-1 text-[11px] font-semibold text-[#B87A4B]">
                  Choose Photos
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {gallery.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {gallery.map((src, idx) => (
                    <img
                      key={`${idx}-${src.slice(0, 20)}`}
                      src={src}
                      alt={`Gallery ${idx + 1}`}
                      className="size-14 rounded-lg border border-[#E4E2DD] object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E4E2DD] bg-[#FAF9F7] p-3 dark:border-[#262930] dark:bg-[#0B0C0E] sm:col-span-2">
              <p className="text-xs font-semibold">Colors</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEFAULT_COLORS.map((c) => {
                  const active = selectedColors.some((sc) => sc.name === c.name);
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => toggleColor(c)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] ${
                        active ? "border-[#B87A4B] bg-[#B87A4B]/15 font-semibold" : "border-[#E4E2DD]"
                      }`}
                    >
                      <span className="size-3 rounded-full border" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <input
                  value={customColorName}
                  onChange={(e) => setCustomColorName(e.target.value)}
                  placeholder="Custom color name"
                  className="rounded-lg border border-[#E4E2DD] bg-transparent px-2.5 py-1 text-xs"
                />
                <input
                  type="color"
                  value={customColorHex}
                  onChange={(e) => setCustomColorHex(e.target.value)}
                  className="h-7 w-10 rounded border-0 bg-transparent"
                />
                <button
                  type="button"
                  onClick={addCustomColor}
                  className="rounded-lg border border-[#B87A4B] px-3 py-1 text-xs font-semibold text-[#B87A4B]"
                >
                  + Color
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111214] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E] sm:col-span-2"
            >
              <Plus className="size-3.5" /> Add Product to Catalog
            </button>
          </form>

          <div className="space-y-2">
            {products.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-2.5 text-xs dark:border-[#262930] dark:bg-[#15171B]"
              >
                <div className="truncate">
                  <span className="font-semibold">{item.name}</span>
                  <span className="ml-2 text-[#B87A4B]">
                    {item.category} · {formatInr(item.priceInr)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProduct(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="p-1 text-[#5A5E66] hover:text-red-500"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}