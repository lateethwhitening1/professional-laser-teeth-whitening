import {ArrowRight, ShieldCheck} from 'lucide-react';
import {useState} from 'react';
import {
  OFFICIAL_URLS,
  PROCESS_IMAGE,
  TREATMENT_STEPS,
} from '../data/whiteningContent';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="treatment-process"
      aria-labelledby="process-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0A58CA]">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="text-balance mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
          >
            Professional Laser Teeth Whitening in Five Simple Steps
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Our laser teeth whitening appointment is quick, gentle, and carried
            out at your home by an experienced specialist. It is 100% safe—with
            no drilling, no enamel damage, and no lengthy downtime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive 5-Step Protocol */}
          <div className="space-y-3 lg:col-span-7">
            {TREATMENT_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-expanded={isSelected}
                  className={`w-full rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA] ${
                    isSelected
                      ? 'border-[#0A58CA] bg-[#F5F8FC]'
                      : 'border-[#E2EAF4] bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-[family-name:var(--font-display)] text-sm font-bold tabular-nums ${
                          isSelected ? 'text-[#0A58CA]' : 'text-[#64748B]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <h3 className="text-base font-semibold text-[#0B1F3A] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-[#475569]">
                      {item.durationHint}
                    </span>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Visual & Safety Assurance */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="relative flex-1 min-h-[260px] overflow-hidden rounded-2xl border border-[#E2EAF4] bg-[#F5F8FC]">
              {!imgError ? (
                <img
                  src={PROCESS_IMAGE}
                  alt="Smiling UK homeowner relaxing comfortably after an at-home laser teeth whitening session"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                  <ShieldCheck
                    className="h-9 w-9 text-[#0A58CA]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-base font-semibold text-[#0B1F3A]">
                    Comfort-First Home Whitening
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    Natural-looking brightness in as little as 60 minutes
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E2EAF4] bg-[#0B1F3A] p-6 text-white">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-semibold tracking-wide text-white">
                    Gentle Enamel Protection
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                    Protective gum barriers and calibrated blue LED light work
                    together to lift stains safely without drilling or damaging
                    tooth enamel.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={OFFICIAL_URLS.contact}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A58CA] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D6CE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Contact Us to Book</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
