import { CollectionCategory } from '../data/catalog';

interface TriptychShowcaseProps {
  onSelectCategory: (category: CollectionCategory) => void;
  onOpenBespoke: (preselect?: string) => void;
}

export function TriptychShowcase({
  onSelectCategory,
  onOpenBespoke,
}: TriptychShowcaseProps) {
  return (
    <section
      id="collections-showcase"
      aria-label="SB Diamonds Featured Collections"
      className="relative flex min-h-[88vh] lg:min-h-screen w-full items-center overflow-hidden bg-[#050506] py-16 lg:py-0"
    >
      {/* Black & deep crimson silk wave background (blended strictly behind content) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/assets/aistudio/Gemini_Generated_Image_94757409df83804f_41318939.jpeg"
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-70"
        />
        {/* Deep crimson silk glow rising diagonally across bottom & right */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_55%_at_58%_96%,rgba(148,14,22,0.88)_0%,rgba(92,8,14,0.58)_42%,rgba(10,3,4,0.18)_74%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_60%_at_92%_68%,rgba(130,12,20,0.62)_0%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050506_0%,rgba(5,5,6,0.55)_16%,rgba(3,3,4,0.08)_54%,rgba(34,2,5,0.55)_86%,#050506_100%)]" />
      </div>

      {/* Main layout matching attached Slide 3 template */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-stretch justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:gap-4 lg:pl-[5vw] lg:pr-0">
        {/* Left 3 Vertical Editorial Panels */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:w-[68%] lg:grid-cols-[1fr_1fr_1.65fr] lg:gap-3.5 lg:self-center">
          {/* Panel 1 — The Diamond Collection */}
          <button
            type="button"
            onClick={() => onSelectCategory('Statement Pieces')}
            className="group relative flex h-[460px] sm:h-[520px] lg:h-[78vh] lg:max-h-[680px] flex-col justify-end overflow-hidden bg-[#060607] text-left transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <img
              src="/assets/aistudio/Screen_Shot_2026-12-21_at_03.32.49_e1966fef.png"
              alt="The Diamond Collection pendant"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/32 to-black/18" />
            <div className="relative z-10 p-5 sm:p-4 lg:p-5">
              <h3 className="font-editorial text-[clamp(1.65rem,2.3vw,2.25rem)] font-bold leading-[0.94] tracking-[-0.015em] text-white">
                The
                <br />
                Diamond
                <br />
                Collection
              </h3>
              <p className="mt-3 max-w-[190px] text-[12px] sm:text-[11.5px] font-medium leading-[1.35] text-white/88">
                Pendants, chains &amp; rings made to command the room.
              </p>
            </div>
          </button>

          {/* Panel 2 — Signature Studs */}
          <button
            type="button"
            onClick={() => onSelectCategory('Signature Studs')}
            className="group relative flex h-[460px] sm:h-[520px] lg:h-[78vh] lg:max-h-[680px] flex-col justify-end overflow-hidden bg-[#55575c] text-left transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <img
              src="/assets/sb/panel-studs.png"
              alt="SB Signature diamond stud earrings"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#36383c]/88 via-transparent to-[#2e3034]/20" />
            <div className="relative z-10 p-5 sm:p-4 lg:p-5">
              <h3 className="font-editorial text-[clamp(1.65rem,2.3vw,2.25rem)] font-bold leading-[0.96] tracking-[-0.015em] text-white">
                Signature
                <br />
                Studs
              </h3>
              <p className="mt-3 max-w-[190px] text-[12px] sm:text-[11.5px] font-medium leading-[1.35] text-white/90">
                Brilliant-cut stones set to catch every light.
              </p>
            </div>
          </button>

          {/* Panel 3 — Bespoke Grillz (wider featured panel with gold EXPLORE pill) */}
          <div className="group relative flex h-[460px] sm:h-[520px] lg:h-[78vh] lg:max-h-[680px] flex-col justify-end overflow-hidden bg-[#020203] text-left">
            <img
              src="/assets/aistudio/Screen_Shot_2026-12-21_at_03.32.09_5272f422.png"
              alt="Two-tone silver and gold bespoke grillz"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center scale-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.11]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/22 to-black/28" />
            <div className="relative z-10 p-6 sm:p-5 lg:p-8">
              <h3 className="font-editorial text-[clamp(2rem,3.4vw,3.3rem)] font-bold leading-[0.94] tracking-[-0.018em] text-white">
                Bespoke
                <br />
                Grillz
              </h3>
              <p className="mt-3.5 text-[13px] sm:text-[13.5px] font-medium leading-[1.35] text-white/90">
                Designed with you
                <br />
                Made for your smile
              </p>
              <button
                type="button"
                onClick={() => onOpenBespoke('Bespoke Grillz')}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#b09309] px-7 py-2.5 text-[11px] font-bold tracking-[0.18em] uppercase text-white transition-all duration-200 hover:bg-[#c8a812] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                EXPLORE
              </button>
            </div>
          </div>
        </div>

        {/* Right Mannequin Bust anchored flush to the crimson silk wave */}
        <div className="relative mx-auto flex w-full max-w-[380px] items-end justify-center lg:mx-0 lg:w-[34%] lg:max-w-[500px] lg:-ml-[3vw] lg:translate-y-2 pointer-events-none select-none">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-1/2 h-12 w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,transparent_75%)]"
          />
          <img
            src="/assets/sb/mannequin-hero-clean.png"
            alt="SB Diamonds rose Cuban and flame pendant on black velvet bust"
            decoding="async"
            referrerPolicy="no-referrer"
            className="relative z-10 h-[52vh] min-h-[340px] max-h-[540px] lg:h-[86vh] lg:max-h-[780px] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>
    </section>
  );
}
