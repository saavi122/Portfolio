import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { EXPERTISE_GROUPS } from '../data/expertise';
import SceneWrapper from '../components/three/SceneWrapper';
import EmbeddingSpaceModel from '../components/three/EmbeddingSpaceModel';
import { EmbeddingSpaceFallback } from '../components/three/StaticModelFallbacks';

export default function ExpertiseSection({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      id="expertise"
      className="relative overflow-hidden border-t border-[#BDBABA]/18 bg-[#0D0C0E] text-[#F3EDE2] py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
    >
      {/* Quiet background research figure (Model 2) on desktop only */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-16 w-[440px] h-[340px] opacity-35"
        >
          <SceneWrapper
            reducedMotion={reducedMotion}
            fallback={<EmbeddingSpaceFallback />}
            caption="Fig. 02 · Embedding space"
            className="h-full"
          >
            <EmbeddingSpaceModel />
          </SceneWrapper>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <SectionHeader
          label="TECHNICAL ARSENAL · DARK CHAPTER"
          title="Expertise"
          subtitle="Grounded in software engineering fundamentals—spanning ML, LLM, and RAG systems, backend APIs, vector/document stores, and clean TypeScript interfaces."
          tone="dark"
        />

        <div className="mt-14 border-t border-[#C8A97E]/30">
          {EXPERTISE_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 border-b border-[#BDBABA]/18 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-[11px] tracking-[0.22em] text-[#C8A97E]">
                  {group.index}
                </span>
                <h3 className="font-serif text-2xl sm:text-[28px] text-[#F3EDE2]">
                  {group.category}
                </h3>
              </div>

              <ul className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm sm:text-[15px] font-light text-[#BDBABA]">
                {group.items.map((item, idx) => (
                  <li key={item} className="inline-flex items-center gap-6">
                    <span>{item}</span>
                    {idx < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#C8A97E]/55"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
