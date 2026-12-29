import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function AboutSkillsSection() {
  const aboutReveal = useReveal<HTMLElement>();
  const skillsReveal = useReveal<HTMLElement>();

  const academicFacts = [
    { label: 'Program', value: 'Bachelor of Computer Applications (BCA)' },
    { label: 'Specialization', value: 'Data Science' },
    { label: 'Institution', value: PROFILE.institution },
    { label: 'Current CGPA', value: PROFILE.cgpa },
    { label: 'Career Interests', value: PROFILE.careerInterests.join(' · ') },
  ];

  return (
    <>
      {/* About Me Section */}
      <section
        id="about"
        ref={aboutReveal.ref}
        className={`reveal-section ${aboutReveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">01. About Me</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
                Building software grounded in data and clear fundamentals
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#94A3B8] sm:text-base">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[65ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="border-t border-[rgba(148,163,184,0.16)]">
                {academicFacts.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 border-b border-[rgba(148,163,184,0.12)] py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#64748B] sm:col-span-4 sm:pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#E2E8F0] tabular-nums sm:col-span-8">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        ref={skillsReveal.ref}
        className={`reveal-section ${skillsReveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] bg-[#070B14] py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
                02. Technical Skills
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
                Languages, web tools, and analytical foundations
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[#64748B]">
              Qualitative focus levels reflecting academic coursework and hands-on projects.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col border-t border-[rgba(148,163,184,0.22)] pt-6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    {group.index}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {group.description}
                </p>

                <ul className="mt-6 space-y-5">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-[#E2E8F0]">{skill.name}</span>
                        <span className="text-xs text-[#64748B]">{skill.tier}</span>
                      </div>
                      <div
                        className="mt-2 grid grid-cols-4 gap-1.5"
                        role="meter"
                        aria-label={`${skill.name} focus level: ${skill.tier}`}
                        aria-valuemin={0}
                        aria-valuemax={4}
                        aria-valuenow={skill.level}
                      >
                        {[1, 2, 3, 4].map((segment) => (
                          <span
                            key={segment}
                            className={`h-1 rounded-xs transition-colors duration-200 ${
                              segment <= skill.level
                                ? 'bg-[#3B82F6]'
                                : 'bg-[rgba(148,163,184,0.16)]'
                            }`}
                          />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
