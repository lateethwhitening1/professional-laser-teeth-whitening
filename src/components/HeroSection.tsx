import {ArrowRight, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  OFFICIAL_URLS,
} from '../data/whiteningContent';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#E2EAF4] bg-[#F5F8FC]"
    >
      <div className="mx-auto max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#0A58CA]">
              UK-Wide Mobile Laser Teeth Whitening
            </p>

            <h1
              id="hero-heading"
              className="text-balance mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0B1F3A]"
            >
              Professional Laser Teeth Whitening Delivered to Your Home
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#334155] sm:text-lg">
              At LA Teeth Whitening, we believe everyone deserves to smile with
              confidence. Based in the UK, our experienced whitening specialists
              deliver safe, painless 60-minute laser treatments directly to your
              door—without harsh chemicals or travel hassle.
            </p>

            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#475569]">
              Whether you are preparing for a wedding, job interview, or simply
              want a fresher day-to-day smile, we help Britain smile brighter,
              one home visit at a time.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book-appointment"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A58CA] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084298] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={OFFICIAL_URLS.prices}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:border-[#0A58CA] hover:text-[#0A58CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
              >
                See Whitening Prices
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span>No enamel damage</span>
              <span aria-hidden="true">·</span>
              <span>Protective gum barrier included</span>
              <span aria-hidden="true">·</span>
              <span>Upfront quotes with zero hidden fees</span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#E2EAF4] bg-[#E8EFF8]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Confident woman smiling at home after a professional LA Teeth Whitening laser session"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#EAF2FF] to-[#D8E6FB] p-8 text-center">
                  <Sparkles
                    className="h-10 w-10 text-[#0A58CA]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-base font-semibold text-[#0B1F3A]">
                    LA Teeth Whitening UK
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    Safe, natural-looking laser teeth whitening at home
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Factual Treatment Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E2EAF4] rounded-xl border border-[#E2EAF4] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-5 py-4 sm:py-5">
              <div className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#0A58CA] tabular-nums">
                {item.metric}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                {item.label}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
