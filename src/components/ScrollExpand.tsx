import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollExpandProps {
  reducedMotion?: boolean;
}

export default function ScrollExpand({ reducedMotion = false }: ScrollExpandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !frameRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.84, borderRadius: '4px' },
        {
          scale: 1,
          borderRadius: '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Editorial thesis"
      className="relative border-t border-[#BDBABA]/18 bg-[#0D0C0E] py-20 sm:py-28 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div
          ref={frameRef}
          className="relative overflow-hidden border border-[#C8A97E]/30 bg-[#141216] will-change-transform"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-[center_20%] opacity-35 saturate-[0.75]"
            style={{ backgroundImage: "url('/assets/hero-art.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(13,12,14,0.92) 0%, rgba(13,12,14,0.72) 55%, rgba(13,12,14,0.9) 100%)',
            }}
          />

          <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="editorial-label text-[#C8A97E] mb-4">
                THESIS · ML &amp; LLM ENGINEERING
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#F3EDE2]">
                Intelligence is only useful when it is{' '}
                <span className="italic text-[#E8B4BC]">grounded</span>,{' '}
                <span className="italic text-[#C8A97E]">measurable</span>, and{' '}
                shipped into real hands.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BDBABA]">
                Retrieval · Anomaly Detection · Product Systems
              </p>
              <span
                aria-hidden="true"
                className="mt-4 inline-block h-px w-20 bg-[#8E1B3A]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
