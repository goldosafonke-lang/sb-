import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

interface ContactFooterProps {
  onNavigateHome: () => void;
  onNavigateCollection: () => void;
  onOpenBespoke: () => void;
}

export function ContactFooter({
  onNavigateHome,
  onNavigateCollection,
  onOpenBespoke,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [salon, setSalon] = useState('London — Mayfair');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative w-full bg-[#050506] py-24 md:py-28"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-editorial italic text-sm tracking-[0.14em] uppercase text-white/60">
                Private Appointments
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display uppercase text-white text-[clamp(2rem,3.4vw,3.1rem)] leading-[0.98]"
              >
                Visit The Atelier
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/68">
                Schedule a private viewing of our Signature Studs, one-of-one diamond chains, or custom dental impression fittings for bespoke grillz.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 border-t border-white/12 pt-7 text-xs tracking-[0.06em] text-white/65">
              <div>
                <p className="font-semibold uppercase text-white">London — Mayfair</p>
                <p className="mt-1">18 Mount Street · By Appointment Only</p>
              </div>
              <div>
                <p className="font-semibold uppercase text-white">New York — SoHo</p>
                <p className="mt-1">42 Mercer Street · Private Penthouse Suite</p>
              </div>
              <div>
                <p className="font-semibold uppercase text-white">Concierge</p>
                <p className="mt-1">concierge@sbdiamonds.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/12 bg-[#0b0b0f] p-6 sm:p-9 rounded-sm">
              {sent ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl font-semibold text-white">
                    Appointment Request Sent
                  </h3>
                  <p className="mt-2 text-sm text-white/68">
                    Our concierge for {salon} will confirm your private viewing shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="sb-outline-btn mt-6 rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-white cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="text-[11px] uppercase tracking-[0.14em] text-white/60">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-sm border border-white/15 bg-[#121217] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="text-[11px] uppercase tracking-[0.14em] text-white/60">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-sm border border-white/15 bg-[#121217] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-salon" className="text-[11px] uppercase tracking-[0.14em] text-white/60">
                      Preferred Salon
                    </label>
                    <select
                      id="contact-salon"
                      value={salon}
                      onChange={(e) => setSalon(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-white/15 bg-[#121217] px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
                    >
                      <option>London — Mayfair</option>
                      <option>New York — SoHo</option>
                      <option>Virtual Diamond Viewing</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-[11px] uppercase tracking-[0.14em] text-white/60">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the piece you are looking for..."
                      className="mt-2 w-full resize-none rounded-sm border border-white/15 bg-[#121217] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-[#f87171]">{error}</p>}

                  <button
                    type="submit"
                    className="sb-crimson-btn rounded-full px-8 py-3 text-xs font-bold tracking-[0.14em] uppercase text-white cursor-pointer"
                  >
                    Book Private Viewing
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#040405] py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="Back to top"
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src="/assets/sb/sb-nav-logo.png"
              alt="SB Diamonds"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
            <span className="font-editorial text-sm tracking-[0.18em] uppercase text-white/80">
              SB Diamonds
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] tracking-[0.14em] uppercase text-white/55">
            <button type="button" onClick={onNavigateHome} className="hover:text-white cursor-pointer">
              Home
            </button>
            <button type="button" onClick={onNavigateCollection} className="hover:text-white cursor-pointer">
              Shop Jewelry
            </button>
            <button type="button" onClick={onOpenBespoke} className="hover:text-white cursor-pointer">
              Bespoke Services
            </button>
          </div>

          <p className="text-[11px] tracking-[0.06em] text-white/40">
            © {new Date().getFullYear()} SB Diamonds. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
