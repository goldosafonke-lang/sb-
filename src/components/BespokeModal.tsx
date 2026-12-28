import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface BespokeModalProps {
  open: boolean;
  preselectedPiece?: string;
  onClose: () => void;
}

const PIECE_TYPES = ['Custom Grillz', 'Signature Studs', 'Statement Pendant & Chain'];
const METALS = ['18K White Gold', '18K Yellow Gold', 'Platinum 950', '18K Rose Gold'];
const DIAMOND_TIERS = [
  { label: 'VVS1 · D–E Color', surcharge: 4800 },
  { label: 'VS1 · E–F Color', surcharge: 2400 },
  { label: 'Full Solid Mirror Gold', surcharge: 0 },
];
const ARCH_OPTIONS = ['Top 6 Teeth', 'Top 8 Teeth', 'Full 10 + 10 Arch', 'Custom Single Piece'];

export function BespokeModal({ open, preselectedPiece, onClose }: BespokeModalProps) {
  const [pieceType, setPieceType] = useState(PIECE_TYPES[0]);
  const [metal, setMetal] = useState(METALS[0]);
  const [diamondIdx, setDiamondIdx] = useState(0);
  const [arch, setArch] = useState(ARCH_OPTIONS[1]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedPiece) {
      if (preselectedPiece.toLowerCase().includes('necklace')) {
        setPieceType(PIECE_TYPES[2]);
      } else if (preselectedPiece.toLowerCase().includes('stud')) {
        setPieceType(PIECE_TYPES[1]);
      } else {
        setPieceType(PIECE_TYPES[0]);
      }
      setNotes(`Interested in commissioning: ${preselectedPiece}`);
    }
  }, [preselectedPiece]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const basePrice =
    pieceType === 'Custom Grillz' ? 4200 : pieceType === 'Signature Studs' ? 6800 : 18500;
  const archBonus =
    pieceType === 'Custom Grillz'
      ? arch === 'Full 10 + 10 Arch'
        ? 5600
        : arch === 'Top 8 Teeth'
        ? 1800
        : arch === 'Top 6 Teeth'
        ? 800
        : 0
      : 0;
  const metalBonus = metal === 'Platinum 950' ? 1400 : 0;
  const estimate = basePrice + archBonus + metalBonus + DIAMOND_TIERS[diamondIdx].surcharge;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmittedRef(`SB-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bespoke-drawer-title"
      onClick={resetAndClose}
    >
      <div
        className="relative flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-white/15 bg-[#09090c] p-6 sm:p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
          <div>
            <p className="font-editorial italic text-xs tracking-[0.16em] uppercase text-white/60">
              Private Atelier
            </p>
            <h2
              id="bespoke-drawer-title"
              className="mt-1 font-display uppercase text-2xl sm:text-3xl tracking-[0.02em]"
            >
              Design Your Grille &amp; Bespoke
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bespoke configurator"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="my-auto py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <Check className="h-5 w-5 text-white" />
            </div>
            <h3 className="mt-5 font-editorial text-2xl font-semibold">
              Private Brief Received
            </h3>
            <p className="mt-2 text-sm text-white/65">
              Reference <span className="font-semibold text-white tabular-nums">{submittedRef}</span>
            </p>
            <p className="mt-4 max-w-sm mx-auto text-sm leading-relaxed text-white/70">
              Our master jeweler will reach out to <span className="text-white">{clientEmail}</span> within 24 hours with stone selections and impression kit details.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="sb-crimson-btn mt-8 rounded-full px-8 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white cursor-pointer"
            >
              Return to Showcase
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-6">
            {/* Piece Type */}
            <div>
              <label className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/60">
                Commission Type
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PIECE_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPieceType(type)}
                    className={`rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                      pieceType === type
                        ? 'border-white bg-white text-[#050505]'
                        : 'border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Precious Metal */}
            <div>
              <label className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/60">
                Precious Metal
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {METALS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetal(m)}
                    className={`rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                      metal === m
                        ? 'border-white bg-white text-[#050505]'
                        : 'border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Arch Configuration (only for grillz) */}
            {pieceType === 'Custom Grillz' && (
              <div>
                <label className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/60">
                  Arch Placement
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {ARCH_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setArch(opt)}
                      className={`rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                        arch === opt
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stone Setting */}
            <div>
              <label className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/60">
                Stone Specification
              </label>
              <div className="mt-2.5 flex flex-col gap-2">
                {DIAMOND_TIERS.map((tier, idx) => (
                  <button
                    key={tier.label}
                    type="button"
                    onClick={() => setDiamondIdx(idx)}
                    className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      diamondIdx === idx
                        ? 'border-white bg-white text-[#050505]'
                        : 'border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40'
                    }`}
                  >
                    <span>{tier.label}</span>
                    <span className="tabular-nums opacity-75">
                      {tier.surcharge === 0 ? 'Included' : `+$${tier.surcharge.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Client details */}
            <div className="grid grid-cols-1 gap-3.5 pt-2 border-t border-white/12">
              <input
                type="text"
                placeholder="Full Name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full rounded-md border border-white/18 bg-[#121216] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full rounded-md border border-white/18 bg-[#121216] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
              <textarea
                rows={2}
                placeholder="Design notes, enamel colors, gemstone requests..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full resize-none rounded-md border border-white/18 bg-[#121216] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-[#f87171]">{error}</p>}

            {/* Live estimate + Submit */}
            <div className="mt-auto border-t border-white/12 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs tracking-[0.14em] uppercase text-white/60">
                  Estimated Commission
                </span>
                <span className="font-editorial text-2xl font-semibold text-white tabular-nums">
                  ${estimate.toLocaleString()}
                </span>
              </div>
              <button
                type="submit"
                className="sb-crimson-btn mt-4 w-full rounded-full py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-white cursor-pointer"
              >
                Request Private Consultation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
