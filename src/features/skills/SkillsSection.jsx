import { useState } from 'react'
import { useSectionAnchor } from '@/shared/hooks/useSectionAnchor'
import SkillHub from './SkillHub'
import './skillHub.css'
import { SectionHeader } from '@/shared/ui/SectionHeader'
import { SkillCard } from './SkillCard'
import { SKILL_CATEGORIES } from './skills.data'

export default function SkillsSection() {
  const [active, setActive] = useState(2)

  useSectionAnchor('skills')

  return (
    <section id="skills" className="section-block section-block-lined">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Capabilities"
          title="Tooling, languages, and execution range."
          intro="Full-stack across ML systems, cloud infrastructure, and product delivery — from PyTorch and LangGraph to AWS and on-device optimization."
        />
        <div className="mt-12 skills-layout">
          <SkillHub active={active} onSelect={setActive} />
          <div className="skills-index">
            {SKILL_CATEGORIES.map((category, index) => (
              <SkillCard key={category.title} category={category} index={index}
                active={active === index} onSelect={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
