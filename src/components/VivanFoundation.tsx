import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import heroFallback from "../assets/hero.png";

const SLIDES = [
  {
    id: 1,
    kicker: "Vivan Flagship — 2026",
    title: "Vivan Clothing.",
    accent: "Finished like a flagship.",
    desc: "Modern Indian clothing for men, women and kids, designed in Ahmedabad with a precise, polished finish.",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 2,
    kicker: "Men's Atelier",
    title: "Tailored Linen.",
    accent: "Built for Indian summers.",
    desc: "Structured bandhgalas, breathable overshirts and sharp silhouettes crafted in muted luxury tones.",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 3,
    kicker: "Women's Studio",
    title: "Modern Drapes.",
    accent: "Effortless, refined craft.",
    desc: "Copper zari details, ivory crepe co-ords and fluid occasionwear for day-to-evening dressing.",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 4,
    kicker: "Kids Capsule",
    title: "Soft & Festive.",
    accent: "Made to move in.",
    desc: "Breathable cotton sets designed for comfort, celebration and everyday play.",
    imageUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 5,
    kicker: "Monsoon Lookbook",
    title: "Edition 05.",
    accent: "Calm, sculptural layers.",
    desc: "Limited archive pieces photographed across Ahmedabad's minimal concrete and sandstone spaces.",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=85",
  },
];

const CARDS = [
  { num: "01", title: "Men", subtitle: "Tailored essentials" },
  { num: "02", title: "Women", subtitle: "Modern silhouettes" },
  { num: "03", title: "Kids", subtitle: "Soft, playful staples" },
  { num: "04", title: "Lookbook", subtitle: "The season in frames" },
];

export function VivanFoundation() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 3000); // 1 second chahiye to 3000 ki jagah 1000 kar dena
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <main>
      {/* Full-width Auto-Sliding Hero Banner */}
      <section
        className="relative mx-auto w-full max-w-[1440px] px-5 pt-6 lg:px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative h-[460px] overflow-hidden rounded-[2rem] border border-[#E4E2DD] bg-[#111214] dark:border-[#262930] sm:h-[520px] lg:h-[580px]">
          {/* Horizontal Left-Slide Track */}
          <div
            className="flex h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide) => (
              <div key={slide.id} className="relative h-full w-full shrink-0">
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  onError={(e) => {
                    if (e.currentTarget.src !== heroFallback) {
                      e.currentTarget.src = heroFallback;
                    }
                  }}
                  className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
                {/* Dark Gradient Overlay for Crisp Text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/15" />

                <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 lg:p-16">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F6F8] backdrop-blur">
                    <span className="size-1.5 rounded-full bg-[#D49A6A]" />
                    {slide.kicker}
                  </span>

                  <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {slide.title}
                    <br />
                    <span className="text-[#D49A6A]">{slide.accent}</span>
                  </h1>

                  <p className="mt-3 max-w-xl text-sm text-white/80 sm:text-base">
                    {slide.desc}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href="#explore"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F7] px-6 py-2.5 text-xs font-semibold text-[#111214] transition hover:bg-[#D49A6A]"
                    >
                      Explore Vivan
                      <ArrowRight className="size-3.5" />
                    </a>
                    <span className="text-[11px] uppercase tracking-widest text-white/60">
                      {paused ? "Paused" : `0${index + 1} / 0${SLIDES.length}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-[#D49A6A] hover:text-[#111214]"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-[#D49A6A] hover:text-[#111214]"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Bottom Dot Indicators */}
          <div className="absolute bottom-6 right-8 flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-7 bg-[#D49A6A]" : "w-2 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Studio Grid */}
      <section id="explore" className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card) => (
            <div
              key={card.num}
              className="group flex h-72 flex-col justify-between rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-6 transition hover:-translate-y-1 hover:border-[#B87A4B] dark:border-[#262930] dark:bg-[#15171B]"
            >
              <span className="self-end text-xs font-semibold text-[#B87A4B]">{card.num}</span>
              <div>
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-1 text-xs text-[#5A5E66] dark:text-[#9CA3AF]">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}