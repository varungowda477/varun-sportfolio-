import { type ReactNode, useEffect } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileImage,
  Github,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
  type EducationItem,
  type ProjectItem,
} from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ModalShellProps {
  titleId: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  titleId,
  onClose,
  children,
  maxWidthClass = 'max-w-3xl',
}: ModalShellProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`animate-modal-panel relative max-h-[92vh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl border border-[rgba(148,163,184,0.22)] bg-[#0B111E] text-[#F1F5F9]`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.25)] bg-[#05080F]/90 text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  return (
    <ModalShell titleId="project-modal-title" onClose={onClose} maxWidthClass="max-w-3xl">
      <MediaFrame
        src={project.image}
        alt={project.imageAlt}
        label={project.title}
        className="aspect-[16/9] w-full border-b border-[rgba(148,163,184,0.14)]"
      />

      <div className="p-6 sm:p-8">
        <p className="font-mono text-xs text-[#60A5FA]">
          {project.index} · {project.category}
        </p>
        <h3
          id="project-modal-title"
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9] sm:text-3xl"
        >
          {project.title}
        </h3>

        <p className="mt-4 text-[15px] leading-relaxed text-[#94A3B8]">
          {project.overview}
        </p>

        <div className="mt-6 border-t border-[rgba(148,163,184,0.12)] pt-5">
          <h4 className="text-xs font-medium text-[#64748B]">Key Focus Areas</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
            {project.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[rgba(148,163,184,0.12)] pt-5">
          <h4 className="text-xs font-medium text-[#64748B]">Technologies</h4>
          <p className="mt-2 text-sm font-medium text-[#E2E8F0]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,163,184,0.12)] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className="text-xs text-[#64748B]">
                GitHub URL: [Add in src/data/portfolioData.ts]
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.22)] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/50 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[rgba(148,163,184,0.2)] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function CertificateModal({
  cert,
  onClose,
}: {
  cert: CertificationItem;
  onClose: () => void;
}) {
  return (
    <ModalShell titleId="cert-modal-title" onClose={onClose} maxWidthClass="max-w-4xl">
      {/* Unedited full-resolution certificate viewer */}
      <div className="border-b border-[rgba(148,163,184,0.16)] bg-[#F1F5F9] p-4 pt-16 sm:p-6 sm:pt-16">
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <img
            src={cert.previewImage}
            alt={cert.previewImageAlt}
            className="mx-auto max-h-[65vh] w-full object-contain"
          />
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#60A5FA]">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Certificate {cert.index}</span>
          {cert.category && (
            <>
              <span aria-hidden="true" className="text-[#475569]">·</span>
              <span>{cert.category}</span>
            </>
          )}
        </div>

        <h3
          id="cert-modal-title"
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9]"
        >
          {cert.title}
        </h3>

        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[rgba(148,163,184,0.14)] pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-[#64748B]">Issued by</dt>
            <dd className="mt-0.5 font-medium text-[#E2E8F0]">{cert.issuer}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#64748B]">Issue date</dt>
            <dd className="mt-0.5 font-medium text-[#E2E8F0]">{cert.date}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#64748B]">Credential ID</dt>
            <dd className="mt-0.5 font-mono text-xs text-[#E2E8F0]">{cert.credentialId}</dd>
          </div>
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{cert.summary}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(148,163,184,0.14)] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={cert.originalFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{cert.originalFileLabel}</span>
            </a>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.22)] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/50 hover:text-white"
              >
                <span>Verify Certificate</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[rgba(148,163,184,0.2)] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function MarksCardModal({
  selectedEdu,
  onSelectEdu,
  onClose,
}: {
  selectedEdu: EducationItem;
  onSelectEdu: (edu: EducationItem) => void;
  onClose: () => void;
}) {
  const galleryItems = EDUCATION_TIMELINE.filter(
    (item) => item.id === 'puc' || item.id === 'sslc'
  );
  const currentIndex = Math.max(
    0,
    galleryItems.findIndex((item) => item.id === selectedEdu.id)
  );
  const active = galleryItems[currentIndex] ?? selectedEdu;

  const goPrev = () => {
    const nextIdx = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    onSelectEdu(galleryItems[nextIdx]);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % galleryItems.length;
    onSelectEdu(galleryItems[nextIdx]);
  };

  return (
    <ModalShell titleId="marks-card-modal-title" onClose={onClose} maxWidthClass="max-w-3xl">
      <div className="p-6 sm:p-8">
        <div className="pr-12">
          <p className="font-mono text-xs text-[#60A5FA]">
            Academic Marks Cards · {active.period}
          </p>
          <h3
            id="marks-card-modal-title"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9]"
          >
            {active.marksCardTitle || `${active.degree} Marks Card`}
          </h3>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {active.institution} · {active.scoreLabel}: {active.scoreValue}
          </p>
        </div>

        {/* Switcher tabs between 2nd PUC and SSLC */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {galleryItems.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectEdu(item)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#3B82F6] text-white'
                    : 'border border-[rgba(148,163,184,0.2)] bg-[#060A13] text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.levelLabel} ({item.period})
              </button>
            );
          })}
        </div>

        {/* Viewer container */}
        <div className="mt-5 overflow-hidden rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#060A13]">
          {active.marksCardImage ? (
            <img
              src={active.marksCardImage}
              alt={active.marksCardTitle || `${active.degree} original marks card`}
              className="mx-auto max-h-[60vh] w-full object-contain bg-white"
            />
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
              <FileImage className="h-10 w-10 text-[#60A5FA]/70" aria-hidden="true" />
              <p className="mt-4 font-display text-lg font-medium text-[#E2E8F0]">
                Original marks card image not uploaded yet
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#94A3B8]">
                {active.marksCardHint}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.2)] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.2)] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[rgba(148,163,184,0.2)] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function ResumePreviewModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell titleId="resume-modal-title" onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="p-6 sm:p-8">
        <div className="border-b border-[rgba(148,163,184,0.16)] pb-5 pr-10">
          <h3
            id="resume-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9]"
          >
            {PROFILE.name}
          </h3>
          <p className="mt-1 text-sm text-[#60A5FA]">{PROFILE.headline}</p>
          <p className="mt-2 font-mono text-xs text-[#94A3B8]">
            {PROFILE.email} · linkedin.com/in/varun-gowda-n-3020a0328 · github.com/varun123
          </p>
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div>
            <h4 className="font-mono text-xs font-medium text-[#60A5FA]">Education</h4>
            <div className="mt-2 space-y-2 text-[#CBD5E1]">
              {EDUCATION_TIMELINE.map((edu) => (
                <p key={edu.id}>
                  <span className="font-medium text-[#F1F5F9]">{edu.degree}</span>
                  {edu.specialization ? ` (${edu.specialization})` : ''}
                  <span className="text-[#94A3B8]">
                    {' '}
                    · {edu.institution} · {edu.period} · {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-[rgba(148,163,184,0.12)] pt-4">
            <h4 className="font-mono text-xs font-medium text-[#60A5FA]">Technical Skills</h4>
            <div className="mt-2 space-y-1 text-[#CBD5E1]">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <span className="font-medium text-[#F1F5F9]">{group.category}:</span>{' '}
                  <span className="text-[#94A3B8]">
                    {group.items.map((item) => item.name).join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-[rgba(148,163,184,0.12)] pt-4">
            <h4 className="font-mono text-xs font-medium text-[#60A5FA]">Projects</h4>
            <ul className="mt-2 space-y-1.5 text-[#94A3B8]">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="font-medium text-[#F1F5F9]">{project.title}</span> —{' '}
                  {project.shortDescription}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[rgba(148,163,184,0.12)] pt-4">
            <h4 className="font-mono text-xs font-medium text-[#60A5FA]">Certifications</h4>
            <ul className="mt-2 space-y-1.5 text-[#CBD5E1]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  {cert.title}{' '}
                  <span className="text-[#94A3B8]">
                    · {cert.issuer} · {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[rgba(148,163,184,0.14)] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[rgba(148,163,184,0.2)] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#101829] hover:text-white"
          >
            Close
          </button>
          <a
            href={PROFILE.resumeFilePath}
            download="Varun_N_Resume.pdf"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </ModalShell>
  );
}
