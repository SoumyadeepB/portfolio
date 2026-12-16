import { useSectionAnchor } from '@/shared/hooks/useSectionAnchor'
import { DegreeLaptop } from './DegreeLaptop'
import { SectionHeader } from '@/shared/ui/SectionHeader'
import { EDUCATION } from './education.data'
import { EducationTimeline } from './EducationTimeline'

export default function EducationSection() {
  useSectionAnchor('education')

  return (
    <section id="education" className="section-block">
      <div className="section-wrap">
        <div className="education-opening">
          <SectionHeader
            eyebrow="Education"
            title="Foundations in computer science, ML, and systems thinking."
            compact
          />
          <DegreeLaptop items={EDUCATION} />
        </div>
        <EducationTimeline items={EDUCATION} />
      </div>
    </section>
  )
}
