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

const SLIDE_MS = 4500;

export function VivanFoundation() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (nextIdx: number) => {
    setIndex((nextIdx + SLIDES.length) % SLIDES.length);
    setCycleKey((k) => k + 1);
  };

  return (
    <main>
      <style>{`
        @keyframes vivanKenBurns {
          0% { transform: scale(1.08) translate3d(0, 0, 0); }
          100% { transform: scale(1.0) translate3d(-1.5%, -1%, 0); }
        }
        @keyframes vivanProgress {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>

      {/* Luxury Crossfade + Ken Burns Hero Banner */}
      <section
        className="relative mx-auto w-full max-w-[1440px] px-5 pt-6 lg:px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative h-[460px] overflow-hidden rounded-[2rem] border border-[#E4E2DD] bg-[#111214] shadow-[0_24px_70px_-25px_rgba(17,18,20,0.35)] dark:border-[#262930] sm:h-[520px] lg:h-[580px]">
          {SLIDES.map((slide, i) => {
            const active = i === index;
            return (
              <div
                key={slide.id}
                aria-hidden={!active}
                className={`absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "pointer-events-auto opacity-100 scale-100"
                    : "pointer-events-none opacity-0 scale-[1.03]"
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  onError={(e) => {
                    if (e.currentTarget.src !== heroFallback) {
                      e.currentTarget.src = heroFallback;
                    }
                  }}
                  style={
                    active && !paused
                      ? { animation: `vivanKenBurns ${SLIDE_MS + 1000}ms ease-out forwards` }
                      : undefined
                  }
                  className="h-full w-full object-cover object-center"
                />

                {/* Editorial Vignette + Left Scrim */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

                {/* Staggered Luxury Copy */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 lg:p-16 lg:pl-20">
                  <span
                    className={`inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F6F8] backdrop-blur-md transition-all duration-700 delay-100 ${
                      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-[#D49A6A]" />
                    {slide.kicker}
                  </span>

                  <h1
                    className={`mt-4 max-w-2xl text-4xl font-bold leading-[1.06] tracking-tight text-white transition-all duration-700 delay-150 sm:text-5xl lg:text-6xl ${
                      active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    {slide.title}
                    <br />
                    <span className="bg-gradient-to-r from-[#E6B88A] via-[#D49A6A] to-[#B87A4B] bg-clip-text text-transparent">
                      {slide.accent}
                    </span>
                  </h1>

                  <p
                    className={`mt-3 max-w-xl text-sm text-white/80 transition-all duration-700 delay-200 sm:text-base ${
                      active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    {slide.desc}
                  </p>

                  <div
                    className={`mt-6 flex items-center gap-4 transition-all duration-700 delay-300 ${
                      active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <a
                      href="#explore"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F7] px-6 py-2.5 text-xs font-semibold text-[#111214] transition hover:bg-[#D49A6A]"
                    >
                      Explore Vivan
                      <ArrowRight className="size-3.5" />
                    </a>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/65">
                      {paused ? "Paused" : `0${index + 1} / 0${SLIDES.length}`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Glass Arrows (Clear of Copy) */}
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/30 p-2.5 text-white/90 backdrop-blur-md transition hover:border-[#D49A6A] hover:bg-[#D49A6A] hover:text-[#111214] lg:left-6"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/30 p-2.5 text-white/90 backdrop-blur-md transition hover:border-[#D49A6A] hover:bg-[#D49A6A] hover:text-[#111214] lg:right-6"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Editorial Indicator Pills */}
          <div className="absolute bottom-6 right-8 z-10 flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-[#D49A6A]" : "w-2 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Hairline Autoplay Progress Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] bg-white/15">
            <div
              key={`${index}-${cycleKey}`}
              style={{
                transformOrigin: "left",
                animation: `vivanProgress ${SLIDE_MS}ms linear forwards`,
                animationPlayState: paused ? "paused" : "running",
              }}
              className="h-full w-full bg-[#D49A6A]"
            />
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