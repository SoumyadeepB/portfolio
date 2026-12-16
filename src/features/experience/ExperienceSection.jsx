import { useRef } from 'react'
import { useSectionAnchor } from '@/shared/hooks/useSectionAnchor'
import { CareerLift } from './CareerLift'
import { SectionHeader } from '@/shared/ui/SectionHeader'
import { ExperienceCard } from './ExperienceCard'
import { EXPERIENCE } from './experience.data'

export default function ExperienceSection() {
  const roles = useRef(null)
  useSectionAnchor('experience')

  return (
    <section id="experience" className="section-block section-block-lined">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Experience"
          title="Built across startups, research labs, and enterprise delivery."
          compact
        />
        <div className="career-layout mt-12">
          <CareerLift roles={roles} items={EXPERIENCE} />
          <div ref={roles} className="space-y-6">
            {EXPERIENCE.map((item, index) => (
              <ExperienceCard key={item.company} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
