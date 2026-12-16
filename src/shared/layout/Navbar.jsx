import { lazy, Suspense, useEffect, useState } from 'react'
import { NAV_ITEMS, SITE } from '@/config/site'
import { cx } from '@/lib/classNames'
import { ThemeToggle } from '@/features/theme/ThemeToggle'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { MenuIcon } from '../ui/icons'

const BookReader = lazy(() => import('@/features/book/BookReader'))

function NavigationLinks({ activeId, mobile = false, onNavigate }) {
  return NAV_ITEMS.map((item) => {
    const isActive = activeId === item.href.slice(1)
    return (
      <a
        key={item.href}
        href={item.href}
        aria-current={isActive ? 'location' : undefined}
        className={mobile
          ? cx('navbar-mobile-link', isActive && 'navbar-mobile-link-active')
          : cx('navbar-link', isActive && 'navbar-link-active')}
        onClick={onNavigate}
      >
        {item.label}
      </a>
    )
  })
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [reading, setReading] = useState(() => new URLSearchParams(location.search).has('book'))
  const bookButton = (
    <button type="button" className="book-launch" aria-label="View as book" onClick={() => {
      setMenuOpen(false)
      setReading(true)
    }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20" />
      </svg>
      <span>View as book</span>
    </button>
  )
  const scrolled = useScrolled()
  const activeId = useActiveSection(NAV_ITEMS)

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <nav className={cx('navbar', scrolled && 'navbar-scrolled')} aria-label="Primary navigation">
      <div className="mx-auto flex max-w-[75rem] items-center justify-between px-4 py-3 sm:px-6">
        <a href="#hero" className="navbar-brand">{SITE.name}</a>

        <div className="hidden items-center gap-6 lg:flex">
          <NavigationLinks activeId={activeId} />
          {bookButton}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {bookButton}
          <ThemeToggle />
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <MenuIcon open={menuOpen} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="navbar-mobile-menu">
          <NavigationLinks
            activeId={activeId}
            mobile
            onNavigate={() => setMenuOpen(false)}
          />
        </div>
      )}
      {reading && <Suspense fallback={null}><BookReader onClose={() => setReading(false)} /></Suspense>}
    </nav>
  )
}
