import { useEffect } from 'react'
import { SectionHeader } from '@/shared/ui/SectionHeader'
import { useInView } from '@/shared/hooks/useInView'
import ProjectTerminal from './ProjectTerminal'
import './projectMotion.css'

// Keep the earlier transitions available for side-by-side review.
const preview = new URLSearchParams(window.location.search).get('motion')
const motion = ['original', 'scrub', 'glide'].includes(preview) ? preview : 'layered'

export default function ProjectsSection() {
  const [sectionRef, entered] = useInView({ threshold: 0, once: false })
  const [stageRef, stageVisible] = useInView({ threshold: 0, once: false })
  // The browser can resolve the fragment before this lazy section mounts.
  useEffect(() => {
    if (window.location.hash === '#projects' && window.scrollY === 0) {
      sectionRef.current?.scrollIntoView({ behavior: 'instant' })
    }
  }, [sectionRef])
  return (
    <section ref={sectionRef} id="projects" className="section-block" data-motion={motion} data-entered={entered}>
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
        <div ref={stageRef} className="project-stage mt-10" data-visible={stageVisible}>
          <ProjectTerminal />
        </div>
      </div>
    </section>
  )
}
