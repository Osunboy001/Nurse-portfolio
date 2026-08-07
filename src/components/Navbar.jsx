import { useEffect, useState } from 'react'
import './Navbar.css'

/** Navigation links — each points to a page section id. */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Service', href: '#service' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Navbar — the site header.
 *
 * Contains the brand logo (text only: "Nurse Morakinyo"), the main
 * navigation links, a dark-mode toggle, a wine-colored action button
 * and a hamburger menu for mobile screens.
 */
function Navbar({ theme, toggleTheme }) {
  // Controls the mobile (hamburger) menu open/closed state
  const [menuOpen, setMenuOpen] = useState(false)

  // Which section is currently in view — drives the active nav highlight
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    // Only watch sections that actually exist on the page
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter(Boolean)

    if (!sections.length || !('IntersectionObserver' in window)) return undefined

    // A band across the middle of the screen: the section crossing that
    // band is considered "current".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /** Close the mobile menu after a link is clicked. */
  const handleLinkClick = () => setMenuOpen(false)

  /** True when a nav link matches the section currently in view. */
  const isActive = (href) => activeSection === href.slice(1)

  return (
    <header className="navbar">
      <nav className="navbar__inner container">
        {/* ---- Logo: just the name, clean and elegant ---- */}
        <a href="#home" className="navbar__logo" onClick={handleLinkClick}>
          {/* Small medical-cross mark in wine */}
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
            </svg>
          </span>
          <span className="navbar__logo-text">
            Nurse <em>Morakinyo</em>
          </span>
        </a>

        {/* ---- Desktop + mobile navigation ---- */}
        <ul className={`navbar__links ${menuOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className={isActive(link.href) ? 'is-active' : ''}
                aria-current={isActive(link.href) ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}

          {/* Action button shown inside the mobile dropdown as well */}
          <li className="navbar__cta-mobile">
            <a href="#contact" className="btn btn--wine" onClick={handleLinkClick}>
              Hire Me
            </a>
          </li>
        </ul>

        {/* ---- Right side: dark-mode toggle + desktop CTA ---- */}
        <div className="navbar__actions">
          {/* Dark / light mode toggle */}
          <button
            type="button"
            className="navbar__theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {/* Moon icon shown in light mode; sun icon shown in dark mode */}
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>

          {/* Desktop-only wine-colored action button */}
          <a href="#contact" className="btn btn--wine navbar__cta">
            Hire Me
          </a>

          {/* Hamburger toggle for mobile */}
          <button
            type="button"
            className={`navbar__hamburger ${menuOpen ? 'is-active' : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
