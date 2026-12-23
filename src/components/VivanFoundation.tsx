import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import heroFallback from "../assets/hero.png";
import { CATEGORY_META, type CategoryKey } from "../data/catalog";

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  imageUrl: string;
  fallbackUrl: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "vivan-01",
    eyebrow: "VIVAN FLAGSHIP · AHMEDABAD",
    title: "Crafted for quiet power.",
    subtitle: "Minimalist silhouettes, breathable weaves, and tailored outerwear.",
    ctaLabel: "Explore Vivan",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85",
    fallbackUrl: heroFallback,
    alt: "Vivan Clothing flagship editorial collection",
  },
  {
    id: "vivan-02",
    eyebrow: "TAILORED MEN",
    title: "Sharp lines, zero noise.",
    subtitle: "Structured bandhgalas, silk overshirts, and fine linen separates.",
    ctaLabel: "Shop Men",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1800&q=85",
    fallbackUrl: heroFallback,
    alt: "Vivan tailored menswear",
  },
  {
    id: "vivan-03",
    eyebrow: "WINTER WEAR",
    title: "Warmth in clean form.",
    subtitle: "Obsidian puffers, biker jackets, and heavyweight fleece hoodies.",
    ctaLabel: "Shop Winter",
    imageUrl: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1800&q=85",
    fallbackUrl: heroFallback,
    alt: "Vivan winter wear jackets and hoodies",
  },
];

const TILE_KEYS: Exclude<CategoryKey, "All" | "New Launch">[] = [
  "Men",
  "Women",
  "Kids",
  "Lookbook",
  "Winter Wear",
];

interface VivanFoundationProps {
  onOpenCategoryPage?: (cat: Exclude<CategoryKey, "All">) => void;
}

export function VivanFoundation({ onOpenCategoryPage }: VivanFoundationProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  return (
    <main className="w-full">
      {/* Edge-to-Edge Full-Width Compact Banner (~30% shorter) */}
      <section className="relative h-[380px] w-full overflow-hidden bg-[#0B0C0E] sm:h-[420px] lg:h-[460px]">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.imageUrl}
            alt={slide.alt}
            onError={(e) => {
              if (e.currentTarget.src !== slide.fallbackUrl) {
                e.currentTarget.src = slide.fallbackUrl;
              }
            }}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ${
              idx === activeIndex ? "scale-105 opacity-100" : "scale-100 opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/85 via-[#0B0C0E]/45 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-10 lg:px-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D49A6A]">
            <Sparkles className="size-3.5" /> {current.eyebrow}
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {current.title}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#E5E7EB]/90">{current.subtitle}</p>
          <div className="mt-5 flex items-center gap-4">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F7] px-5 py-2.5 text-xs font-semibold text-[#111214] transition hover:bg-[#D49A6A]"
            >
              {current.ctaLabel} <ArrowRight className="size-4" />
            </a>
            <div className="flex gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? "w-7 bg-[#D49A6A]" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Group Collection Category Tiles (Men, Women, Kids, Lookbook, Winter Wear) */}
      <section id="explore" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-14 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TILE_KEYS.map((key) => {
            const meta = CATEGORY_META[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onOpenCategoryPage?.(key)}
                className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#15171B] p-5 text-left transition hover:-translate-y-1 hover:border-[#B87A4B] dark:border-[#262930]"
              >
                <img
                  src={meta.coverUrl}
                  alt={meta.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="relative z-10 text-white">
                  <p className="text-lg font-bold tracking-tight">{meta.title}</p>
                  <p className="mt-0.5 text-xs text-white/80">{meta.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}