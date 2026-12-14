import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import './Footer.css'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <a className="footer-logo" href="#home" aria-label="Ayaz — back to home">
            ayaz<span>.</span>
          </a>
          <p>{site.tagline}</p>
          <span className="footer-status">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <span className="footer-label">Menu</span>
          {site.nav.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <span className="footer-label">Elsewhere</span>
          {site.socials.map((social) => {
            const isPlaceholder = !social.href || social.href === '#'

            return (
              <a
                key={social.label}
                href={social.href || '#'}
                onClick={(event) => {
                  if (isPlaceholder) event.preventDefault()
                }}
                {...(!isPlaceholder
                  ? { target: '_blank', rel: 'noreferrer noopener' }
                  : {})}
              >
                {social.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            )
          })}
        </div>

        <button
          type="button"
          className="footer-top-button"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp aria-hidden="true" />
        </button>
      </div>

      <div className="footer-meta container">
        <span>© {site.year} Ayaz. All rights reserved.</span>
        <span>Designed &amp; built with React + Vite</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        AYAZ
      </div>
    </footer>
  )
}
