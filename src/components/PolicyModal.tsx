import { X } from "lucide-react";

export type PolicyKey =
  | "About Us"
  | "Careers"
  | "Contact"
  | "Shipping"
  | "Returns"
  | "Privacy"
  | "Terms";

const CONTENT: Record<PolicyKey, { subtitle: string; body: string[] }> = {
  "About Us": {
    subtitle: "Ahmedabad Flagship Studio",
    body: [
      "Vivan Clothing is a contemporary Indian apparel house designed in Ahmedabad, blending minimalist luxury silhouettes with breathable, everyday fabrics.",
      "Every piece across our Men, Women, Kids, and Lookbook capsules is finished in small batches with strict quality checks before dispatch.",
    ],
  },
  Careers: {
    subtitle: "Build With Vivan",
    body: [
      "We are always looking for pattern makers, textile designers, stylists, and full-stack engineers based in Ahmedabad or working remotely across India.",
      "Share your portfolio or CV at careers@vivanclothing.in.",
    ],
  },
  Contact: {
    subtitle: "Studio & Concierge Support",
    body: [
      "Email: support@vivanclothing.in",
      "WhatsApp Concierge: +91 96087 18780 (Mon–Sat, 10:00 AM – 7:00 PM IST)",
      "Studio Address: SG Highway Flagship Zone, Ahmedabad, Gujarat — 380015",
    ],
  },
  Shipping: {
    subtitle: "Pan-India Insured Dispatch",
    body: [
      "Ahmedabad Express: 1–2 business days.",
      "West Zone Priority (Gujarat / Maharashtra): 2–4 business days.",
      "Standard Pan-India Shipping: 4–6 business days. Free shipping on all prepaid orders.",
    ],
  },
  Returns: {
    subtitle: "7-Day Easy Exchange & Return",
    body: [
      "Unworn garments with original tags can be exchanged or returned within 7 days of delivery.",
      "Reverse pickup is arranged across serviceable Indian pincodes. Refunds are typically processed within 5–7 business days after inspection.",
    ],
  },
  Privacy: {
    subtitle: "Data & Privacy Policy",
    body: [
      "We collect only the information needed to fulfill your orders, save your wishlist, and provide delivery updates.",
      "Your personal details are never sold to third-party advertisers. In this preview build, cart, wishlist, and account data stay stored locally in your browser.",
    ],
  },
  Terms: {
    subtitle: "Terms of Service",
    body: [
      "All prices listed on Vivan Clothing are in Indian Rupees (₹) and inclusive of applicable taxes.",
      "Orders are confirmed once verified by our Ahmedabad studio. Product colors may vary slightly depending on screen calibration.",
    ],
  },
};

interface PolicyModalProps {
  policy: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;
  const info = CONTENT[policy];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-[#E4E2DD] bg-[#FAF9F7] p-6 text-[#111214] dark:border-[#262930] dark:bg-[#0B0C0E] dark:text-[#F5F6F8] sm:p-8">
        <div className="flex items-start justify-between border-b border-[#E4E2DD] pb-4 dark:border-[#262930]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B87A4B]">
              {info.subtitle}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">{policy}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-[#E4E2DD] p-1.5 hover:border-[#B87A4B] dark:border-[#262930]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#5A5E66] dark:text-[#9CA3AF]">
          {info.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-[#111214] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F7] hover:bg-[#B87A4B] dark:bg-[#D49A6A] dark:text-[#0B0C0E]"
        >
          Close
        </button>
      </div>
    </div>
  );
}