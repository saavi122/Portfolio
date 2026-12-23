import SectionHeader from '../components/SectionHeader';
import { ABOUT_DATA } from '../data/site';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#BDBABA]/18 bg-[#0D0C0E] text-[#F3EDE2] py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Asymmetric Column: Portrait Crop + Pull Quote */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative overflow-hidden border border-[#C8A97E]/30 bg-[#141216]">
              <img
                src="/saavi.png"
                alt="Portrait of Saavi Kotadia"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top grayscale contrast-[1.06] opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(13,12,14,0.06) 0%, rgba(13,12,14,0.74) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#BDBABA]">
                <span>Saavi Kotadia</span>
                <span className="text-[#C8A97E]">Software, ML &amp; LLM Engineering</span>
              </div>
            </div>

            <blockquote className="border-l border-[#8E1B3A] pl-5 py-1">
              <p className="font-serif italic text-2xl sm:text-[26px] leading-[1.35] text-[#F3EDE2]">
                “{ABOUT_DATA.pullQuote}”
              </p>
            </blockquote>
          </div>

          {/* Right Asymmetric Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <SectionHeader
              label={ABOUT_DATA.sectionLabel}
              title={ABOUT_DATA.heading}
              tone="dark"
            />

            <div className="mt-8 space-y-5 text-[15px] sm:text-base font-light leading-[1.8] text-[#BDBABA]">
              {ABOUT_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 border-t border-[#BDBABA]/20">
              {ABOUT_DATA.details.map((item) => (
                <div
                  key={item.label}
                  className="py-5 pr-6 border-b border-[#BDBABA]/18"
                >
                  <dt className="text-[11px] tracking-[0.26em] uppercase text-[#C8A97E]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#F3EDE2] font-normal">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
