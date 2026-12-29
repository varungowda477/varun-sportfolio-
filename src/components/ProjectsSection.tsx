import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { MediaFrame } from './MediaFrame';

type FilterValue = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = ['All', 'Machine Learning', 'Software & Database'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [linkNotice, setLinkNotice] = useState<string | null>(null);
  const reveal = useReveal<HTMLElement>();

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handlePendingLink = (label: string, projectTitle: string) => {
    setLinkNotice(
      `${label} link for "${projectTitle}" is a placeholder. Add the real URL in src/data/portfolioData.ts.`
    );
  };

  return (
    <section
      id="projects"
      ref={reveal.ref}
      className={`reveal-section ${reveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] py-20 lg:py-24`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
              03. Selected Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
              Coursework and applied engineering projects
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0B111E] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(option);
                    setLinkNotice(null);
                  }}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {linkNotice && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-[rgba(96,165,250,0.28)] bg-[#0D1628] px-4 py-3 text-sm text-[#CBD5E1]"
          >
            <span>{linkNotice}</span>
            <button
              type="button"
              onClick={() => setLinkNotice(null)}
              className="text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.14)] bg-[#0B111E] transition-colors duration-200 hover:border-[rgba(96,165,250,0.38)]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="block w-full overflow-hidden text-left focus-visible:outline-offset-[-2px]"
                aria-label={`View details for ${project.title}`}
              >
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt}
                  label={project.title}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#64748B]">
                  <span className="tabular-nums">{project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left transition-colors hover:text-[#60A5FA]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.shortDescription}
                </p>

                {/* Unboxed tech metadata per zero-pill discipline */}
                <p className="mb-6 mt-4 text-xs text-[#CBD5E1]/85">
                  {project.technologies.join(' · ')}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,163,184,0.12)] pt-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#60A5FA]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePendingLink('GitHub', project.title)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[#64748B] transition-colors hover:text-[#CBD5E1]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub (Placeholder)</span>
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#60A5FA]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePendingLink('Live Demo', project.title)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[#64748B] transition-colors hover:text-[#CBD5E1]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Demo (Placeholder)</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors hover:text-white"
                  >
                    <span>Case Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
