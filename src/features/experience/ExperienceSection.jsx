import { SectionHeader } from '@/shared/ui/SectionHeader'
import { ExperienceCard } from './ExperienceCard'
import { EXPERIENCE } from './experience.data'

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block section-block-lined">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Experience"
          title="Built across startups, research labs, and enterprise delivery."
          compact
        />
        <div className="mt-12 space-y-6">
          {EXPERIENCE.map((item, index) => (
            <ExperienceCard key={item.company} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
