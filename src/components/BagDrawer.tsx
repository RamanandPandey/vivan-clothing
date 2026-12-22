import { X, Plus, Minus, Trash2 } from "lucide-react";
import { formatInr, type ProductItem } from "../data/catalog";

export interface BagLine {
  product: ProductItem;
  qty: number;
}

interface BagDrawerProps {
  open: boolean;
  lines: BagLine[];
  onClose: () => void;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
}

export function BagDrawer({ open, lines, onClose, onInc, onDec, onRemove }: BagDrawerProps) {
  if (!open) return null;

  const subtotal = lines.reduce((sum, l) => sum + l.product.priceInr * l.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]">
      <aside className="flex h-full w-full max-w-md flex-col border-l border-[#E4E2DD] bg-[#FAF9F7] text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8]">
        <div className="flex items-center justify-between border-b border-[#E4E2DD] px-6 py-4 dark:border-[#262930]">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em]">Shopping Bag</h2>
          <button type="button" onClick={onClose} aria-label="Close bag" className="p-1.5 hover:text-[#B87A4B]">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <p className="text-sm text-[#5A5E66] dark:text-[#9CA3AF]">Your bag is empty.</p>
          ) : (
            lines.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4E2DD] bg-[#F2F1EE] p-4 dark:border-[#262930] dark:bg-[#15171B]"
              >
                <div>
                  <p className="text-sm font-semibold">{product.name}</p>
                  <p className="mt-1 text-xs font-medium text-[#B87A4B] tabular-nums">
                    {formatInr(product.priceInr)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => onDec(product.id)} aria-label="Decrease quantity" className="rounded-full border border-[#E4E2DD] p-1 dark:border-[#262930]">
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-5 text-center text-xs font-semibold tabular-nums">{qty}</span>
                  <button type="button" onClick={() => onInc(product.id)} aria-label="Increase quantity" className="rounded-full border border-[#E4E2DD] p-1 dark:border-[#262930]">
                    <Plus className="size-3.5" />
                  </button>
                  <button type="button" onClick={() => onRemove(product.id)} aria-label="Remove item" className="ml-1 p-1 text-[#5A5E66] hover:text-red-500">
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#E4E2DD] px-6 py-5 dark:border-[#262930]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatInr(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={lines.length === 0}
            className="mt-4 w-full rounded-full bg-[#111214] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] disabled:opacity-40 dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
          >
            Proceed to Checkout (Next)
          </button>
        </div>
      </aside>
    </div>
  );
}