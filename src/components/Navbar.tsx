import React, { useState, useEffect } from 'react'
import { Icon } from './Icons'
import { VisitorCounter } from './VisitorCounter'

interface NavbarProps {
  name: string
  initials: string
  location: string
  email: string
  isDark: boolean
  onToggleTheme: () => void
  onOpenAi: () => void
  stats?: {
    counterKey?: string
    label?: string
  }
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const Navbar: React.FC<NavbarProps> = ({
  name,
  initials,
  location,
  email,
  isDark,
  onToggleTheme,
  onOpenAi,
  stats,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={closeMenu}>
          <span className="nav-monogram" aria-hidden="true">
            {initials}
          </span>
          <span className="nav-brand-name">{name}</span>
          <Icon name="verified" size={14} className="nav-verified" />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="nav-counter-wrap">
            <VisitorCounter counterKey={stats?.counterKey} label={stats?.label} />
          </div>

          <button
            type="button"
            className="nav-ai-btn"
            onClick={onOpenAi}
            aria-label="Open AI assistant"
          >
            <Icon name="spark" size={13} />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size={15} />
          </button>

          <button
            type="button"
            className={`nav-mobile-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'close' : 'plus'} size={16} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <div className="mobile-drawer-links">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-drawer-link"
                  onClick={closeMenu}
                >
                  <span className="mono-dim">0{idx + 1}</span>
                  <span>{link.label}</span>
                  <Icon name="arrow" size={14} />
                </a>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <div className="status-inline">
                <span className="status-dot" />
                <span>{location}</span>
              </div>
              <a href={`mailto:${email}`} className="mono-link">
                {email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
