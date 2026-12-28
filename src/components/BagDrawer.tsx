import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { JewelleryPiece } from '../data/catalog';

export interface BagItem {
  piece: JewelleryPiece;
  qty: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: BagDrawerProps) {
  const [reservedRef, setReservedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.piece.price * item.qty, 0);

  const handleCheckout = () => {
    const ref = `SBD-${Math.floor(10000 + Math.random() * 89999)}`;
    setReservedRef(ref);
    onClear();
  };

  const handleClose = () => {
    setReservedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-white/15 bg-[#09090c] p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/12 pb-4">
          <h2 className="font-display uppercase text-2xl tracking-[0.02em]">
            Your Bag
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {reservedRef ? (
          <div className="my-auto text-center py-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <Check className="h-5 w-5 text-white" />
            </div>
            <h3 className="mt-5 font-editorial text-2xl font-semibold">
              Reservation Confirmed
            </h3>
            <p className="mt-2 text-sm text-white/65">
              Order <span className="font-semibold text-white tabular-nums">{reservedRef}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Our concierge has reserved your piece(s) and will coordinate armored insured delivery.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="sb-outline-btn mt-7 rounded-full px-7 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="my-auto text-center py-12">
            <p className="font-editorial italic text-lg text-white/75">
              Your private bag is empty.
            </p>
            <p className="mt-2 text-xs tracking-[0.08em] text-white/45">
              Select Signature Studs or inquire for a bespoke piece.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-4 flex-1 space-y-5 overflow-y-auto pr-1">
              {items.map(({ piece, qty }) => (
                <div
                  key={piece.id}
                  className="flex gap-4 border-b border-white/10 pb-5"
                >
                  <div className="h-20 w-20 shrink-0 rounded-sm border border-white/10 bg-[#121216] p-2">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-sm font-semibold text-white">
                        {piece.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemove(piece.id)}
                        aria-label={`Remove ${piece.name}`}
                        className="text-white/45 hover:text-white cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-white/50">{piece.category}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 border border-white/15 rounded-full px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(piece.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-0.5 text-white/75 hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[16px] text-center text-xs tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(piece.id, 1)}
                          aria-label="Increase quantity"
                          className="p-0.5 text-white/75 hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">
                        £{(piece.price * qty).toLocaleString()}.00
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/12 pt-5">
              <div className="flex items-baseline justify-between text-sm">
                <span className="tracking-[0.12em] uppercase text-white/65">
                  Insured Subtotal
                </span>
                <span className="font-editorial text-xl font-semibold tabular-nums">
                  £{subtotal.toLocaleString()}.00
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-white/45">
                Complimentary armored courier &amp; GIA certification included.
              </p>
              <button
                type="button"
                onClick={handleCheckout}
                className="sb-crimson-btn mt-4 w-full rounded-full py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-white cursor-pointer"
              >
                Reserve Private Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
