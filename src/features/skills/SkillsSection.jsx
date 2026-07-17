import { SectionHeader } from '@/shared/ui/SectionHeader'
import { SkillCard } from './SkillCard'
import { SKILL_CATEGORIES } from './skills.data'

export default function SkillsSection() {
  return (
    <section id="skills" className="section-block section-block-lined">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Capabilities"
          title="Tooling, languages, and execution range."
          intro="Full-stack across ML systems, cloud infrastructure, and product delivery — from PyTorch and LangGraph to AWS and on-device optimization."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
