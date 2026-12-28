import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  COLLECTION_PIECES,
  CollectionCategory,
  JewelleryPiece,
  SHOP_GRID_PIECES,
} from '../data/catalog';

interface CollectionSectionProps {
  activeCategory: CollectionCategory;
  onCategoryChange: (cat: CollectionCategory) => void;
  onAddToBag: (piece: JewelleryPiece) => void;
  onOpenBespoke: (preselect?: string) => void;
}

const CATEGORIES: CollectionCategory[] = [
  'All',
  'Statement Pieces',
  'Bespoke Grillz',
  'Signature Studs',
  'Eyewear',
];

function DiamondActionIcon({
  color,
  added,
}: {
  color: 'black' | 'crimson';
  added: boolean;
}) {
  if (added) {
    return (
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${
          color === 'crimson' ? 'bg-[#a60b0b]' : 'bg-[#0a0a0c]'
        }`}
      >
        <Check className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  }
  const fill = color === 'crimson' ? '#a60b0b' : '#08080a';
  const facet = color === 'crimson' ? '#c81c1c' : '#25252b';
  const edge = color === 'crimson' ? '#7b0606' : '#000000';
  return (
    <svg
      viewBox="0 0 40 36"
      className="h-8 w-9 transition-transform duration-200 group-hover/btn:scale-110"
      aria-hidden="true"
    >
      <polygon points="9,2 31,2 39,12 20,34 1,12" fill={fill} />
      <polygon points="9,2 20,2 14,12 1,12" fill={facet} fillOpacity="0.65" />
      <polygon points="20,2 31,2 39,12 26,12" fill={facet} fillOpacity="0.45" />
      <polygon points="14,12 26,12 20,34" fill={edge} fillOpacity="0.32" />
      <polyline
        points="1,12 39,12"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function CollectionSection({
  activeCategory,
  onCategoryChange,
  onAddToBag,
  onOpenBespoke,
}: CollectionSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);

  const visiblePieces =
    activeCategory === 'All'
      ? expanded
        ? COLLECTION_PIECES
        : SHOP_GRID_PIECES
      : COLLECTION_PIECES.filter((item) => item.category === activeCategory);

  const handleCardAction = (piece: JewelleryPiece) => {
    if (piece.category === 'Bespoke Grillz' || piece.priceLabel === 'By Inquiry') {
      onOpenBespoke(piece.name);
      return;
    }
    onAddToBag(piece);
    setRecentlyAdded(piece.id);
    window.setTimeout(() => {
      setRecentlyAdded((curr) => (curr === piece.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="collection"
      aria-label="SB Diamonds Shop Collection"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#050506] py-16 lg:py-20"
    >
      {/* Flowing black satin silk drape backdrop (blended strictly behind content) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/assets/aistudio/Gemini_Generated_Image_94757409df83804f_41318939.jpeg"
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050506_0%,rgba(5,5,6,0.22)_16%,rgba(5,5,6,0.14)_50%,rgba(5,5,6,0.34)_84%,#050506_100%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Minimal category filter bar appears cleanly when filtered away from default 4x2 grid */}
        {activeCategory !== 'All' && (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#070709]'
                      : 'border border-white/25 bg-black/50 text-white/80 hover:border-white hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Exact 4×2 White-Framed Luxury Product Card Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {visiblePieces.map((piece, idx) => {
            const isAdded = recentlyAdded === piece.id;
            const diamondTone = piece.diamondColor ?? (idx < 4 ? 'black' : 'crimson');
            const isInquiry =
              piece.category === 'Bespoke Grillz' || piece.priceLabel === 'By Inquiry';

            return (
              <article
                key={piece.id}
                className="group flex flex-col rounded-[26px] bg-white p-[10px] pb-3.5 text-[#08080a] shadow-[0_18px_42px_rgba(0,0,0,0.62)] transition-transform duration-200 ease-out hover:-translate-y-1"
              >
                {/* Dark rounded inner photo frame with bold condensed white price */}
                <button
                  type="button"
                  onClick={() => handleCardAction(piece)}
                  aria-label={`${isInquiry ? 'Inquire about' : 'Add'} ${piece.name}`}
                  className="relative aspect-[1/1.03] w-full overflow-hidden rounded-[18px] bg-[#0b0b0e] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a60b0b]"
                >
                  <img
                    src={piece.image}
                    alt={piece.name}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                      piece.imageClass || 'object-cover object-center'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />
                  <span className="absolute bottom-2.5 right-3 font-display text-[17px] tracking-[0.02em] text-white tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                    {piece.priceLabel ?? `£${piece.price.toLocaleString()}.00`}
                  </span>
                </button>

                {/* White lower metadata bar + faceted diamond action button */}
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h3 className="font-display uppercase text-[17px] leading-[1.02] tracking-[0.015em] text-[#070709] truncate">
                      {piece.name}
                    </h3>
                    <p className="mt-0.5 font-editorial text-[11px] font-bold leading-[1.2] text-[#17171a] line-clamp-2">
                      {piece.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCardAction(piece)}
                    title={isInquiry ? `Inquire about ${piece.name}` : `Add ${piece.name} to bag`}
                    aria-label={isInquiry ? `Inquire about ${piece.name}` : `Add ${piece.name} to bag`}
                    className="group/btn shrink-0 flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08080a] cursor-pointer"
                  >
                    <DiamondActionIcon color={diamondTone} added={isAdded} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centered white circular downward chevron toggle button matching mockup */}
        {activeCategory === 'All' && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-label={expanded ? 'Show fewer pieces' : 'View more pieces'}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#070709] shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ChevronDown
                className={`h-6 w-6 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
                strokeWidth={2.2}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
