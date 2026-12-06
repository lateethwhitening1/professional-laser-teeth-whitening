import {WHY_CHOOSE_ITEMS} from '../data/whiteningContent';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="border-y border-[#E2EAF4] bg-[#F5F8FC] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0A58CA]">
              Why Choose LA Teeth Whitening
            </p>
            <h2
              id="why-choose-heading"
              className="text-balance mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
            >
              Expert Care, Proven Equipment, and Honest Pricing
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            We focus on safe, effective cosmetic whitening without clinical
            waiting rooms, rushed consultations, or unexpected fees.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <article
              key={item.index}
              className={`flex flex-col justify-between rounded-xl border border-[#E2EAF4] bg-white p-6 transition-colors duration-150 hover:border-[#CBD5E1] ${
                item.featured ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#0A58CA] tabular-nums">
                    {item.index}.
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
