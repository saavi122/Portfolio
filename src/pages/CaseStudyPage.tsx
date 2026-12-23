import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import Navbar from '../components/Navbar';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import { GitHubIcon } from '../components/SocialIcons';
import SceneWrapper from '../components/three/SceneWrapper';
import EmbeddingSpaceModel from '../components/three/EmbeddingSpaceModel';
import AnomalyFieldModel from '../components/three/AnomalyFieldModel';
import {
  AnomalyFieldFallback,
  EmbeddingSpaceFallback,
} from '../components/three/StaticModelFallbacks';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const reducedMotion = usePrefersReducedMotion();
  const project = getProjectBySlug(slug);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0D0C0E] text-[#F3EDE2] flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <p className="editorial-label text-[#C8A97E] mb-3">404 · CASE STUDY NOT FOUND</p>
          <h1 className="font-serif text-5xl text-[#F3EDE2]">Uncharted Chapter</h1>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#F3EDE2]/40 px-6 py-2.5 text-xs tracking-[0.16em] uppercase hover:border-[#C8A97E]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </main>
      </div>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#0D0C0E] text-[#F3EDE2]"
    >
      <Navbar />

      <main className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#BDBABA] hover:text-[#C8A97E] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Case Studies</span>
        </Link>

        {/* Ongoing / WIP Banner for PulseBridge */}
        {project.ongoing && (
          <div className="mt-8 border border-[#8E1B3A]/60 bg-[#8E1B3A]/12 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#8E1B3A] animate-pulse"
              />
              <span className="text-xs tracking-[0.22em] uppercase text-[#E8B4BC]">
                Work in progress · Currently building
              </span>
            </div>
            <span className="text-xs text-[#BDBABA]">
              Features below are separated into Implemented, In progress, and Planned.
            </span>
          </div>
        )}

        {/* Case Study Hero */}
        <header className="mt-10 pb-12 border-b border-[#BDBABA]/20">
          <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.26em] uppercase">
            <span className="text-[#C8A97E]">Case Study {project.index}</span>
            <span className="text-[#8E1B3A]">·</span>
            <span className="text-[#BDBABA]">{project.category}</span>
            <span className="text-[#8E1B3A]">·</span>
            <span className="text-[#E8B4BC]">{project.statusLabel}</span>
          </div>

          <h1 className="mt-4 font-serif font-normal text-5xl sm:text-7xl leading-[0.95] text-[#F3EDE2]">
            {project.title}
          </h1>

          <p className="mt-5 font-serif italic text-2xl sm:text-3xl text-[#BDBABA]">
            “{project.tagline}”
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.links.github}
              target={project.links.github.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F3EDE2]/40 px-5 py-2.5 text-xs tracking-[0.16em] uppercase text-[#F3EDE2] hover:border-[#C8A97E] hover:bg-[#C8A97E]/12 transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            {project.links.video && (
              <a
                href={project.links.video}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8A97E]/50 px-5 py-2.5 text-xs tracking-[0.16em] uppercase text-[#F3EDE2] hover:border-[#C8A97E] hover:bg-[#C8A97E]/12 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>Demo Video</span>
              </a>
            )}
            {project.links.live.startsWith('http') && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[#BDBABA]/30 px-5 py-2.5 text-xs tracking-[0.16em] uppercase text-[#BDBABA] hover:border-[#C8A97E] hover:text-[#F3EDE2] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live</span>
              </a>
            )}
          </div>
        </header>

        {/* Overview Triad */}
        <section className="py-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[#BDBABA]/18">
          <div>
            <p className="editorial-label text-[#C8A97E] mb-3">What It Is</p>
            <p className="text-sm font-light leading-relaxed text-[#BDBABA]">
              {project.whatItIs}
            </p>
          </div>
          <div>
            <p className="editorial-label text-[#C8A97E] mb-3">Problem It Solves</p>
            <p className="text-sm font-light leading-relaxed text-[#BDBABA]">
              {project.problemItSolves}
            </p>
          </div>
          <div>
            <p className="editorial-label text-[#C8A97E] mb-3">What I Personally Built</p>
            <p className="text-sm font-light leading-relaxed text-[#BDBABA]">
              {project.whatIBuilt}
            </p>
          </div>
        </section>

        {/* Interactive 3D Research Figure (Model 2 for WhyCode, Model 3 for GigSure; desktop only per mobile 3D rule) */}
        {project.modelId && isDesktop && (
          <section className="py-14 border-b border-[#BDBABA]/18">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="font-serif text-3xl text-[#F3EDE2]">
                {project.modelId === 'embedding'
                  ? '3D Embedding & Retrieval Space'
                  : '3D Fraud Anomaly Field'}
              </h2>
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#BDBABA]">
                Drag to orbit
              </span>
            </div>

            <div className="border border-[#C8A97E]/30 bg-[#121114]">
              {project.modelId === 'embedding' ? (
                <SceneWrapper
                  reducedMotion={reducedMotion}
                  fallback={<EmbeddingSpaceFallback />}
                  caption="Fig. 02 · Embedding space (top-k crimson retrieval rays)"
                  cameraPosition={[0, 0, 5.2]}
                  className="h-[360px]"
                >
                  <EmbeddingSpaceModel />
                </SceneWrapper>
              ) : (
                <SceneWrapper
                  reducedMotion={reducedMotion}
                  fallback={<AnomalyFieldFallback />}
                  caption="Fig. 03 · Anomaly field (DBSCAN hulls & Isolation Forest split)"
                  cameraPosition={[0, 0, 5.4]}
                  className="h-[360px]"
                >
                  <AnomalyFieldModel />
                </SceneWrapper>
              )}
            </div>
          </section>
        )}

        {/* Animated Inline SVG Architecture Diagram */}
        <section className="py-14 border-b border-[#BDBABA]/18">
          <h2 className="font-serif text-3xl text-[#F3EDE2] mb-6">
            System Architecture
          </h2>
          <ArchitectureDiagram
            architecture={project.architecture}
            reducedMotion={reducedMotion}
          />
        </section>

        {/* Tech Stack */}
        <section className="py-12 border-b border-[#BDBABA]/18">
          <p className="editorial-label text-[#C8A97E] mb-4">Tech Stack</p>
          <div className="flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#BDBABA]/25 px-3.5 py-1.5 text-xs tracking-[0.08em] text-[#F3EDE2]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Deep-Dive Chapters */}
        <section className="py-14 border-b border-[#BDBABA]/18">
          <p className="editorial-label text-[#C8A97E] mb-6">Engineering Chapters</p>
          <div className="space-y-8">
            {project.chapters.map((ch, idx) => (
              <article
                key={ch.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-8 border-b border-[#BDBABA]/14 last:border-b-0 last:pb-0"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="text-[11px] tracking-[0.24em] text-[#8E1B3A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F3EDE2]">
                    {ch.title}
                  </h3>
                </div>
                <p className="md:col-span-8 text-sm sm:text-[15px] font-light leading-relaxed text-[#BDBABA]">
                  {ch.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Decisions & Challenges */}
        <section className="py-14 grid grid-cols-1 md:grid-cols-2 gap-10 border-b border-[#BDBABA]/18">
          <div>
            <p className="editorial-label text-[#C8A97E] mb-4">Key Technical Decisions</p>
            <ul className="space-y-3 text-sm font-light leading-relaxed text-[#BDBABA]">
              {project.technicalDecisions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C8A97E] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="editorial-label text-[#C8A97E] mb-4">Challenges</p>
            <ul className="space-y-3 text-sm font-light leading-relaxed text-[#BDBABA]">
              {project.challenges.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8E1B3A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Implemented / In progress / Planned Table */}
        <section className="py-14 border-b border-[#BDBABA]/18">
          <div className="mb-6">
            <p className="editorial-label text-[#C8A97E] mb-2">Scope &amp; Honesty</p>
            <h2 className="font-serif text-3xl text-[#F3EDE2]">
              Implemented · In Progress · Planned
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#BDBABA]/22">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#BDBABA]/22 bg-[#141216]">
                  <th className="py-3.5 px-5 text-[11px] tracking-[0.24em] uppercase text-[#BDBABA] font-normal">
                    Capability
                  </th>
                  <th className="py-3.5 px-5 text-[11px] tracking-[0.24em] uppercase text-[#BDBABA] font-normal w-44">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {project.statusTable.map((row) => (
                  <tr
                    key={row.item}
                    className="border-b border-[#BDBABA]/14 last:border-b-0"
                  >
                    <td className="py-4 px-5 font-light text-[#F3EDE2]">
                      {row.item}
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-block border px-2.5 py-0.5 text-[11px] tracking-[0.14em] uppercase ${
                          row.status === 'Implemented'
                            ? 'border-[#C8A97E]/70 text-[#C8A97E]'
                            : row.status === 'In progress'
                            ? 'border-[#8E1B3A]/70 text-[#E8B4BC]'
                            : 'border-[#BDBABA]/30 text-[#BDBABA]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Next Case Study */}
        <section className="pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="editorial-label text-[#C8A97E] mb-1">Next Case Study</p>
            <h2 className="font-serif text-3xl text-[#F3EDE2]">
              {nextProject.index} · {nextProject.title}
            </h2>
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#F3EDE2]/40 px-6 py-3 text-xs tracking-[0.18em] uppercase text-[#F3EDE2] hover:border-[#8E1B3A] hover:bg-[#8E1B3A] transition-colors self-start sm:self-auto"
          >
            <span>Open Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </motion.div>
  );
}
