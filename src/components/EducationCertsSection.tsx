import { ArrowUpRight, ExternalLink, FileImage, GraduationCap, Maximize2 } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  type CertificationItem,
  type EducationItem,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface EducationCertsSectionProps {
  onSelectCert: (cert: CertificationItem) => void;
  onSelectMarksCard: (edu: EducationItem) => void;
}

export function EducationCertsSection({
  onSelectCert,
  onSelectMarksCard,
}: EducationCertsSectionProps) {
  const eduReveal = useReveal<HTMLElement>();
  const certReveal = useReveal<HTMLElement>();

  return (
    <>
      {/* Education Timeline Section */}
      <section
        id="education"
        ref={eduReveal.ref}
        className={`reveal-section ${eduReveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] bg-[#070B14] py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
                04. Education
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
                Academic timeline
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                Complete academic progression from SSLC and 2nd PUC (CEBA) to Bachelor of Computer
                Applications in Data Science.
              </p>

              <button
                type="button"
                onClick={() => onSelectMarksCard(EDUCATION_TIMELINE[1])}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#0B111E] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/50 hover:text-white"
              >
                <FileImage className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Marks Card Gallery</span>
              </button>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative space-y-6 pl-8 before:absolute before:left-[5px] before:top-6 before:bottom-6 before:w-px before:bg-[rgba(148,163,184,0.22)]">
                {EDUCATION_TIMELINE.map((item) => {
                  const hasMarksCardOption = item.id === 'puc' || item.id === 'sslc';
                  return (
                    <li key={item.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 top-7 h-[11px] w-[11px] rounded-full border-2 border-[#3B82F6] bg-[#070B14]"
                      />
                      <article className="rounded-2xl border border-[rgba(148,163,184,0.14)] bg-[#0B111E] p-6 transition-colors duration-200 hover:border-[rgba(96,165,250,0.34)] sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-xs text-[#60A5FA] tabular-nums">
                              <span>{item.levelLabel}</span>
                              <span aria-hidden="true" className="text-[#475569]">·</span>
                              <span>{item.period}</span>
                            </div>
                            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F1F5F9]">
                              {item.degree}
                            </h3>
                            {item.specialization && (
                              <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                                {item.specialization}
                              </p>
                            )}
                          </div>

                          <div className="shrink-0 text-left sm:text-right">
                            <p className="text-xs text-[#64748B]">{item.scoreLabel}</p>
                            <p className="font-mono text-2xl font-medium tracking-tight text-[#F1F5F9] tabular-nums">
                              {item.scoreValue}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-sm text-[#94A3B8]">
                          <GraduationCap className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                          <span>{item.institution}</span>
                        </div>

                        <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#64748B]">
                          {item.details}
                        </p>

                        {hasMarksCardOption && (
                          <div className="mt-5 flex items-center justify-between border-t border-[rgba(148,163,184,0.12)] pt-4">
                            <button
                              type="button"
                              onClick={() => onSelectMarksCard(item)}
                              className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-[#60A5FA] transition-colors hover:text-white"
                            >
                              <FileImage className="h-4 w-4" aria-hidden="true" />
                              <span>View Original Marks Card</span>
                            </button>
                            <span className="text-xs text-[#64748B]">
                              {item.marksCardImage ? 'Image attached' : 'Upload pending'}
                            </span>
                          </div>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        ref={certReveal.ref}
        className={`reveal-section ${certReveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
              05. Certifications
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
              Verified certificates and credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Original uploaded certificates displayed without modification. Select any certificate
              to inspect it in a larger preview.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#0B111E] transition-colors duration-200 hover:border-[rgba(96,165,250,0.4)]"
              >
                {/* Exact unedited certificate thumbnail preview */}
                <button
                  type="button"
                  onClick={() => onSelectCert(cert)}
                  aria-label={`Open larger preview for ${cert.title}`}
                  className="relative block w-full overflow-hidden border-b border-[rgba(148,163,184,0.14)] bg-[#F8FAFC] p-3 text-left sm:p-4 focus-visible:outline-offset-[-2px]"
                >
                  <div className="relative aspect-[1.414/1] w-full overflow-hidden rounded-lg bg-white">
                    <img
                      src={cert.previewImage}
                      alt={cert.previewImageAlt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A]">
                    <Maximize2 className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Click to enlarge original certificate</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#64748B]">
                    <span className="tabular-nums">{cert.index}</span>
                    {cert.category && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#60A5FA]">{cert.category}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{cert.date}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-tight text-[#F1F5F9]">
                    <button
                      type="button"
                      onClick={() => onSelectCert(cert)}
                      className="text-left transition-colors hover:text-[#60A5FA]"
                    >
                      {cert.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-[#94A3B8]">
                    Issued by <span className="text-[#E2E8F0]">{cert.issuer}</span>
                  </p>

                  <p className="mb-6 mt-2 font-mono text-xs text-[#64748B]">
                    ID: <span className="text-[#94A3B8]">{cert.credentialId}</span>
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,163,184,0.12)] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectCert(cert)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-[#60A5FA] transition-colors hover:text-white"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-4">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-[#60A5FA]"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={cert.originalFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#94A3B8] transition-colors hover:text-white"
                      >
                        <span>{cert.originalFileLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
