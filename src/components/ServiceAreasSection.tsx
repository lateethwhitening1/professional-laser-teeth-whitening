import {MapPin} from 'lucide-react';
import {useState} from 'react';
import {
  OFFICIAL_URLS,
  REGION_TABS,
  RegionKey,
  SERVICE_AREAS,
} from '../data/whiteningContent';

export function ServiceAreasSection() {
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('all');

  const filteredAreas =
    selectedRegion === 'all'
      ? SERVICE_AREAS
      : SERVICE_AREAS.filter((area) => area.region === selectedRegion);

  return (
    <section
      id="service-areas"
      aria-labelledby="areas-heading"
      className="border-y border-[#E2EAF4] bg-[#F5F8FC] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0A58CA]">
              Verified UK Service Coverage
            </p>
            <h2
              id="areas-heading"
              className="text-balance mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
            >
              Mobile Specialists Coming to Your Area
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Our whitening specialists travel across multiple English counties
              to deliver appointments directly to your home. Select a region to
              check covered counties and towns.
            </p>
          </div>

          {/* Functional Region Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter UK service areas by region"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2EAF4] bg-white p-1.5"
          >
            {REGION_TABS.map((tab) => {
              const active = selectedRegion === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(tab.key)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0A58CA] whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-[#0A58CA] text-white'
                      : 'text-[#475569] hover:bg-[#F5F8FC] hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAreas.map((area) => (
            <div
              key={area.county}
              className="rounded-xl border border-[#E2EAF4] bg-white p-5"
            >
              <div className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#0A58CA]"
                  aria-hidden="true"
                />
                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  {area.county}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {area.towns.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E2EAF4] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#475569]">
            Not sure if your postcode is covered? Send your postcode and our team
            will confirm specialist availability in your town.
          </p>
          <a
            href={OFFICIAL_URLS.contact}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:border-[#0A58CA] hover:text-[#0A58CA] whitespace-nowrap shrink-0"
          >
            Check Postcode Availability
          </a>
        </div>
      </div>
    </section>
  );
}
