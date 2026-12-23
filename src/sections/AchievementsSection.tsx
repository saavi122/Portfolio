import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';
import { ACHIEVEMENTS } from '../data/achievements';

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const counters = sectionRef.current!.querySelectorAll<HTMLElement>('.milestone-num');

      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? state.val.toFixed(decimals)
                : Math.round(state.val).toString();
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="border-t border-[#0D0C0E]/12 bg-[#F3EDE2] text-[#0D0C0E] py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeader
          label="MILESTONES"
          title="Recognition & Consistency"
          tone="light"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0D0C0E]/18">
          {ACHIEVEMENTS.map((item) => {
            const staticDisplay = `${item.prefix}${
              item.decimals > 0
                ? item.value.toFixed(item.decimals)
                : item.value
            }${item.suffix}`;

            return (
              <div
                key={item.id}
                className="border-r border-b border-[#0D0C0E]/18 p-7 sm:p-9 bg-[#F3EDE2]"
              >
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#8E1B3A]">
                  {item.label}
                </p>
                <p
                  className="milestone-num mt-4 font-serif text-4xl sm:text-5xl text-[#0D0C0E] tracking-[0.01em]"
                  data-target={item.value}
                  data-decimals={item.decimals}
                  data-prefix={item.prefix}
                  data-suffix={item.suffix}
                >
                  {staticDisplay}
                </p>
                <p className="mt-3 text-sm font-light text-[#0D0C0E]/75">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
