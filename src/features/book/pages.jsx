import { SITE, SOCIAL_LINKS } from '@/config/site'
import { assetUrl } from '@/lib/assets'
import { formatPeriod } from '@/lib/date'
import { PROJECTS } from '../projects/projects.data'
import { EXPERIENCE } from '../experience/experience.data'
import { EDUCATION } from '../education/education.data'
import { SKILL_CATEGORIES } from '../skills/skills.data'
import { ACHIEVEMENTS } from '../achievements/achievements.data'
import { HERO_CAPABILITIES } from '../hero/hero.data'
import ProjectFigure from '../projects/ProjectFigure'

function Notes({ items }) {
  return <ul>{items.map(text => <li key={text}>{text}</li>)}</ul>
}

function Contact() {
  return <div className="reader-links">
    {SOCIAL_LINKS.map(link => <a key={link.id} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
    <a href="?resume" target="_blank" rel="noreferrer">Résumé ↗</a>
  </div>
}

function Skills({ groups }) {
  return groups.map(group => <div key={group.title}>
    <h3>{group.title}</h3><p>{group.skills.join(' · ')}</p>
  </div>)
}

// Each pair is a spread. Mobile presents the same leaves one at a time.
export const chapters = [
  { name: 'Introduction', light: 'dawn', leaves: [
    { title: SITE.name, body: <>
      <img className="reader-portrait" src={assetUrl(SITE.portrait)} alt="" />
      <h3>{SITE.role} · {SITE.location}</h3>
      <p>I build AI systems that survive the real world.</p>
      <Contact />
    </> },
    { title: 'Contents', contents: true },
    { title: 'At Knowlix', body: <><p>I’m a founding AI engineer in Munich. At Knowlix, I wrote about 90% of the initial codebase for our generative AI platform, from retrieval pipelines to the user interface.</p>
      <p>Founding engineer at a VC-backed AI startup, working directly with executive leadership and cross-cultural teams.</p></> },
    { title: 'Areas of focus', body: HERO_CAPABILITIES.map(item => <div key={item.label}><h3>{item.label}</h3><p>{item.value}</p></div>) },
  ] },
  { name: 'Projects', light: 'morning', leaves: PROJECTS.flatMap(project => [
    { project: project.slug, title: project.title, body: <><h3>{project.category}</h3><p>{project.summary}</p>
      <ProjectFigure slug={project.slug} /></> },
    { project: project.slug, title: 'Field notes', body: <><Notes items={project.log} /><h3>Tools & methods</h3><p>{project.stack.join(' · ')}</p></> },
  ]) },
  { name: 'Experience', light: 'noon', leaves: EXPERIENCE.flatMap(job =>
    Array.from({ length: Math.ceil(job.highlights.length / 3) }, (_, i) => ({
      title: job.company, body: <>
        <h3>{job.role}</h3>
        <p>{formatPeriod(job.startDate, job.endDate)} · {job.location}</p>
        <Notes items={job.highlights.slice(i * 3, i * 3 + 3)} />
      </>,
    }))) },
  { name: 'Education', light: 'gold', leaves: EDUCATION.map(item => ({
    title: item.institution, body: <><h3>{item.degree}</h3><p>{item.period}</p><h3>Key courses</h3><p>{item.courses}</p></>,
  })) },
  { name: 'Skills', light: 'dusk', leaves: [
    { title: 'Engineering', body: <Skills groups={SKILL_CATEGORIES.slice(0, 4)} /> },
    { title: 'Delivery & languages', body: <Skills groups={SKILL_CATEGORIES.slice(4)} /> },
  ] },
  { name: 'Awards', light: 'night', leaves: ACHIEVEMENTS.map(item => ({
    title: item.title, body: <>
      <h3>{item.year}</h3>
      {item.image && <img className="reader-award" src={assetUrl(item.image)} alt="" />}
      <p>{item.description}</p>
      {item.url && <a href={item.url} target="_blank" rel="noreferrer">View details ↗</a>}
    </>,
  })) },
  { name: 'Contact', light: 'night', leaves: [
    { title: 'Get in touch', body: <><p>{SITE.name}<br />{SITE.location}</p><Contact /></> },
  ] },
]

export const pages = chapters.flatMap(({ name, light, leaves }) =>
  leaves.map(leaf => ({ ...leaf, name, light })))
export const contents = chapters.map(({ name }) => ({
  name, page: pages.findIndex(leaf => leaf.name === name),
}))
