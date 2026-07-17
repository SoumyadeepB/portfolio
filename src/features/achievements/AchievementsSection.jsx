import { SectionHeader } from '@/shared/ui/SectionHeader'
import { AchievementCard } from './AchievementCard'
import { ACHIEVEMENTS } from './achievements.data'

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-block">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Awards"
          title="Recognition across AI and systems-focused work."
          intro="Selected from global competitions and scholarship programs in edge AI and enterprise systems — recognized among thousands of students across 120+ countries."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, index) => (
            <AchievementCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
