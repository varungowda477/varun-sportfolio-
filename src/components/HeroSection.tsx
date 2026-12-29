import { ArrowDownRight, Download } from 'lucide-react';
import { MARQUEE_TERMS, PROFILE, SUMMARY_HIGHLIGHTS } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  const repeatedTerms = [...MARQUEE_TERMS, ...MARQUEE_TERMS];

  return (
    <section id="home" className="relative overflow-hidden border-b border-[rgba(148,163,184,0.12)]">
      {/* Subtle top-right ambient navy light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[520px] rounded-full bg-[#1D4ED8]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-6 pb-14 pt-12 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
        {/* Split-screen hero matching equal visual weight */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#60A5FA]">{PROFILE.kicker}</p>

            <h1 className="mt-4 font-display text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F1F5F9]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-lg font-medium leading-snug text-[#CBD5E1] sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-[58ch] text-[15px] leading-relaxed text-[#94A3B8] sm:text-base">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2563EB]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeFilePath}
                download="Varun_N_Resume.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0B111E] px-6 py-2.5 text-sm font-medium text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#60A5FA]/50 hover:bg-[#101829]"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={PROFILE.heroImage}
              alt={PROFILE.heroImageAlt}
              label="Software Engineering & Data Science"
              loading="eager"
              className="aspect-[4/3] h-full w-full rounded-2xl border border-[rgba(148,163,184,0.16)] lg:min-h-[380px]"
              imgClassName="transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Full-width factual summary row directly below hero split */}
        <div className="mt-14 grid grid-cols-2 gap-y-6 border-t border-[rgba(148,163,184,0.12)] pt-8 sm:grid-cols-4 sm:gap-x-8">
          {SUMMARY_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`${idx > 0 ? 'sm:border-l sm:border-[rgba(148,163,184,0.12)] sm:pl-8' : ''}`}
            >
              <div className="font-mono text-2xl font-medium tracking-tight text-[#F1F5F9] tabular-nums sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-sm text-[#94A3B8]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle ambient editorial marquee divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[rgba(148,163,184,0.1)] bg-[#070C16] py-3.5"
      >
        <div className="marquee-track items-center gap-8 text-xs font-medium tracking-[0.08em] text-[#64748B]">
          {repeatedTerms.map((term, index) => (
            <span key={`${term}-${index}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{term}</span>
              <span className="text-[#3B82F6]/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
