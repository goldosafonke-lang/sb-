interface BespokeGrillzAtelierProps {
  onRequestQuote: () => void;
}

const ATELIER_STEPS = [
  {
    title: 'Consultation',
    description:
      'Choose your preferred grillz design, metal, gemstones and number of teeth.',
  },
  {
    title: 'Impression Kit',
    description: 'SB sends a dental impression kit to you by post.',
  },
  {
    title: 'Return your Impressions',
    description:
      'Return your completed dental impressions to us for assessment.',
  },
  {
    title: 'Custom Production',
    description:
      'Once your impressions are approved, your bespoke grillz are made to the agreed design.',
  },
  {
    title: 'Delivery',
    description: 'Your finished grillz are packaged & delivered to you.',
  },
];

export function BespokeGrillzAtelier({
  onRequestQuote,
}: BespokeGrillzAtelierProps) {
  return (
    <section
      id="bespoke-atelier"
      aria-labelledby="atelier-heading"
      className="relative flex min-h-[82vh] lg:min-h-[min(100vh,860px)] w-full items-center overflow-hidden bg-[#020203] py-16 sm:py-20 lg:py-16"
    >
      {/* Background ONLY (z-0): feathered top & bottom edges blend into neighboring slides without covering any text or button */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, black 7%, black 93%, transparent 100%)',
          maskImage:
            'linear-gradient(180deg, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <img
          src="/assets/aistudio/Group_backgrounk_2_a0b83409.png"
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-left"
        />
        {/* Extra smooth scrim on mobile so copy stays razor legible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/78 via-black/82 to-black/92 lg:hidden" />
        {/* Desktop right-side blend ensuring pure black reading surface behind copy */}
        <div className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,transparent_38%,rgba(2,2,3,0.72)_46%,#020203_54%,#020203_100%)]" />
      </div>

      {/* Foreground Content (z-10, 100% uncovered — zero overlays on top) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-0 lg:px-[4.5vw]">
        {/* Left empty column reserving clear showcase room for the red-velvet SB diamond jewelry display */}
        <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

        {/* Right Editorial Commission Flow matching attached the_ghht template */}
        <div className="lg:col-span-6 lg:pl-6 xl:pl-10">
          <h2
            id="atelier-heading"
            className="font-editorial font-bold uppercase tracking-[0.015em] leading-[0.98]"
          >
            <span className="block text-[#d20808] text-[clamp(2.35rem,4.7vw,4.35rem)]">
              THE BESPOKE
            </span>
            <span className="block text-white text-[clamp(1.85rem,3.65vw,3.35rem)] mt-1">
              GRILLZ ATELIER
            </span>
          </h2>

          <p className="mt-3 font-editorial italic text-[clamp(0.96rem,1.35vw,1.22rem)] tracking-[0.12em] text-white/95">
            Every SB grillz piece begins with a conversation
          </p>

          <p className="mt-3.5 max-w-[460px] font-editorial italic text-[clamp(0.92rem,1.15vw,1.06rem)] leading-[1.35] text-white/90">
            Share your vision and our team will guide you
            <br className="hidden sm:inline" /> through each stage of your commission
          </p>

          {/* Crisp white horizontal divider */}
          <div aria-hidden="true" className="mt-3.5 h-[2px] w-full max-w-[590px] bg-white" />

          {/* 5-Step Bespoke Process */}
          <ol className="mt-6 space-y-4 max-w-[540px]">
            {ATELIER_STEPS.map((step) => (
              <li key={step.title}>
                <h3 className="font-editorial font-bold text-[clamp(1.06rem,1.32vw,1.26rem)] leading-[1.15] text-white">
                  {step.title}
                </h3>
                <p className="mt-0.5 font-editorial text-[clamp(0.92rem,1.1vw,1.04rem)] leading-[1.3] text-white/92">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Bottom-right Crimson Pill CTA (z-20, fully bright & unobstructed) */}
          <div className="mt-7 flex justify-start sm:justify-end max-w-[590px]">
            <button
              type="button"
              onClick={onRequestQuote}
              className="sb-crimson-btn relative z-20 rounded-full px-7 py-2.5 font-display uppercase tracking-[0.04em] text-[14px] sm:text-[15px] text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              REQUEST A CUSTOM QUOTE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
