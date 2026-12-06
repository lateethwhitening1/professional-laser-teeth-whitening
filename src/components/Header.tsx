import {ChevronDown, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {
  CONTACT_EMAIL,
  GUIDE_NAV_ITEMS,
  LOGO_URL,
  OFFICIAL_URLS,
  SERVICE_NAV_ITEMS,
} from '../data/whiteningContent';

export function Header() {
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'guides' | null>(
    null,
  );
  const [mobileSubmenu, setMobileSubmenu] = useState<
    'services' | 'guides' | null
  >(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-[#E2EAF4] bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Original Brand Logo */}
        <a
          href={OFFICIAL_URLS.home}
          aria-label="LA Teeth Whitening Home"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA]"
        >
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="LA Teeth Whitening UK Official Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-10 w-auto object-contain sm:h-11"
            />
          ) : (
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0">
              LA Teeth Whitening
            </span>
          )}
        </a>

        {/* Zone 2: Desktop SEO Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === 'services' ? null : 'services',
                )
              }
              className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#334155] transition-colors duration-150 hover:text-[#0A58CA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full z-50 w-72 pt-2">
                <div className="rounded-xl border border-[#E2EAF4] bg-white p-2 shadow-lg">
                  {SERVICE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-[#0A58CA]"
                    >
                      <span className="block text-sm font-semibold text-[#0B1F3A]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#475569]">
                        {item.description}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href={OFFICIAL_URLS.about}
            className="inline-flex min-h-[40px] items-center text-sm font-medium text-[#334155] transition-colors duration-150 hover:text-[#0A58CA] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
          >
            About Us
          </a>

          {/* Guides & FAQs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('guides')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'guides'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'guides' ? null : 'guides'))
              }
              className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#334155] transition-colors duration-150 hover:text-[#0A58CA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
            >
              <span>FAQs & Guides</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  openDropdown === 'guides' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'guides' && (
              <div className="absolute left-0 top-full z-50 w-80 pt-2">
                <div className="rounded-xl border border-[#E2EAF4] bg-white p-2 shadow-lg">
                  {GUIDE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-[#0A58CA]"
                    >
                      <span className="block text-sm font-semibold text-[#0B1F3A]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#475569]">
                        {item.description}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#service-areas"
            className="inline-flex min-h-[40px] items-center text-sm font-medium text-[#334155] transition-colors duration-150 hover:text-[#0A58CA] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
          >
            UK Areas
          </a>

          <a
            href={OFFICIAL_URLS.contact}
            className="inline-flex min-h-[40px] items-center text-sm font-medium text-[#334155] transition-colors duration-150 hover:text-[#0A58CA] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#book-appointment"
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#0A58CA] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084298] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA] lg:inline-flex whitespace-nowrap shrink-0"
          >
            Book Appointment
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2EAF4] text-[#0B1F3A] transition-colors duration-150 hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-[#0A58CA] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E2EAF4] bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="space-y-1">
            {/* Services Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'services'}
                onClick={() =>
                  setMobileSubmenu((prev) =>
                    prev === 'services' ? null : 'services',
                  )
                }
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-base font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
              >
                <span>Services & Prices</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#475569] transition-transform duration-150 ${
                    mobileSubmenu === 'services' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSubmenu === 'services' && (
                <div className="space-y-1 pl-4 pt-1">
                  {SERVICE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMenus}
                      className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#334155] hover:bg-[#F5F8FC] hover:text-[#0A58CA]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href={OFFICIAL_URLS.about}
              onClick={closeMenus}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
            >
              About Us
            </a>

            {/* Guides Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'guides'}
                onClick={() =>
                  setMobileSubmenu((prev) =>
                    prev === 'guides' ? null : 'guides',
                  )
                }
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-base font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
              >
                <span>FAQs & Specialist Guides</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#475569] transition-transform duration-150 ${
                    mobileSubmenu === 'guides' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSubmenu === 'guides' && (
                <div className="space-y-1 pl-4 pt-1">
                  {GUIDE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMenus}
                      className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#334155] hover:bg-[#F5F8FC] hover:text-[#0A58CA]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#service-areas"
              onClick={closeMenus}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
            >
              UK Service Areas
            </a>

            <a
              href={OFFICIAL_URLS.contact}
              onClick={closeMenus}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-4 space-y-3 border-t border-[#E2EAF4] pt-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#E2EAF4] px-4 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-[#F5F8FC]"
            >
              Email: {CONTACT_EMAIL}
            </a>
            <a
              href="#book-appointment"
              onClick={closeMenus}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#0A58CA] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#084298]"
            >
              Book Your Appointment
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
