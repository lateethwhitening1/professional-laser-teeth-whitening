import {ArrowUpRight, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {ABOUT_IMAGE, OFFICIAL_URLS} from '../data/whiteningContent';

export function AboutAndOptionsSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#E2EAF4] bg-[#F5F8FC]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Professional blue-light LED dental whitening lamp and tooth shade guide prepared for an at-home session"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center">
                  <Sparkles
                    className="h-9 w-9 text-[#0A58CA]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold text-[#0B1F3A]">
                    Pro-Grade LED Laser Equipment
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Delivered cleanly to your home across the UK
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold text-[#0A58CA]">
              About LA Teeth Whitening
            </p>
            <h2
              id="about-heading"
              className="text-balance mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
            >
              Achieving Whiter Teeth: Your Options With LA Teeth Whitening
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              A bright, white smile is a sign of health and confidence, yet
              everyday habits like tea, coffee, red wine, and smoking gradually
              leave deeper stains that twice-daily brushing cannot shift.
            </p>

            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              In the UK, your options range from mild over-the-counter kits to
              professional laser whitening treatments. At LA Teeth Whitening, we
              bridge convenience and clinical performance—gently lifting years
              of discolouration in under an hour in the comfort of your own
              space. The result is a brighter smile that looks clean and natural,
              never artificial or overdone.
            </p>

            {/* Clean Comparison Row (Whitespace + Hairline Divider, no nested card boxes) */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2EAF4] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  Over-the-Counter Kits
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Often require weeks of repeated strips or trays with uneven
                  coverage and limited stain-lifting power on deeper
                  discolouration.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  LA Teeth Whitening At-Home Laser
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Tailored to your lifestyle and budget, delivered by an
                  experienced specialist using a protective gum barrier and
                  pro-grade LED activation in around 60 minutes.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={OFFICIAL_URLS.about}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0A58CA] transition-colors duration-150 hover:text-[#084298] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA]"
              >
                <span>More About LA Teeth Whitening</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={OFFICIAL_URLS.prices}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:text-[#0A58CA] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A58CA]"
              >
                <span>See Our Full Teeth Whitening Prices</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
