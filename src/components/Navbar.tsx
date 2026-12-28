import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  visibleOnHero: boolean;
  bagCount: number;
  onNavigateHome: () => void;
  onNavigateCollection: () => void;
  onOpenBespoke: () => void;
  onNavigateContact: () => void;
  onOpenBag: () => void;
}

export function Navbar({
  visibleOnHero,
  bagCount,
  onNavigateHome,
  onNavigateCollection,
  onOpenBespoke,
  onNavigateContact,
  onOpenBag,
}: NavbarProps) {
  const [revealed, setRevealed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // Slide down strictly when cursor moves close to the top edge on Slide 1
  useEffect(() => {
    if (!visibleOnHero) {
      setRevealed(false);
      setMobileOpen(false);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 120) {
        setRevealed(true);
      } else if (e.clientY > 145) {
        setRevealed(false);
      }
    };

    const onMouseLeave = () => {
      setRevealed(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [visibleOnHero]);

  const handleAction = (cb: () => void) => {
    setMobileOpen(false);
    setRevealed(false);
    cb();
  };

  // Exact pixel-mapped interactive zones over /assets/sb/sb-header-chrome.png (1060x107)
  const hotspotItems = [
    {
      label: 'HOME',
      left: '30.8%',
      width: '8.2%',
      onClick: onNavigateHome,
    },
    {
      label: 'SHOP JEWELRY',
      left: '42.2%',
      width: '15.8%',
      onClick: onNavigateCollection,
    },
    {
      label: 'BESPOKE SERVICES',
      left: '61.6%',
      width: '19.8%',
      onClick: onOpenBespoke,
    },
    {
      label: 'CONTACT',
      left: '84.9%',
      width: '13.1%',
      onClick: onNavigateContact,
    },
  ];

  // Do not mount or show anywhere off Slide 1
  if (!visibleOnHero) {
    return null;
  }

  return (
    <>
      {/* Subtle top-edge ambient hover cue (desktop only, vanishes when header extends) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-1/2 z-40 hidden md:flex -translate-x-1/2 flex-col items-center transition-opacity duration-[110ms] ${
          revealed ? 'opacity-0' : 'opacity-65'
        }`}
      >
        <div className="h-[2px] w-24 rounded-b-full bg-gradient-to-r from-transparent via-white/75 to-transparent shadow-[0_0_12px_rgba(255,255,255,0.45)]" />
      </div>

      {/* Desktop: Exact supplied sculpted chrome header extending down on top hover */}
      <header
        ref={headerRef}
        onMouseEnter={() => setRevealed(true)}
        onMouseLeave={() => setRevealed(false)}
        className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-transform duration-[130ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          revealed
            ? 'translate-y-0 pointer-events-auto'
            : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="relative w-full">
          {/* Exact supplied chrome sculpted bar aligned left, spanning ~79% width matching screenshot 1 */}
          <div className="relative w-[min(79.5vw,1180px)] aspect-[1060/107] select-none">
            <img
              src="/assets/sb/sb-header-chrome.png"
              alt="SB Diamonds Navigation"
              referrerPolicy="no-referrer"
              className="block h-full w-full object-contain object-left-top drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
            />

            {/* Logo click zone */}
            <button
              type="button"
              onClick={() => handleAction(onNavigateHome)}
              aria-label="SB Diamonds Home"
              className="absolute top-0 left-[2%] h-[92%] w-[13%] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/80"
            />

            {/* Exact aligned transparent interactive targets over the supplied nav labels */}
            {hotspotItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleAction(item.onClick)}
                aria-label={item.label}
                style={{ left: item.left, width: item.width }}
                className="group absolute top-[6%] h-[40%] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/80"
              >
                <span className="sr-only">{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[10%] right-[10%] h-[1.5px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-90 transition-transform duration-100 group-hover:scale-x-100"
                />
              </button>
            ))}
          </div>

          {/* Discreet chrome bag control tucked at top-right inside extended header only */}
          <button
            type="button"
            onClick={() => handleAction(onOpenBag)}
            aria-label={`Shopping bag with ${bagCount} items`}
            className="absolute top-3 right-6 lg:right-8 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#08080a]/85 text-white/90 backdrop-blur-md transition-all duration-100 hover:border-white hover:text-white cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#D40F08] px-1 text-[10px] font-semibold leading-none text-white tabular-nums">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile / touch fallback strictly on Slide 1 */}
      <div className="fixed top-0 left-0 right-0 z-50 flex md:hidden items-center justify-between px-4 py-3 bg-gradient-to-b from-[#050505]/92 to-transparent">
        <button
          type="button"
          onClick={() => handleAction(onNavigateHome)}
          aria-label="SB Diamonds Home"
          className="cursor-pointer"
        >
          <img
            src="/assets/sb/sb-nav-logo.png"
            alt="SB Diamonds"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain"
          />
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleAction(onOpenBag)}
            aria-label={`Shopping bag with ${bagCount} items`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#09090c]/80 text-white cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D40F08] px-1 text-[9px] font-semibold text-white tabular-nums">
                {bagCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#09090c]/80 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed top-[62px] left-0 right-0 z-50 md:hidden border-b border-white/15 bg-[#060608]/96 px-6 py-4 backdrop-blur-xl">
          <nav className="flex flex-col divide-y divide-white/10">
            {hotspotItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleAction(item.onClick)}
                className="py-3 text-left text-xs font-medium tracking-[0.16em] text-white/90 hover:text-white cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
