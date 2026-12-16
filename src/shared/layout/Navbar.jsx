import { useEffect, useState } from 'react'
import { NAV_ITEMS, SITE } from '@/config/site'
import { cx } from '@/lib/classNames'
import { ThemeToggle } from '@/features/theme/ThemeToggle'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { MenuIcon } from '../ui/icons'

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
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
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
    </nav>
  )
}
