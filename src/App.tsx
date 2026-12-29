import { useState } from 'react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import {
  CertificateModal,
  MarksCardModal,
  ProjectModal,
  ResumePreviewModal,
} from './components/DetailModals';
import { EducationCertsSection } from './components/EducationCertsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeContactSection } from './components/ResumeContactSection';
import type { CertificationItem, EducationItem, ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [selectedMarksCard, setSelectedMarksCard] = useState<EducationItem | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#05080F] text-[#F1F5F9]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationCertsSection
          onSelectCert={setSelectedCert}
          onSelectMarksCard={setSelectedMarksCard}
        />
        <ResumeContactSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {selectedCert && (
        <CertificateModal
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}

      {selectedMarksCard && (
        <MarksCardModal
          selectedEdu={selectedMarksCard}
          onSelectEdu={setSelectedMarksCard}
          onClose={() => setSelectedMarksCard(null)}
        />
      )}

      {resumePreviewOpen && (
        <ResumePreviewModal onClose={() => setResumePreviewOpen(false)} />
      )}
    </div>
  );
}
