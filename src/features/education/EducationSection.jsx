import { SectionHeader } from '@/shared/ui/SectionHeader'
import { EDUCATION } from './education.data'
import { EducationTimeline } from './EducationTimeline'

export default function EducationSection() {
  return (
    <section id="education" className="section-block">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Education"
          title="Foundations in computer science, ML, and systems thinking."
          compact
        />
        <EducationTimeline items={EDUCATION} />
      </div>
    </section>
  )
}
