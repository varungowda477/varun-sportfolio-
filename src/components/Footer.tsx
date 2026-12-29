import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_LINKS, PROFILE } from '../data/portfolioData';

function renderFooterIcon(id: 'email' | 'linkedin' | 'github') {
  if (id === 'email') return <Mail className="h-4 w-4" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  return <Github className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  return (
    <footer className="border-t border-[rgba(148,163,184,0.12)] bg-[#05080F] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 lg:flex-row lg:px-8">
        <div className="text-center lg:text-left">
          <p className="font-display text-base font-semibold text-[#F1F5F9]">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-[#64748B]">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#94A3B8]">
          <a href="#about" className="transition-colors hover:text-[#F1F5F9]">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-[#F1F5F9]">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-[#F1F5F9]">
            Projects
          </a>
          <a href="#education" className="transition-colors hover:text-[#F1F5F9]">
            Education
          </a>
          <a href="#certifications" className="transition-colors hover:text-[#F1F5F9]">
            Certifications
          </a>
          <a href="#contact" className="transition-colors hover:text-[#F1F5F9]">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          {CONTACT_LINKS.map((link) => {
            const isExternal = link.id !== 'email';
            return (
              <a
                key={link.id}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={`${link.label}: ${link.displayValue}`}
                title={`${link.label}: ${link.displayValue}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0B111E] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/50 hover:text-[#60A5FA]"
              >
                {renderFooterIcon(link.id)}
              </a>
            );
          })}

          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#60A5FA]"
          >
            <span className="hidden sm:inline">Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
