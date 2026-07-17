import { SITE, SOCIAL_LINKS } from '@/config/site'
import { ChevronUpIcon } from '../ui/icons'

export default function Footer() {
  const footerLinks = SOCIAL_LINKS.filter(({ id }) => id !== 'email')

  return (
    <footer className="footer-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <p>&copy; {new Date().getFullYear()} {SITE.name}.</p>
        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
          <a href="#hero" className="footer-top-link" aria-label="Back to top">
            <ChevronUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
