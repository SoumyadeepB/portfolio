import { SectionHeader } from '@/shared/ui/SectionHeader'
import ProjectTerminal from './ProjectTerminal'

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-block">
      <div className="section-wrap">
        <div className="project-signal" aria-hidden="true">
          <span>01</span><i /><span>SELECTED SYSTEMS</span>
        </div>
        <SectionHeader
          eyebrow="Selected Projects"
          title="From research prototypes to production AI platforms."
          intro="End-to-end systems spanning retrieval pipelines, agentic automation, on-device inference, and privacy-preserving ML — built for real business impact."
          introClassName="section-intro-tight"
        />
        <div className="mt-10"><ProjectTerminal /></div>
      </div>
    </section>
  )
}
