import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileDown, Mail } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SocialPillGroup } from '../components/SocialIcons';
import { CONTACT_DATA, SITE_META } from '../data/site';

export default function ContactSection({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const signOffRef = useRef<HTMLDivElement>(null);
  const fullText = CONTACT_DATA.signOff;
  const [typed, setTyped] = useState(reducedMotion ? fullText : '');
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setTyped(fullText);
      return undefined;
    }

    const el = signOffRef.current;
    if (!el) return undefined;

    let timer: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          let i = 0;
          timer = window.setInterval(() => {
            i += 1;
            setTyped(fullText.slice(0, i));
            if (i >= fullText.length && timer !== null) {
              window.clearInterval(timer);
            }
          }, 36);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer !== null) window.clearInterval(timer);
    };
  }, [fullText, reducedMotion]);

  const emailHref = SITE_META.links.email.startsWith('{')
    ? SITE_META.links.email
    : `mailto:${SITE_META.links.email}`;

  return (
    <footer
      id="contact"
      className="border-t border-[#0D0C0E]/12 bg-[#F3EDE2] text-[#0D0C0E] pt-24 pb-14 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-16 border-b border-[#0D0C0E]/18">
          <div className="lg:col-span-7">
            <SectionHeader
              label={CONTACT_DATA.sectionLabel}
              title={CONTACT_DATA.heading}
              subtitle={CONTACT_DATA.subcopy}
              tone="light"
            />

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={emailHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#0D0C0E]/40 px-6 py-3 text-xs tracking-[0.16em] uppercase text-[#0D0C0E] hover:border-[#8E1B3A] hover:bg-[#8E1B3A] hover:text-[#F3EDE2] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_META.links.email}</span>
              </a>

              <a
                href={SITE_META.links.resume}
                target={
                  SITE_META.links.resume.startsWith('http') || SITE_META.links.resume.startsWith('/')
                    ? '_blank'
                    : undefined
                }
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D0C0E]/25 px-6 py-3 text-xs tracking-[0.16em] uppercase text-[#0D0C0E]/80 hover:border-[#8E1B3A] hover:text-[#8E1B3A] transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#0D0C0E]/65">
              Profiles
            </p>
            <SocialPillGroup size="md" tone="light" />
          </div>
        </div>

        <div
          ref={signOffRef}
          className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#0D0C0E]/75"
        >
          <p className="font-serif italic text-lg sm:text-xl text-[#8E1B3A] min-h-[28px]">
            {typed}
            {!reducedMotion && typed.length < fullText.length && (
              <span
                aria-hidden="true"
                className="inline-block w-px h-4 ml-1 bg-[#8E1B3A] align-middle animate-pulse"
              />
            )}
          </p>

          <p className="tracking-[0.18em] uppercase text-[11px] text-[#0D0C0E]/65">
            © {new Date().getFullYear()} {SITE_META.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
