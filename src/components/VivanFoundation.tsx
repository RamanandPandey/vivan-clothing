import { ArrowRight } from "lucide-react";

const STUDIO_CARDS = [
  { label: "Men", note: "Tailored essentials" },
  { label: "Women", note: "Modern silhouettes" },
  { label: "Kids", note: "Soft, playful staples" },
  { label: "Lookbook", note: "The season in frames" },
];

export function VivanFoundation() {
  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#111214]">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-16 pt-20 text-center lg:px-10 lg:pb-24 lg:pt-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DD] bg-[#F2F1EE] px-4 py-1.5 text-xs font-medium text-[#5A5E66]">
          <span className="size-1.5 rounded-full bg-[#B87A4B]" aria-hidden="true" />
          Foundation preview — Part 1
        </p>
        <h1 className="mt-8 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          Vivan Clothing.{" "}
          <span className="bg-gradient-to-r from-[#8C5832] to-[#C99264] bg-clip-text text-transparent">
            Finished like a flagship.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5E66] sm:text-lg">
          Modern Indian clothing for men, women and kids, designed in Ahmedabad with a precise,
          polished finish.
        </p>
        <a
          href="#explore"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-[#111214] px-8 py-3.5 text-sm font-semibold text-[#FAF9F7] transition hover:-translate-y-0.5"
        >
          Explore Vivan
          <ArrowRight className="size-4 transition group-hover:translate-x-1" strokeWidth={2} />
        </a>
      </section>

      <section
        id="explore"
        aria-label="Explore Vivan"
        className="mx-auto grid w-full max-w-[1440px] scroll-mt-20 grid-cols-2 gap-4 px-5 pb-20 lg:grid-cols-4 lg:gap-6 lg:px-10 lg:pb-28"
      >
        {STUDIO_CARDS.map((card, index) => (
          <article
            key={card.label}
            className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl border border-[#E4E2DD] bg-[#F2F1EE] p-5 transition hover:-translate-y-2 hover:border-[#B87A4B] lg:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-[62%] h-px bg-[#E4E2DD] transition group-hover:bg-[#B87A4B]"
            />
            <span
              aria-hidden="true"
              className="absolute right-5 top-4 text-sm font-semibold tabular-nums text-[#B87A4B] lg:right-7 lg:top-6"
            >
              0{index + 1}
            </span>
            <h2 className="relative text-xl font-semibold tracking-tight lg:text-2xl">
              {card.label}
            </h2>
            <p className="relative mt-1 text-xs text-[#5A5E66] sm:text-sm">{card.note}</p>
          </article>
        ))}
      </section>
    </main>
  );
}