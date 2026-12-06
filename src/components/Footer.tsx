import {useState} from 'react';
import {
  CONTACT_EMAIL,
  LOGO_URL,
  OFFICIAL_URLS,
} from '../data/whiteningContent';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-[#E2EAF4] bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href={OFFICIAL_URLS.home}
              aria-label="LA Teeth Whitening Home"
              className="inline-flex items-center"
            >
              {!logoError ? (
                <img
                  src={LOGO_URL}
                  alt="LA Teeth Whitening UK"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#0B1F3A]">
                  LA Teeth Whitening
                </span>
              )}
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
              UK-based professional laser teeth whitening delivered directly to
              your home. Safe, gentle 60-minute sessions with transparent,
              upfront pricing.
            </p>

            <div className="mt-4 text-sm text-[#334155]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-[#0A58CA] hover:underline hover:underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Services & Company */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Treatments & Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href="#treatment-process"
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Laser Teeth Whitening Process
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.prices}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Teeth Whitening Prices
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.about}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.contact}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Contact & Bookings
                </a>
              </li>
            </ul>
          </div>

          {/* Patient Guides */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Patient Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href={OFFICIAL_URLS.popularQuestions}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Popular Questions
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.whyHurt}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Why Does Pro White Hurt?
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.afterDentalWork}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Whitening After Dental Work
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URLS.gumHealth}
                  className="hover:text-[#0A58CA] hover:underline hover:underline-offset-4"
                >
                  Gum Disease & Receding Gums
                </a>
              </li>
            </ul>
          </div>

          {/* Service Regions */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              UK Coverage
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Mobile specialists serving Bedfordshire, Berkshire,
              Buckinghamshire, Cambridgeshire, Essex, Hampshire, Hertfordshire,
              Midlands, Northamptonshire, Oxfordshire, Sussex, Surrey &amp;
              Warwickshire.
            </p>
            <a
              href="#service-areas"
              className="mt-3 inline-block text-sm font-medium text-[#0A58CA] hover:underline hover:underline-offset-4"
            >
              View all areas
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E2EAF4] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} LA Teeth Whitening. Mobile At-Home
            Laser Teeth Whitening UK.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={OFFICIAL_URLS.home}
              className="hover:text-[#0B1F3A] hover:underline"
            >
              lateethwhitening.co.uk
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={OFFICIAL_URLS.contact}
              className="hover:text-[#0B1F3A] hover:underline"
            >
              Enquiries
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
