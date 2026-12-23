import SectionHeader from '../components/SectionHeader';
import { BEYOND_CODE_DATA, SITE_META } from '../data/site';

export default function BeyondCodeSection() {
  return (
    <section
      id="beyond"
      className="border-t border-[#BDBABA]/18 bg-[#0D0C0E] text-[#F3EDE2] py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              label={BEYOND_CODE_DATA.sectionLabel}
              title={BEYOND_CODE_DATA.heading}
              subtitle={BEYOND_CODE_DATA.lead}
              tone="dark"
            />
            <p className="mt-8 font-serif italic text-2xl text-[#C8A97E]">
              “{SITE_META.quote.prefix}
              <span className="text-[#8E1B3A] not-italic">{SITE_META.quote.highlight}</span>
              {SITE_META.quote.suffix}”
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#C8A97E]/30">
            {BEYOND_CODE_DATA.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="py-7 border-b border-[#BDBABA]/18 grid grid-cols-1 sm:grid-cols-12 gap-4"
              >
                <div className="sm:col-span-1 text-[11px] tracking-[0.26em] text-[#C8A97E] pt-1">
                  {pillar.index}
                </div>
                <div className="sm:col-span-11">
                  <h3 className="font-serif text-2xl text-[#F3EDE2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] font-light leading-relaxed text-[#BDBABA]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
