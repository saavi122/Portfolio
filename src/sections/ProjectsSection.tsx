import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import LiquidDrag from '../components/LiquidDrag';
import { GitHubIcon } from '../components/SocialIcons';
import { PROJECTS } from '../data/projects';

function StarburstIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="inline-block w-3.5 h-3.5 ml-2 -mt-2 text-[#8E1B3A]"
    >
      <path
        d="M12 2L13.7 10.3L22 12L13.7 13.7L12 22L10.3 13.7L2 12L10.3 10.3L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ProjectsSection({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);

  const items = useMemo(() => PROJECTS.map((p) => p.slide), []);
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  const handleIndexChange = (idx: number) => {
    setActiveIndex(idx);
    setInteracted(true);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#0D0C0E]/12 bg-[#F3EDE2] text-[#0D0C0E] py-10 lg:py-6 lg:min-h-[100dvh] flex flex-col justify-center"
    >
      {/* Top Header */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-14 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-[10px] tracking-[0.32em] uppercase text-[#0D0C0E]/60">
              SAAVI. — WORKS
            </span>
            <span aria-hidden="true" className="text-[#8E1B3A]/60">·</span>
            <span className="text-[10.5px] tracking-[0.26em] uppercase text-[#8E1B3A]">
              03 / SELECTED WORKS
            </span>
          </div>
          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.0] tracking-[0.01em] text-[#0D0C0E]">
            Featured Projects
            <StarburstIcon />
          </h2>
        </div>

        <div className="flex items-center gap-4">
          {!interacted && (
            <p className="text-[10.5px] tracking-[0.22em] uppercase text-[#8E1B3A]">
              Drag to explore · Arrow keys
            </p>
          )}
          <span className="text-[11px] tracking-[0.22em] text-[#0D0C0E]/70">
            {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* LiquidDrag Interactive Stage */}
      <div
        className="relative z-10 w-full border-y border-[#0D0C0E]/15"
        style={{ height: 'clamp(250px, 37vh, 360px)' }}
        onPointerDown={() => setInteracted(true)}
      >
        <LiquidDrag
          items={items}
          initialIndex={0}
          duration={0.85}
          dragSensitivity={1}
          distortion={1}
          dispersion={0.6}
          shine={0.8}
          titleSize={1}
          imageSize={1}
          rotateImages={false}
          fontFamily='"Cormorant Garamond", Georgia, serif'
          fontWeight={500}
          maxDpr={2}
          loop
          keyboard
          draggable
          showArrows
          onIndexChange={handleIndexChange}
          ariaLabel="Featured projects carousel"
          className="h-full w-full aspect-auto!"
        />
      </div>

      {/* Light Split Panel with Faded Website Image Background */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-14 pt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.24 }}
            className="relative overflow-hidden border border-[#0D0C0E]/18 bg-[#FAF6EE] p-6 sm:p-8"
          >
            {/* Website Image Background with Subtle Opacity + Light Ivory Veil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.16] saturate-[0.75]"
              style={{ backgroundImage: `url('${activeProject.slide.image}')` }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(243,237,226,0.92) 0%, rgba(243,237,226,0.82) 55%, rgba(243,237,226,0.92) 100%)',
              }}
            />

            {/* Two-Column Content: Project Name on Left, Details & 2 Buttons on Right */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Side: Project Name & Status */}
              <div className="lg:col-span-5 lg:pr-6 lg:border-r lg:border-[#0D0C0E]/15">
                <div className="flex flex-wrap items-center gap-3 text-[10.5px] tracking-[0.22em] uppercase">
                  <span className="text-[#8E1B3A] font-medium">
                    {activeProject.index} · {activeProject.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.16em] ${
                      activeProject.ongoing
                        ? 'border-[#8E1B3A]/70 bg-[#8E1B3A]/10 text-[#8E1B3A]'
                        : 'border-[#0D0C0E]/25 text-[#0D0C0E]/75'
                    }`}
                  >
                    {activeProject.ongoing && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#8E1B3A] animate-pulse"
                      />
                    )}
                    <span>
                      {activeProject.ongoing ? 'Project in progress' : activeProject.statusLabel}
                    </span>
                  </span>
                </div>

                <h3 className="mt-3 font-serif font-normal text-4xl sm:text-5xl text-[#0D0C0E] leading-[0.98]">
                  {activeProject.title}
                </h3>

                <p className="mt-2.5 font-serif italic text-lg sm:text-xl text-[#0D0C0E]/80">
                  “{activeProject.tagline}”
                </p>

                <Link
                  to={`/projects/${activeProject.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#8E1B3A] hover:text-[#0D0C0E] transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right Side: Details + GitHub & Vercel Live Buttons */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#8E1B3A] mb-1">
                      Solution
                    </p>
                    <p className="text-xs sm:text-[13px] font-light leading-[1.55] text-[#0D0C0E]/85">
                      {activeProject.whatItIs}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#8E1B3A] mb-1">
                      {activeProject.ongoing ? 'Currently Building' : 'What Was Built'}
                    </p>
                    <p className="text-xs sm:text-[13px] font-light leading-[1.55] text-[#0D0C0E]/85">
                      {activeProject.whatIBuilt}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#0D0C0E]/20 bg-[#F3EDE2]/80 px-2.5 py-0.5 text-[10px] tracking-[0.1em] uppercase text-[#0D0C0E]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons: GitHub + Demo Video + Live */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={activeProject.links.github}
                    target={activeProject.links.github.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0D0C0E]/35 bg-[#F3EDE2]/80 px-5 py-2 text-[11px] tracking-[0.16em] uppercase text-[#0D0C0E] hover:border-[#8E1B3A] hover:text-[#8E1B3A] transition-colors"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>GitHub Link</span>
                  </a>

                  {activeProject.links.video && (
                    <a
                      href={activeProject.links.video}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[#0D0C0E] bg-[#0D0C0E] px-5 py-2 text-[11px] tracking-[0.16em] uppercase text-[#F3EDE2] hover:border-[#8E1B3A] hover:bg-[#8E1B3A] transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 text-[#C8A97E]" />
                      <span>Demo Video</span>
                    </a>
                  )}

                  {activeProject.links.live.startsWith('http') && (
                    <a
                      href={activeProject.links.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[#0D0C0E] bg-[#0D0C0E] px-5 py-2 text-[11px] tracking-[0.16em] uppercase text-[#F3EDE2] hover:border-[#8E1B3A] hover:bg-[#8E1B3A] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#C8A97E]" />
                      <span>Live · Vercel</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
