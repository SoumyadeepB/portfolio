import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Footer from './components/Footer'
import GreetingIntro from './components/GreetingIntro'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const completeIntro = useCallback(() => setIntroComplete(true), [])

  return (
    <div className={`min-h-screen antialiased app-surface ${introComplete ? 'app-ready' : 'app-entering'}`}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      {!introComplete && <GreetingIntro onComplete={completeIntro} />}
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Achievements />
      </main>
      <Footer />
    </div>
  )
}
