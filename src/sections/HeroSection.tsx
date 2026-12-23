import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_META } from '../data/site';
import { SocialPillGroup } from '../components/SocialIcons';
import Navbar from '../components/Navbar';

interface HeroSectionProps {
  activeSection: string;
  onNavigateSection: (id: string) => void;
  reducedMotion?: boolean;
}

export default function HeroSection({
  activeSection,
  onNavigateSection,
  reducedMotion = false,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const brushRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const letters = heroRef.current!.querySelectorAll('.hero-letter');
      gsap.fromTo(
        letters,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.025,
          ease: 'power3.out',
          delay: 0.08,
        }
      );

      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.25,
        }
      );

      if (brushRef.current) {
        const len = brushRef.current.getTotalLength();
        gsap.set(brushRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(brushRef.current, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.out',
          delay: 0.65,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const nameChars = SITE_META.name.toUpperCase().split('');

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#111113]"
    >
      {/* 1. Hero Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-cover bg-[center_12%] opacity-70 saturate-[0.86]"
        style={{ backgroundImage: "url('/assets/hero-art.jpg')" }}
      />

      {/* 2. Dark radial veil behind text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 52% 62% at 50% 56%, rgba(17, 17, 19, 0.88), rgba(17, 17, 19, 0.55) 68%, transparent 100%)',
        }}
      />

      {/* 3. Top/bottom linear fade into #111113 + edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(180deg, rgba(17,17,19,0.85) 0%, rgba(17,17,19,0.08) 26%, rgba(17,17,19,0.22) 60%, rgba(17,17,19,0.96) 100%), radial-gradient(ellipse 115% 95% at 50% 50%, transparent 48%, #111113 100%)',
        }}
      />

      {/* 4. Film grain */}
      <div aria-hidden="true" className="film-grain absolute inset-0 z-[4]" />

      {/* Navbar */}
      <div className="relative z-20">
        <Navbar
          activeSection={activeSection}
          onNavigateSection={onNavigateSection}
        />
      </div>

      {/* Center Column */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-5 sm:px-8 lg:px-16 py-4 lg:py-1 text-center min-h-0">
        <p className="hero-stagger editorial-label text-[#C8A97E] mb-1.5 lg:mb-2">
          {SITE_META.roleLabel}
        </p>

        <h1 className="font-serif font-normal text-[clamp(42px,8vh+1.3vw,118px)] leading-[0.9] tracking-[0.03em] text-[#F3EDE2] select-none">
          <span className="sr-only">{SITE_META.name}</span>
          <span aria-hidden="true" className="inline-block">
            {nameChars.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className="hero-letter inline-block will-change-transform"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero-stagger mt-1.5 lg:mt-2 font-serif italic text-[clamp(18px,2.3vh+0.35vw,28px)] text-[#BDBABA]">
          {SITE_META.tagline}
        </p>

        <p className="hero-stagger mt-1.5 lg:mt-2 max-w-[56ch] text-[13px] lg:text-[14px] font-light leading-[1.55] text-[#F3EDE2]/86">
          {SITE_META.intro}
        </p>

        {/* Four Disciplines — Equal height 4-column grid */}
        <div className="hero-stagger mt-3.5 lg:mt-4 grid w-full max-w-[1040px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch border-t border-b border-[#BDBABA]/25 bg-[#111113]/55 backdrop-blur-[6px]">
          {SITE_META.disciplines.map((d, i) => (
            <div
              key={d.index}
              tabIndex={0}
              className={`discipline-item flex h-full flex-col justify-center min-h-[96px] px-4 py-3 text-center transition-colors duration-200 ${
                i > 0 ? 'lg:border-l lg:border-[#BDBABA]/20' : ''
              } ${i % 2 === 1 ? 'sm:border-l sm:border-[#BDBABA]/20' : ''} ${
                i >= 2 ? 'border-t sm:border-t border-[#BDBABA]/20 lg:border-t-0' : ''
              } ${i === 1 ? 'border-t sm:border-t-0 border-[#BDBABA]/20' : ''}`}
            >
              <span className="block text-[10px] tracking-[0.24em] text-[#C8A97E] mb-1">
                {d.index}
              </span>
              <h2 className="font-serif font-medium text-[14px] lg:text-[15px] leading-tight tracking-[0.05em] text-[#F3EDE2] whitespace-nowrap">
                {d.title}
              </h2>
              <p className="mt-1 text-[11px] tracking-[0.06em] text-[#BDBABA]">
                {d.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Highlights + NOW BUILDING Status Chip */}
        <div className="hero-stagger mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#BDBABA]">
          {SITE_META.highlights.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-4">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#C8A97E]"
                />
              )}
              <span>{item}</span>
            </span>
          ))}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8E1B3A]/55 bg-[#8E1B3A]/12 px-3 py-0.5 text-[11px] tracking-[0.08em] text-[#F3EDE2]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#8E1B3A] animate-pulse"
            />
            <span className="uppercase tracking-[0.16em] text-[#E8B4BC]">Now Building</span>
            <span>{SITE_META.nowBuilding}</span>
          </span>
        </div>

        {/* THE QUOTE */}
        <div className="hero-stagger mt-3 lg:mt-4 flex items-center justify-center gap-4 w-full max-w-[780px]">
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[#C8A97E]/45" />
          <div className="relative inline-flex flex-col items-center px-2">
            <p
              className="font-serif italic text-[clamp(20px,3vh+0.4vw,34px)] tracking-[0.04em] text-[#F3EDE2] whitespace-nowrap"
              style={{ textShadow: '0 0 18px rgba(142, 27, 58, 0.32)' }}
            >
              {SITE_META.quote.prefix}
              <span className="text-[#8E1B3A] font-medium not-italic">
                {SITE_META.quote.highlight}
              </span>
              {SITE_META.quote.suffix}
            </p>
            <svg
              viewBox="0 0 420 12"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="mt-0.5 w-full h-3 overflow-visible"
            >
              <path
                ref={brushRef}
                d="M 2 8 Q 108 2, 210 7 T 418 5"
                fill="none"
                stroke="#8E1B3A"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[#C8A97E]/45" />
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-16 py-3 border-t border-[#BDBABA]/20 text-[11px] tracking-[0.2em] text-[#BDBABA]">
        <div
          className="marquee-container overflow-hidden flex-1 max-w-[840px]"
          aria-label="Core technologies"
        >
          <div className="marquee-track flex items-center gap-6 whitespace-nowrap text-[#BDBABA]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
                {SITE_META.techStrip.map((tech) => (
                  <span key={`${dup}-${tech}`} className="inline-flex items-center gap-6 text-[#BDBABA]">
                    <span>{tech}</span>
                    <span aria-hidden="true">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <SocialPillGroup size="sm" tone="dark" />
      </footer>
    </section>
  );
}
