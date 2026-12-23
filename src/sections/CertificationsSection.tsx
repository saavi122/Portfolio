import { ArrowUpRight, Award } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { CERTIFICATIONS } from '../data/certifications';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-t border-[#BDBABA]/18 bg-[#0D0C0E] text-[#F3EDE2] py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeader
          label="CREDENTIALS"
          title="Certifications"
          subtitle="Verified credentials and industry certifications."
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.index}
              className="group border border-[#BDBABA]/22 bg-[#141216] p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-[#C8A97E]/55"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] tracking-[0.24em] uppercase">
                  <span className="text-[#C8A97E]">
                    {cert.index} · {cert.issuer}
                  </span>
                  <Award className="w-4 h-4 text-[#8E1B3A]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl text-[#F3EDE2] leading-snug">
                  {cert.title}
                </h3>

                <p className="mt-3 text-sm font-light leading-relaxed text-[#BDBABA]">
                  {cert.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#BDBABA]/14">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F3EDE2]/35 px-5 py-2 text-[11px] tracking-[0.16em] uppercase text-[#F3EDE2] hover:border-[#C8A97E] hover:bg-[#C8A97E]/12 transition-colors"
                >
                  <span>View Certificate</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A97E]" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
