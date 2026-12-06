import {ArrowUpRight, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {
  FAQ_ITEMS,
  OFFICIAL_URLS,
  SPECIALIST_GUIDES,
} from '../data/whiteningContent';

export function FaqAndGuidesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* FAQ Accordion Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0A58CA]">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="text-balance mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
            >
              Answers Before You Book
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Teeth whitening can feel like a big step. Here are clear answers
              to the questions clients ask most before their home appointment.
            </p>

            <div className="mt-8 divide-y divide-[#E2EAF4] border-y border-[#E2EAF4]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA]"
                    >
                      <span className="text-base font-semibold text-[#0B1F3A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0A58CA]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-2.5 pr-8 text-sm leading-relaxed text-[#475569] sm:text-base">
                        <p>{item.answer}</p>
                        {item.linkHref && item.linkLabel && (
                          <a
                            href={item.linkHref}
                            className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold text-[#0A58CA] hover:underline hover:underline-offset-4"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href={OFFICIAL_URLS.popularQuestions}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0A58CA] hover:text-[#084298] hover:underline hover:underline-offset-4"
              >
                <span>Browse All Popular Questions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Patient Advice Guides Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2EAF4] bg-[#F5F8FC] p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#0A58CA]">
                Patient Advice Guides
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0B1F3A]">
                Clinical Suitability & Aftercare Reading
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Read our official advice resources on tooth sensitivity, dental
                restorations, and gum health before your appointment.
              </p>

              <div className="mt-6 space-y-4">
                {SPECIALIST_GUIDES.map((guide) => (
                  <article
                    key={guide.href}
                    className="rounded-xl border border-[#E2EAF4] bg-white p-5 transition-colors duration-150 hover:border-[#CBD5E1]"
                  >
                    <h4 className="text-base font-semibold text-[#0B1F3A]">
                      {guide.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {guide.summary}
                    </p>
                    <a
                      href={guide.href}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0A58CA] hover:text-[#084298] hover:underline hover:underline-offset-4"
                    >
                      <span>{guide.linkText}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
