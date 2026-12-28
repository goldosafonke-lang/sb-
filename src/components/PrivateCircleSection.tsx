import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

const CIRCLE_STORAGE_KEY = 'sb_private_circle_email_v1';

export function PrivateCircleSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(CIRCLE_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribedEmail(cleaned);
    try {
      window.localStorage.setItem(CIRCLE_STORAGE_KEY, cleaned);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section
      id="private-circle"
      aria-label="The SB Private Circle"
      className="relative flex min-h-[85vh] lg:min-h-screen w-full items-center justify-center overflow-hidden bg-[#050506] py-20 lg:py-24"
    >
      {/* Layer 1: Black velvet suede backdrop blended strictly behind foreground layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/assets/aistudio/Gemini_Generated_Image_7b4fe47bb1b2954f_6a1c2602.jpeg"
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#020203_0%,transparent_12%,transparent_88%,#050506_100%)]" />
      </div>

      {/* Layer 2: Exact transparent diagonal ruby-rose diamond Cuban link chain on left */}
      <img
        src="/assets/aistudio/Gemini_Generated_Image_7b4fe47bb1b2954f_afb0d4f1.png"
        alt=""
        aria-hidden="true"
        decoding="async"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-left select-none"
      />

      {/* Layer 3: Centered Chrome Crown Monogram + Silver Headline + Interactive Pill Email Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[920px] flex-col items-center px-6 text-center">
        <img
          src="/assets/sb/circle-crown.png"
          alt="SB Diamonds Crown Monogram"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-[180px] sm:h-[250px] lg:h-[310px] w-auto object-contain select-none drop-shadow-[0_20px_42px_rgba(0,0,0,0.85)]"
        />

        <img
          src="/assets/sb/circle-title.png"
          alt="The SB Private Circle — Subscribe for New Collection Announcements, Private Previews and Brand Updates."
          decoding="async"
          referrerPolicy="no-referrer"
          className="mt-3 w-full max-w-[740px] h-auto object-contain select-none drop-shadow-[0_8px_22px_rgba(0,0,0,0.75)]"
        />

        {/* Real interactive frosted pill email subscription bar matching attached design */}
        <div className="mt-8 sm:mt-10 w-full max-w-[660px]">
          {subscribedEmail ? (
            <div className="flex items-center justify-center gap-3 rounded-full border border-white/75 bg-white/15 px-6 py-4 backdrop-blur-md">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#050506]">
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <p className="font-editorial italic text-sm sm:text-base text-white">
                Welcome to the Private Circle —{' '}
                <span className="font-semibold">{subscribedEmail}</span>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 rounded-[28px] sm:rounded-full border border-white/85 bg-[#6e6f71]/65 p-1 sm:p-0 backdrop-blur-md shadow-[0_18px_44px_rgba(0,0,0,0.62)]"
            >
              <label htmlFor="circle-email" className="sr-only">
                Email Address
              </label>
              <input
                id="circle-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Email  Address..."
                className="flex-1 bg-transparent px-6 py-3.5 sm:py-4 font-editorial italic text-[17px] sm:text-[20px] text-white placeholder:text-white/72 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-white px-8 sm:px-10 py-3.5 sm:py-4 font-editorial italic font-bold text-[17px] sm:text-[20px] text-[#050506] shadow-[0_4px_18px_rgba(255,255,255,0.18)] transition-transform duration-200 hover:scale-[1.02] hover:bg-white/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer whitespace-nowrap"
              >
                Join the Circle
              </button>
            </form>
          )}
          {error && (
            <p className="mt-2.5 text-xs font-medium text-[#fca5a5]">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
}
