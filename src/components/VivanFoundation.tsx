import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import heroFallback from "../assets/hero.png";
import { CATEGORY_META, type CategoryKey } from "../data/catalog";
import "./VivanFoundation.css";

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
    <main className="vf-main">
      <section className="vf-hero">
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
            className={`vf-hero-img ${idx === activeIndex ? "active" : ""}`}
          />
        ))}
        <div className="vf-hero-overlay" />

        <div className="vf-hero-content">
          <p className="vf-eyebrow">
            <Sparkles size={14} /> {current.eyebrow}
          </p>
          <h1 className="vf-title">{current.title}</h1>
          <p className="vf-subtitle">{current.subtitle}</p>
          <div className="vf-hero-actions">
            <a href="#catalog" className="vf-cta">
              {current.ctaLabel} <ArrowRight size={16} />
            </a>
            <div className="vf-dots">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`vf-dot ${idx === activeIndex ? "active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="vf-section">
        <div className="vf-section-head">
          <h2 className="vf-section-title">Shop by Collection</h2>
          <span className="vf-section-sub">Curated essentials for every season</span>
        </div>

        <div className="vf-grid">
          {TILE_KEYS.map((key) => {
            const meta = CATEGORY_META[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onOpenCategoryPage?.(key)}
                className="vf-card"
              >
                <img src={meta.coverUrl} alt={meta.title} />
                <div className="vf-card-overlay" />
                <div className="vf-card-body">
                  <div className="vf-card-title">{meta.title}</div>
                  <div className="vf-card-sub">{meta.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}