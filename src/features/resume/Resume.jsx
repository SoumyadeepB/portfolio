import { SITE, SOCIAL_LINKS } from '@/config/site'
import { formatPeriod } from '@/lib/date'
import { EXPERIENCE } from '../experience/experience.data'
import { EDUCATION } from '../education/education.data'
import { SKILL_CATEGORIES } from '../skills/skills.data'
import './resume.css'

export default function Resume() {
  return (
    <main className="resume">
      <nav>
        <a href={import.meta.env.BASE_URL}>← Portfolio</a>
        <button onClick={() => window.print()}>Print / Save as PDF</button>
      </nav>
      <h1>{SITE.name}</h1>
      <p>{SITE.role} · {EXPERIENCE[0].location}</p>
      <address>
        {SOCIAL_LINKS.map(link => (
          <a key={link.id} href={link.url}>
            {link.id === 'email' ? SITE.email : link.url.replace('https://', '')}
          </a>
        ))}
      </address>
      <h2>Experience</h2>
      {EXPERIENCE.map(job => (
        <article key={job.company}>
          <header>
            <h3>{job.company}</h3>
            <span>{formatPeriod(job.startDate, job.endDate)}</span>
          </header>
          <p>{job.role} · {job.location}</p>
          <ul>
            {job.highlights.slice(0, 3).map(point => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
      <h2>Education</h2>
      {EDUCATION.map(item => (
        <article key={item.institution}>
          <header><h3>{item.institution}</h3><span>{item.period}</span></header>
          <p>{item.degree}</p>
        </article>
      ))}
      <h2>Skills</h2>
      {SKILL_CATEGORIES.map(group => (
        <p key={group.title}><strong>{group.title}</strong> · {group.skills.join(', ')}</p>
      ))}
    </main>
  )
}
