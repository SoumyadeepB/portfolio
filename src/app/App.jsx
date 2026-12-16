import { lazy, Suspense, useCallback, useState } from 'react'
import GreetingIntro from '@/features/intro/GreetingIntro'
import HeroSection from '@/features/hero/HeroSection'
import Footer from '@/shared/layout/Footer'
import Navbar from '@/shared/layout/Navbar'

const ProjectsSection = lazy(() => import('@/features/projects/ProjectsSection'))
const ExperienceSection = lazy(() => import('@/features/experience/ExperienceSection'))
const EducationSection = lazy(() => import('@/features/education/EducationSection'))
const SkillsSection = lazy(() => import('@/features/skills/SkillsSection'))
const AchievementsSection = lazy(() => import('@/features/achievements/AchievementsSection'))

function SectionFallback({ id }) {
  return <section id={id} className="section-block min-h-[35vh]" aria-label={`Loading ${id}`} />
}

function DeferredSection({ id, children }) {
  return <Suspense fallback={<SectionFallback id={id} />}>{children}</Suspense>
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(() => new URLSearchParams(location.search).has('book'))
  const completeIntro = useCallback(() => setIntroComplete(true), [])

  return (
    <div className={`min-h-screen antialiased app-surface ${introComplete ? 'app-ready' : 'app-entering'}`}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      {!introComplete && <GreetingIntro onComplete={completeIntro} />}
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <DeferredSection id="projects"><ProjectsSection /></DeferredSection>
        <DeferredSection id="experience"><ExperienceSection /></DeferredSection>
        <DeferredSection id="education"><EducationSection /></DeferredSection>
        <DeferredSection id="skills"><SkillsSection /></DeferredSection>
        <DeferredSection id="achievements"><AchievementsSection /></DeferredSection>
      </main>
      <Footer />
    </div>
  )
}
