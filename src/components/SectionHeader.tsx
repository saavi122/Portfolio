interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const labelColor = tone === 'light' ? 'text-[#8E1B3A]' : 'text-[#C8A97E]';
  const titleColor = tone === 'light' ? 'text-[#0D0C0E]' : 'text-[#F3EDE2]';
  const subColor = tone === 'light' ? 'text-[#0D0C0E]/75' : 'text-[#BDBABA]';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {label && <p className={`editorial-label mb-3 ${labelColor}`}>{label}</p>}
      <h2
        className={`font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] leading-[1.02] tracking-[0.01em] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base font-light leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
