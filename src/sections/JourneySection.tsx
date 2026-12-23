import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { JOURNEY_CHAPTERS } from '../data/journey';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const totalShift = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);

      const tween = gsap.to(track, {
        x: () => -totalShift(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${totalShift() + 320}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              JOURNEY_CHAPTERS.length - 1,
              Math.round(self.progress * (JOURNEY_CHAPTERS.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
      return () => {
        stRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const goToChapter = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(JOURNEY_CHAPTERS.length - 1, nextIdx));
    setActiveIndex(clamped);

    if (stRef.current && !reducedMotion) {
      const progress = clamped / (JOURNEY_CHAPTERS.length - 1);
      const targetY =
        stRef.current.start +
        progress * (stRef.current.end - stRef.current.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else if (trackRef.current) {
      const card = trackRef.current.children[clamped] as HTMLElement | undefined;
      card?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToChapter(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToChapter(activeIndex - 1);
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Engineering journey timeline"
      className="relative border-t border-[#0D0C0E]/12 bg-[#F3EDE2] text-[#0D0C0E] py-24 lg:py-20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            label="CHRONICLE · 2024 — 2026"
            title="The Journey"
            subtitle="Scroll, click controls, or use left/right arrow keys to step through each chapter."
            tone="light"
          />

          <div className="flex items-center gap-4">
            <span className="text-[12px] tracking-[0.22em] text-[#0D0C0E]/75">
              {String(activeIndex + 1).padStart(2, '0')} / {String(JOURNEY_CHAPTERS.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToChapter(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous journey chapter"
                className="w-10 h-10 rounded-full border border-[#0D0C0E]/30 flex items-center justify-center text-[#0D0C0E] hover:border-[#8E1B3A] hover:text-[#8E1B3A] disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToChapter(activeIndex + 1)}
                disabled={activeIndex === JOURNEY_CHAPTERS.length - 1}
                aria-label="Next journey chapter"
                className="w-10 h-10 rounded-full border border-[#0D0C0E]/30 flex items-center justify-center text-[#0D0C0E] hover:border-[#8E1B3A] hover:text-[#8E1B3A] disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:px-16">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 will-change-transform"
        >
          {JOURNEY_CHAPTERS.map((ch, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <article
                key={ch.id}
                onClick={() => goToChapter(idx)}
                className={`w-full lg:w-[440px] shrink-0 border p-7 sm:p-8 transition-colors duration-300 cursor-pointer ${
                  isCurrent
                    ? 'border-[#8E1B3A]/70 bg-[#FAF6EE]'
                    : 'border-[#0D0C0E]/18 bg-[#F3EDE2]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] tracking-[0.26em] uppercase">
                  <span className="text-[#8E1B3A]">Chapter {ch.chapter}</span>
                  <span className="text-[#0D0C0E]/65">{ch.year}</span>
                </div>

                <h3 className="mt-5 font-serif text-3xl text-[#0D0C0E] leading-tight">
                  {ch.title}
                </h3>
                <p className="mt-1.5 text-xs tracking-[0.08em] uppercase text-[#0D0C0E]/65">
                  {ch.subtitle}
                </p>

                <p className="mt-5 text-sm font-light leading-relaxed text-[#0D0C0E]/80">
                  {ch.summary}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#0D0C0E]/14 space-y-2 text-xs text-[#0D0C0E]/85">
                  {ch.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-[#8E1B3A]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
