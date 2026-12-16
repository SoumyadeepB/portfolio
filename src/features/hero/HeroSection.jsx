import { SITE, SOCIAL_LINKS } from '@/config/site'
import { assetUrl } from '@/lib/assets'
import { ArrowRightIcon, SOCIAL_ICONS } from '@/shared/ui/icons'
import { HERO_CAPABILITIES } from './hero.data'
import NeuralMonolith from './NeuralMonolith'

function SocialLinks() {
  return (
    <div className="hero-socials" aria-label="Social links">
      {SOCIAL_LINKS.map((link) => {
        const Icon = SOCIAL_ICONS[link.id]
        return (
          <a
            key={link.id}
            href={link.url}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            className="hero-social-link"
          >
            <span><Icon className="h-5 w-5" /></span>
            {link.label}
          </a>
        )
      })}
      <a className="hero-social-link" href="?resume" target="_blank" rel="noopener noreferrer">
        Résumé <ArrowRightIcon className="h-4 w-4 -rotate-45" />
      </a>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section id="hero" className="hero-block">
      <div className="section-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker-row">
              <span className="section-eyebrow">{SITE.role}</span>
              <span className="hero-availability font-mono">
                <i aria-hidden="true" /> {SITE.location}
              </span>
            </div>

            <h1 className="hero-name" aria-label={SITE.name}>
              <span>Soumyadeep</span>
              <span className="hero-name-serif">Bhattacharjee.</span>
            </h1>

            <p className="hero-statement">I build AI systems that survive the real world.</p>
            <p className="hero-summary">
              I’m a founding AI engineer in Munich. At Knowlix, I wrote about
              90% of the initial codebase for our generative AI platform,
              from retrieval pipelines to the user interface.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="monastic-button monastic-button-primary">
                Explore selected work
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a href="#experience" className="monastic-button">Read experience</a>
            </div>
            <SocialLinks />
          </div>

          <aside className="hero-side" aria-label="Interactive profile visual">
            <NeuralMonolith />
            <div className="hero-portrait-chip">
              <img
                src={assetUrl(SITE.portrait)}
                alt={SITE.name}
                className="hero-portrait"
                width="480"
                height="520"
              />
              <div>
                <span className="font-mono">HUMAN / 01</span>
                <p>Engineering intelligence<br />with product judgment.</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-details">
          <div className="hero-meta">
            {HERO_CAPABILITIES.map((item) => (
              <div key={item.label}>
                <span className="hero-meta-label">{item.label}</span>
                <p>{item.value}</p>
              </div>
            ))}
          </div>
          <div className="hero-note">
            <p className="hero-note-label">Current signal</p>
            <p className="hero-note-text">
              Founding engineer at a VC-backed AI startup, working directly
              with executive leadership and cross-cultural teams.
            </p>
          </div>
        </div>

        <div className="hero-baseline">
          <div className="baseline-rule" />
          <p className="font-mono">Scroll to enter the system</p>
          <span className="hero-scroll-mark" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
