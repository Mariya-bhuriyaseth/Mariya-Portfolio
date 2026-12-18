import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Security Engineering & Hands-On Labs"
          description="Practical projects spanning phishing/scam detection, role-based mobile workflows, OWASP Top 10 web testing, and guided cybersecurity labs."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
