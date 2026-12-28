interface LuxuryGiftingSectionProps {
  onDiscoverGifting: () => void;
}

export function LuxuryGiftingSection({
  onDiscoverGifting,
}: LuxuryGiftingSectionProps) {
  return (
    <section
      id="luxury-gifting"
      aria-label="The Art of The Gift"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#030203]"
    >
      {/* Background blend only (z-0): melts seamlessly from Slide 4 black above and Slide 6 black below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#050506_0%,#630910_9%,#a9121c_22%,#b11620_50%,#9b0f18_80%,#3a0408_93%,#020203_100%)]"
      />

      {/* Exact 16:9 layered artwork stage — zero dark overlays over foreground content or button */}
      <div className="relative z-10 w-full max-w-[1920px] aspect-[16/9] min-h-[340px] select-none">
        {/* Layer 1 (background image ONLY): softly feathered at very top/bottom edge to blend with neighboring slides */}
        <img
          src="/assets/aistudio/Gemini_Generated_Image_84deca81078acee3_a428e6c3.jpeg"
          alt=""
          aria-hidden="true"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(180deg, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        />

        {/* Layer 2: Parallel ruby-rose diamond Cuban link chains (completely uncovered) */}
        <img
          src="/assets/aistudio/Gemini_Generated_Image_84deca81078acee3__3__06d83607.png"
          alt=""
          aria-hidden="true"
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-center"
        />

        {/* Layer 3: Top-down matte-black SB gift box with glossy crimson bow (completely uncovered) */}
        <img
          src="/assets/aistudio/Gemini_Generated_Image_84deca81078acee3__2__3dacd502.png"
          alt="SB Diamonds matte black gift box with crimson satin ribbon"
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-center"
        />

        {/* Layer 4: Tilted white editorial artwork — The ART of The Gift (positioned cleanly beside the box inside the black ribbon) */}
        <img
          src="/assets/sb/gift-art-text.png"
          alt="The Art of The Gift — Every SB Piece Deserves a Presentation to Match. Discover Pieces Chosen to be Given, and Remembered."
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute z-10 left-[48.2%] top-[21.2%] w-[48.2%] h-auto object-contain"
        />

        {/* Layer 5: Interactive glossy 3D pill button (z-20, 100% uncovered & crisp) */}
        <button
          type="button"
          onClick={onDiscoverGifting}
          aria-label="Discover Luxury Gifting"
          className="group absolute z-20 left-[62.28%] top-[85.05%] w-[36.01%] h-[12.57%] cursor-pointer rounded-full transition-transform duration-150 ease-out hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#a5111b]"
        >
          <img
            src="/assets/sb/gift-cta-btn.png"
            alt="Discover Luxury Gifting"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)] transition-all duration-150 group-hover:brightness-110"
          />
        </button>
      </div>
    </section>
  );
}
