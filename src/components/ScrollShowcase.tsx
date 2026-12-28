import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_GEMSTONES, NECKLACE_GLINTS } from '../data/catalog';
import { SparkleCanvas } from './SparkleCanvas';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface ScrollShowcaseProps {
  onExploreJewelry: () => void;
  onOpenBespoke: () => void;
  onShopStuds: () => void;
  onHeroVisibilityChange: (visible: boolean) => void;
}

// Lightweight matte-black backing offsets (zero per-frame CSS filter recomputation)
const DEPTH_SLICES = [-14, -28];

export function ScrollShowcase({
  onExploreJewelry,
  onOpenBespoke,
  onShopStuds,
  onHeroVisibilityChange,
}: ScrollShowcaseProps) {
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [particlesActive, setParticlesActive] = useState(true);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const silkBgRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const trailsRef = useRef<SVGSVGElement | null>(null);
  const bgHeadlineRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<HTMLDivElement | null>(null);
  const heroTextLeftRef = useRef<HTMLDivElement | null>(null);
  const heroTextRightRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const gemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const mannequinTrackRef = useRef<HTMLDivElement | null>(null);
  const mannequin3dRef = useRef<HTMLDivElement | null>(null);
  const heroFaceRef = useRef<HTMLImageElement | null>(null);
  const s2FaceRef = useRef<HTMLImageElement | null>(null);
  const rimLightRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);

  const s2PanelRef = useRef<HTMLDivElement | null>(null);
  const s2LabelRef = useRef<HTMLParagraphElement | null>(null);
  const s2TitleRef = useRef<HTMLDivElement | null>(null);
  const s2BodyRef = useRef<HTMLDivElement | null>(null);
  const s2CtaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl || prefersReduced) {
      onHeroVisibilityChange(true);
      return;
    }

    let lastVisible = true;
    let lastParticles = true;
    const reportHeroVisibility = (visible: boolean) => {
      if (visible !== lastVisible) {
        lastVisible = visible;
        onHeroVisibilityChange(visible);
      }
    };
    const reportParticles = (active: boolean) => {
      if (active !== lastParticles) {
        lastParticles = active;
        setParticlesActive(active);
      }
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & tablet landscape — single silky GPU-composited continuous glide
      mm.add('(min-width: 768px)', () => {
        gsap.set(silkBgRef.current, { opacity: 0, scale: 1.04, yPercent: 0, xPercent: 0, force3D: true });
        gsap.set(heroBgRef.current, { opacity: 1, scale: 1, force3D: true });
        gsap.set(s2FaceRef.current, { opacity: 0 });
        gsap.set(heroFaceRef.current, { opacity: 1 });
        gsap.set(rimLightRef.current, { opacity: 0, xPercent: -55, force3D: true });
        gsap.set(s2PanelRef.current, { pointerEvents: 'none' });
        gsap.set([s2LabelRef.current, s2TitleRef.current, s2BodyRef.current, s2CtaRef.current], {
          opacity: 0,
          y: 28,
          force3D: true,
        });
        gsap.set(mannequinTrackRef.current, { x: '0vw', y: '0vh', scale: 0.96, force3D: true });
        gsap.set(mannequin3dRef.current, { rotateY: 0, rotateX: 0, rotateZ: 0, force3D: true });
        gsap.set(shadowRef.current, { x: '0vw', scaleX: 1, opacity: 1, force3D: true });

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top top',
            end: '+=85%',
            scrub: 0.18,
            pin: stageRef.current,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              reportHeroVisibility(self.isActive && self.progress < 0.18);
              reportParticles(self.isActive && self.progress < 0.42);
            },
            onLeave: () => {
              reportHeroVisibility(false);
              reportParticles(false);
            },
            onEnterBack: (self) => {
              reportHeroVisibility(self.progress < 0.18);
              reportParticles(self.progress < 0.42);
            },
            onLeaveBack: () => {
              reportHeroVisibility(true);
              reportParticles(true);
            },
          },
        });

        // ── 0.00 – 0.36: Fast Hero exit & background crossfade into silk ──
        tl.to(scrollHintRef.current, { opacity: 0, y: 10, duration: 0.12, ease: 'power1.out' }, 0.0);

        tl.to(
          heroTextLeftRef.current,
          { opacity: 0, x: -36, y: -12, ease: 'power2.out', duration: 0.30 },
          0.0
        );
        tl.to(
          heroTextRightRef.current,
          { opacity: 0, x: 36, y: -12, ease: 'power2.out', duration: 0.30 },
          0.0
        );
        tl.set([heroTextLeftRef.current, heroTextRightRef.current], { pointerEvents: 'none' }, 0.28);

        tl.to(trailsRef.current, { opacity: 0, scale: 1.06, ease: 'power1.out', duration: 0.28 }, 0.0);
        tl.to(
          bgHeadlineRef.current,
          { opacity: 0, scale: 1.06, y: -16, ease: 'power2.out', duration: 0.32 },
          0.0
        );
        tl.to(particlesRef.current, { opacity: 0, duration: 0.26, ease: 'power1.out' }, 0.06);

        HERO_GEMSTONES.forEach((gem, idx) => {
          const el = gemRefs.current[gem.id];
          if (!el) return;
          tl.to(
            el,
            {
              x: gem.driftX * 0.85,
              y: gem.driftY * 0.85,
              rotation: gem.rotate * 0.75,
              scale: 1.15,
              opacity: 0,
              ease: 'power2.out',
              duration: 0.34 + (idx % 3) * 0.03,
            },
            0.0 + (idx % 4) * 0.01
          );
        });

        tl.to(
          heroBgRef.current,
          { scale: 1.06, opacity: 0, ease: 'power2.inOut', duration: 0.48 },
          0.06
        );
        tl.to(
          silkBgRef.current,
          { opacity: 1, scale: 1.0, ease: 'power2.inOut', duration: 0.52 },
          0.08
        );

        // ── 0.00 – 0.80: Single fast unbroken mannequin glide from center → Slide 2 left column ──
        tl.to(
          mannequinTrackRef.current,
          { x: '-23.5vw', y: '0.6vh', scale: 0.98, ease: 'power2.inOut', duration: 0.78 },
          0.0
        );

        // Crisp sculptural three-quarter turn and smooth settle
        tl.to(
          mannequin3dRef.current,
          { rotateY: -36, rotateX: 2, ease: 'sine.inOut', duration: 0.36 },
          0.02
        );
        tl.to(
          mannequin3dRef.current,
          { rotateY: 0, rotateX: 0, rotateZ: 0, ease: 'sine.inOut', duration: 0.40 },
          0.38
        );

        // Seamless face crossfade right through the peak of the turn
        tl.to(heroFaceRef.current, { opacity: 0, ease: 'sine.inOut', duration: 0.24 }, 0.28);
        tl.to(s2FaceRef.current, { opacity: 1, ease: 'sine.inOut', duration: 0.24 }, 0.28);

        // Subtle sheen glide across the bust
        tl.to(
          rimLightRef.current,
          { opacity: 0.38, xPercent: 80, ease: 'sine.inOut', duration: 0.44 },
          0.16
        );
        tl.to(rimLightRef.current, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.54);

        // Shadow & spotlight glide smoothly in lockstep with the mannequin
        tl.to(
          spotlightRef.current,
          { xPercent: -24, opacity: 0.85, ease: 'power2.inOut', duration: 0.76 },
          0.02
        );
        tl.to(
          shadowRef.current,
          { x: '-23.5vw', scaleX: 1.06, opacity: 0.88, ease: 'power2.inOut', duration: 0.78 },
          0.0
        );

        // ── 0.48 – 0.96: Slide 2 copy glides swiftly into place ──
        tl.set(s2PanelRef.current, { pointerEvents: 'auto' }, 0.56);
        tl.to(
          [s2LabelRef.current, s2TitleRef.current, s2BodyRef.current, s2CtaRef.current],
          {
            opacity: 1,
            y: 0,
            stagger: 0.055,
            ease: 'power2.out',
            duration: 0.30,
          },
          0.48
        );
      });

      // Mobile portrait — single fast GPU-composited vertical glide
      mm.add('(max-width: 767px)', () => {
        gsap.set(silkBgRef.current, { opacity: 0, scale: 1.04, force3D: true });
        gsap.set(s2FaceRef.current, { opacity: 0 });
        gsap.set(heroFaceRef.current, { opacity: 1 });
        gsap.set(s2PanelRef.current, { pointerEvents: 'none' });
        gsap.set([s2LabelRef.current, s2TitleRef.current, s2BodyRef.current, s2CtaRef.current], {
          opacity: 0,
          y: 22,
          force3D: true,
        });
        gsap.set(mannequinTrackRef.current, { x: '0vw', y: '-2vh', scale: 0.90, force3D: true });
        gsap.set(mannequin3dRef.current, { rotateY: 0, rotateX: 0, force3D: true });

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top top',
            end: '+=75%',
            scrub: 0.15,
            pin: stageRef.current,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              reportHeroVisibility(self.isActive && self.progress < 0.18);
              reportParticles(self.isActive && self.progress < 0.42);
            },
            onLeave: () => {
              reportHeroVisibility(false);
              reportParticles(false);
            },
            onEnterBack: (self) => {
              reportHeroVisibility(self.progress < 0.18);
              reportParticles(self.progress < 0.42);
            },
            onLeaveBack: () => {
              reportHeroVisibility(true);
              reportParticles(true);
            },
          },
        });

        tl.to(scrollHintRef.current, { opacity: 0, duration: 0.10 }, 0.0);
        tl.to(
          [heroTextLeftRef.current, heroTextRightRef.current],
          { opacity: 0, y: 18, ease: 'power2.out', duration: 0.28 },
          0.0
        );
        tl.set([heroTextLeftRef.current, heroTextRightRef.current], { pointerEvents: 'none' }, 0.26);
        tl.to(trailsRef.current, { opacity: 0, duration: 0.26 }, 0.0);
        tl.to(bgHeadlineRef.current, { opacity: 0, scale: 1.05, duration: 0.30 }, 0.0);
        tl.to(particlesRef.current, { opacity: 0, duration: 0.24 }, 0.06);

        HERO_GEMSTONES.forEach((gem) => {
          const el = gemRefs.current[gem.id];
          if (!el) return;
          tl.to(
            el,
            {
              x: gem.driftX * 0.5,
              y: gem.driftY * 0.5,
              rotation: gem.rotate * 0.6,
              opacity: 0,
              ease: 'power2.out',
              duration: 0.32,
            },
            0.0
          );
        });

        tl.to(heroBgRef.current, { opacity: 0, scale: 1.06, ease: 'power2.inOut', duration: 0.46 }, 0.06);
        tl.to(silkBgRef.current, { opacity: 1, scale: 1.0, ease: 'power2.inOut', duration: 0.48 }, 0.08);

        tl.to(mannequinTrackRef.current, { scale: 0.72, y: '-22vh', ease: 'power2.inOut', duration: 0.76 }, 0.0);
        tl.to(mannequin3dRef.current, { rotateY: -28, rotateX: 2, ease: 'sine.inOut', duration: 0.34 }, 0.02);
        tl.to(mannequin3dRef.current, { rotateY: 0, rotateX: 0, ease: 'sine.inOut', duration: 0.38 }, 0.36);
        tl.to(heroFaceRef.current, { opacity: 0, ease: 'sine.inOut', duration: 0.24 }, 0.28);
        tl.to(s2FaceRef.current, { opacity: 1, ease: 'sine.inOut', duration: 0.24 }, 0.28);
        tl.to(shadowRef.current, { opacity: 0.4, scale: 0.7, ease: 'power2.inOut', duration: 0.66 }, 0.04);

        tl.set(s2PanelRef.current, { pointerEvents: 'auto' }, 0.56);
        tl.to(
          [s2LabelRef.current, s2TitleRef.current, s2BodyRef.current, s2CtaRef.current],
          { opacity: 1, y: 0, stagger: 0.055, duration: 0.30, ease: 'power2.out' },
          0.48
        );
      });
    }, triggerRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReduced, onHeroVisibilityChange]);

  if (prefersReduced) {
    return (
      <div id="home" className="w-full bg-[#050505]">
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24">
          <img
            src="/assets/aistudio/Gemini_Generated_Image_8f6bf0ae064e77c9_b1636d82.jpeg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h1 className="font-display uppercase text-white text-[clamp(2.4rem,4.5vw,4.1rem)] leading-[0.95]">
                ELEGANCE BEYOND
                <br />
                THE ORDINARY
              </h1>
            </div>
            <div className="flex justify-center lg:col-span-4">
              <img
                src="/assets/sb/mannequin-hero-clean.png"
                alt="SB Diamonds signature necklace"
                referrerPolicy="no-referrer"
                className="h-[64vh] max-h-[600px] w-auto object-contain"
              />
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4">
              <p className="font-editorial italic font-bold uppercase text-sm tracking-[0.06em] text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.98),0_6px_18px_rgba(0,0,0,0.94),0_12px_30px_rgba(0,0,0,0.88)]">
                A signature of distinction. Fine diamonds.
                <br />
                Signature studs &amp; bespoke grillz, crafted to be noticed.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onExploreJewelry}
                  className="sb-outline-btn rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-white cursor-pointer"
                >
                  EXP. JEW.
                </button>
                <button
                  type="button"
                  onClick={onOpenBespoke}
                  className="sb-outline-btn rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-white cursor-pointer"
                >
                  DESIGN YOUR GRILLE
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="relative flex min-h-screen items-center overflow-hidden px-6 py-24">
          <img
            src="/assets/aistudio/Gemini_Generated_Image_94757409df83804f_41318939.jpeg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 md:grid-cols-12">
            <div className="flex justify-center md:col-span-6">
              <img
                src="/assets/sb/mannequin-s2.png"
                alt="SB Diamonds signature necklace against black silk"
                referrerPolicy="no-referrer"
                className="h-[80vh] max-h-[760px] w-auto object-contain"
              />
            </div>
            <div className="md:col-span-6 max-w-[580px]">
              <p className="font-editorial text-xl font-bold text-white">The Signature Stud</p>
              <h2 className="mt-3 font-editorial uppercase text-[clamp(1.7rem,3vw,2.85rem)] text-white leading-[1.06]">
                TWO POINTS OF LIGHT
              </h2>
              <p className="font-display chrome-headline uppercase text-[clamp(3rem,6vw,5.8rem)] leading-[0.9]">
                NOTHING ELSE
              </p>
              <p className="mt-6 font-editorial text-lg text-white/90">
                Our signature stud is the piece
                <br />
                everything else is measured against
              </p>
              <p className="mt-4 font-editorial text-lg text-white/85">
                One stone, set to catch
                <br />
                the light from every angle.
              </p>
              <div className="mt-10 flex md:justify-end">
                <button
                  type="button"
                  onClick={onShopStuds}
                  className="sb-crimson-btn rounded-full px-9 py-3.5 text-xs font-bold tracking-[0.08em] uppercase text-white cursor-pointer"
                >
                  SHOP SIGNATURE STUDS
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <section
      id="home"
      ref={triggerRef}
      aria-label="SB Diamonds Hero and Signature Stud Showcase"
      className="relative w-full bg-[#050505]"
    >
      <div
        ref={stageRef}
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#050505]"
        style={{ perspective: '1400px', perspectiveOrigin: '50% 48%' }}
      >
        {/* BACKDROP A — Hero Spotlight Smoke Floor */}
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/assets/aistudio/Gemini_Generated_Image_8f6bf0ae064e77c9_b1636d82.jpeg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/38 via-transparent to-[#050505]/55" />
        </div>

        {/* BACKDROP B — Flowing Black Silk (Slide 2 exact template background; no competing CSS loop) */}
        <div
          ref={silkBgRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 will-change-[transform,opacity]"
        >
          <img
            src="/assets/aistudio/Gemini_Generated_Image_94757409df83804f_41318939.jpeg"
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/12 via-[#050505]/28 to-[#050505]/74" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/86 via-transparent to-[#050505]/28" />
        </div>

        {/* Overhead gallery spotlight cone */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[85vh] bg-[radial-gradient(ellipse_36%_56%_at_50%_22%,rgba(255,255,255,0.14),rgba(255,255,255,0.03)_48%,transparent_75%)] will-change-transform"
        />

        {/* Colossal dark matte-black background typography directly behind the mannequin (lightweight, zero blurred text-shadow) */}
        <div
          ref={bgHeadlineRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[23%] md:top-[22%] z-10 flex flex-col items-center justify-center select-none will-change-[transform,opacity]"
        >
          <p className="font-display uppercase text-center leading-[0.86] tracking-[0.012em] text-[clamp(3.2rem,11.8vw,11.5rem)] whitespace-nowrap text-[#050507]/88">
            <span className="block">ELEGANCE BEYOND</span>
            <span className="block">THE ORDINARY</span>
          </p>
        </div>

        {/* Lightweight luminous stardust arcs (SVG feGaussianBlur removed to eliminate repaint lag) */}
        <svg
          ref={trailsRef}
          aria-hidden="true"
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-55 will-change-[transform,opacity]"
        >
          <defs>
            <linearGradient id="sbTrailLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sbTrailRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fca5a5" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M210,330 C320,420 470,350 560,255" fill="none" stroke="url(#sbTrailLeft)" strokeWidth="4.5" strokeOpacity="0.18" strokeLinecap="round" />
          <path d="M210,330 C320,420 470,350 560,255" fill="none" stroke="url(#sbTrailLeft)" strokeWidth="1.4" strokeDasharray="2 7" />
          <path d="M480,610 C380,530 430,435 535,410" fill="none" stroke="url(#sbTrailRight)" strokeWidth="4" strokeOpacity="0.18" strokeLinecap="round" />
          <path d="M480,610 C380,530 430,435 535,410" fill="none" stroke="url(#sbTrailRight)" strokeWidth="1.3" strokeDasharray="2 8" />
          <path d="M895,120 C1025,135 1135,245 1090,340" fill="none" stroke="url(#sbTrailRight)" strokeWidth="4.5" strokeOpacity="0.18" strokeLinecap="round" />
          <path d="M895,120 C1025,135 1135,245 1090,340" fill="none" stroke="url(#sbTrailRight)" strokeWidth="1.4" strokeDasharray="2 7" />
          <path d="M1145,425 C1025,380 940,420 885,495" fill="none" stroke="url(#sbTrailLeft)" strokeWidth="4" strokeOpacity="0.18" strokeLinecap="round" />
          <path d="M1145,425 C1025,380 940,420 885,495" fill="none" stroke="url(#sbTrailLeft)" strokeWidth="1.2" strokeDasharray="2 8" />
        </svg>

        {/* Ambient floating stardust canvas — pauses automatically off Slide 1 */}
        <div
          ref={particlesRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15"
        >
          <SparkleCanvas active={particlesActive} />
        </div>

        {/* Realistic two-layer studio floor shadow (pure radial gradients — zero CSS blur filter cost) */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[3.2%] left-1/2 z-15 -translate-x-1/2 will-change-transform"
        >
          <div className="h-[92px] w-[52vw] min-w-[300px] max-w-[680px] -translate-x-[16%] -skew-x-[24deg] rounded-full bg-[radial-gradient(ellipse_60%_50%_at_58%_50%,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.58)_40%,rgba(0,0,0,0.18)_70%,transparent_90%)]" />
          <div className="absolute left-1/2 top-1/2 h-[42px] w-[28vw] min-w-[180px] max-w-[350px] -translate-x-[52%] -translate-y-[42%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.82)_50%,transparent_84%)]" />
        </div>

        {/* CENTERPIECE — LIGHTWEIGHT GPU-OPTIMIZED 3D MANNEQUIN ACTOR */}
        <div
          ref={mannequinTrackRef}
          className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-[4.8vh] will-change-transform"
          style={{ perspective: '1400px' }}
        >
          <div
            ref={mannequin3dRef}
            className="relative h-[86vh] max-h-[820px] min-h-[400px] aspect-[448/664] -translate-x-[0.8vw] will-change-transform"
            style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 50%' }}
          >
            {/* Lightweight matte-black backing layers (zero per-frame CSS filter recomputation) */}
            {DEPTH_SLICES.map((zOffset, idx) => (
              <img
                key={zOffset}
                src="/assets/sb/mannequin-silhouette.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
                style={{
                  transform: `translateZ(${zOffset}px) scale(${1 - idx * 0.015})`,
                  opacity: 0.72 - idx * 0.18,
                  backfaceVisibility: 'visible',
                }}
              />
            ))}

            {/* Front Hero Texture — exact supplied SB mannequin cutout (no animated drop-shadow filter) */}
            <img
              ref={heroFaceRef}
              src="/assets/sb/mannequin-hero-clean.png"
              alt="SB Diamonds signature flame and rose necklace on black velvet mannequin"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-contain select-none will-change-opacity"
              style={{ transform: 'translateZ(2px)', backfaceVisibility: 'hidden' }}
            />

            {/* Section 2 Texture — exact etched silver SB emblem matching attached template */}
            <img
              ref={s2FaceRef}
              src="/assets/sb/mannequin-s2.png"
              alt="SB Diamonds signature necklace displayed against black silk"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-contain opacity-0 select-none will-change-opacity"
              style={{ transform: 'translateZ(3px)', backfaceVisibility: 'hidden' }}
            />

            {/* Lightweight specular rim sheen (no heavy mix-blend/mask-image re-rasterization) */}
            <div
              ref={rimLightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-[8%] overflow-hidden rounded-full opacity-0 will-change-[transform,opacity]"
              style={{ transform: 'translateZ(5px)' }}
            >
              <div className="h-full w-full bg-[linear-gradient(108deg,transparent_32%,rgba(255,255,255,0.22)_50%,transparent_68%)]" />
            </div>

            {/* Subtle 4-point diamond glint sparkles locked onto the necklace stones */}
            {NECKLACE_GLINTS.map((g) => (
              <svg
                key={g.id}
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="sb-glint-star pointer-events-none absolute"
                style={
                  {
                    top: g.top,
                    left: g.left,
                    width: g.size,
                    height: g.size,
                    transform: 'translateZ(6px)',
                    '--glint-delay': g.delay,
                    '--glint-dur': g.dur,
                  } as React.CSSProperties
                }
              >
                <path
                  d="M12 0 L13.8 10.2 L24 12 L13.8 13.8 L12 24 L10.2 13.8 L0 12 L10.2 10.2 Z"
                  fill="#ffffff"
                />
              </svg>
            ))}
          </div>
        </div>

        {/* FLOATING GEMSTONES LAYER (Diamonds, Emeralds, Rubies — zero live drop-shadow filters) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-25 overflow-hidden"
        >
          {HERO_GEMSTONES.map((gem) => (
            <div
              key={gem.id}
              ref={(el) => {
                gemRefs.current[gem.id] = el;
              }}
              className={`absolute ${gem.className} will-change-[transform,opacity]`}
            >
              <img
                src={gem.src}
                alt={gem.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                className={`${gem.floatClass} h-auto w-full object-contain select-none`}
              />
            </div>
          ))}
        </div>

        {/* SECTION 1 — HERO LEFT HEADLINE */}
        <div
          ref={heroTextLeftRef}
          className="absolute bottom-[4.8vh] left-5 sm:left-7 lg:left-[2.9vw] z-30 max-w-[440px] will-change-transform"
        >
          <h1 className="font-display uppercase text-white leading-[0.92] tracking-[0.014em] text-[clamp(2.25rem,4.35vw,4.15rem)] drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)]">
            <span className="block">ELEGANCE BEYOND</span>
            <span className="block">THE ORDINARY</span>
          </h1>
          <svg
            aria-hidden="true"
            viewBox="0 0 380 26"
            className="mt-1.5 h-[14px] sm:h-[18px] w-[86%] max-w-[360px]"
            fill="none"
          >
            <path
              d="M4 15 C95 6, 225 4, 366 10 C252 10, 148 15, 68 21 C160 17, 250 13, 326 14"
              stroke="url(#sbBrushStroke)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="sbBrushStroke" x1="0" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8a8f98" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#d1d5db" stopOpacity="0.55" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* SECTION 1 — HERO RIGHT COPY & OUTLINED CHROME CTAs */}
        <div
          ref={heroTextRightRef}
          className="absolute bottom-[4.8vh] right-5 sm:right-7 lg:right-[4.2vw] z-30 flex max-w-[365px] flex-col items-end sm:items-start text-right sm:text-left will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 hidden sm:block rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.34)_52%,transparent_78%)]"
          />
          <p className="hidden sm:block font-editorial italic font-bold uppercase tracking-[0.06em] text-white text-[clamp(0.76rem,1.02vw,0.95rem)] leading-[1.45] [text-shadow:0_2px_6px_rgba(0,0,0,0.98),0_6px_18px_rgba(0,0,0,0.95),0_12px_32px_rgba(0,0,0,0.88)]">
            <span className="block">A SIGNATURE OF DISTINCTION.</span>
            <span className="block">FINE DIAMONDS.</span>
          </p>
          <p className="mt-3 hidden sm:block font-editorial italic font-bold uppercase tracking-[0.06em] text-white text-[clamp(0.74rem,0.98vw,0.92rem)] leading-[1.45] [text-shadow:0_2px_6px_rgba(0,0,0,0.98),0_6px_18px_rgba(0,0,0,0.95),0_12px_32px_rgba(0,0,0,0.88)]">
            <span className="block">SIGNATURE STUDS &amp; BESPOKE GRILLZ,</span>
            <span className="block">CRAFTED TO BE NOTICED.</span>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-end sm:justify-start gap-3">
            <button
              type="button"
              onClick={onExploreJewelry}
              className="sb-outline-btn rounded-full px-5 sm:px-6 py-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.12em] uppercase text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              EXP. JEW.
            </button>
            <button
              type="button"
              onClick={onOpenBespoke}
              className="sb-outline-btn rounded-full px-5 sm:px-6 py-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.12em] uppercase text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              DESIGN YOUR GRILLE
            </button>
          </div>
        </div>

        {/* Minimal scroll cue */}
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2.2vh] left-1/2 z-30 hidden sm:flex -translate-x-1/2 flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-medium tracking-[0.26em] text-white/60 uppercase">
            Scroll
          </span>
          <span className="h-5 w-[1px] bg-gradient-to-b from-white/75 to-transparent" />
        </div>

        {/* SECTION 2 — THE SIGNATURE STUD (EXACT template alignment: pure canvas, no header) */}
        <div
          ref={s2PanelRef}
          className="absolute inset-x-0 bottom-[6vh] md:bottom-auto md:inset-y-0 md:left-auto md:right-[6vw] lg:right-[6.5vw] z-30 flex md:w-[44vw] md:max-w-[565px] flex-col items-center md:items-start justify-end md:justify-center md:pt-[12vh] px-6 md:px-0 text-center md:text-left"
        >
          <p
            ref={s2LabelRef}
            className="font-editorial text-[clamp(0.98rem,1.42vw,1.32rem)] font-bold tracking-[0.015em] text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.8)] will-change-transform"
          >
            The Signature Stud
          </p>

          <div ref={s2TitleRef} className="mt-3.5 will-change-transform">
            <h2 className="font-editorial uppercase font-semibold tracking-[0.018em] text-white text-[clamp(1.6rem,3.05vw,2.9rem)] leading-[1.06] whitespace-nowrap drop-shadow-[0_6px_22px_rgba(0,0,0,0.75)]">
              TWO POINTS OF LIGHT
            </h2>
            <p className="font-display chrome-headline uppercase leading-[0.88] tracking-[0.01em] text-[clamp(2.85rem,6.4vw,6.15rem)] whitespace-nowrap">
              NOTHING ELSE
            </p>
          </div>

          <div
            ref={s2BodyRef}
            className="mt-6 md:mt-7 max-w-[420px] space-y-3.5 md:space-y-4 font-editorial text-white/92 text-[clamp(0.94rem,1.28vw,1.18rem)] leading-[1.4] drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] will-change-transform"
          >
            <p>
              Our signature stud is the piece
              <br />
              everything else is measured against
            </p>
            <p className="text-white/88">
              One stone, set to catch
              <br />
              the light from every angle.
            </p>
          </div>

          <div
            ref={s2CtaRef}
            className="mt-8 md:mt-11 flex w-full justify-center md:justify-end will-change-transform"
          >
            <button
              type="button"
              onClick={onShopStuds}
              className="sb-crimson-btn rounded-full px-8 sm:px-9 py-3.5 text-[12px] sm:text-[13px] font-bold tracking-[0.06em] uppercase text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              SHOP SIGNATURE STUDS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
