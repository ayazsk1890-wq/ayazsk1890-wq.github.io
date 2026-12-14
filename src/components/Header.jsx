import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import './Header.css'

const SECTION_IDS = ['home', 'about', 'skills', 'work', 'services', 'contact']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${
          open ? ' is-menu-open' : ''
        }`}
      >
        <div className="header-bar">
          <a className="brand" href="#home" aria-label={`${site.name} — home`}>
            <span className="brand__mark" aria-hidden="true">
              A
            </span>
            <span className="brand__name">
              ayaz<span>.</span>
            </span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            {site.nav.map((link) => {
              const isActive = active === link.section
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn--dark btn--sm header-cta"
              href={`mailto:${site.email}`}
            >
              Let&apos;s talk
              <ArrowUpRight aria-hidden="true" />
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {site.nav.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-menu__link"
                onClick={() => setOpen(false)}
              >
                <span className="mobile-menu__index">0{index + 1}</span>
                <span>{link.label}</span>
                <ArrowUpRight className="mobile-menu__arrow" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <div>
              <span className="mobile-menu__label">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div>
              <span className="mobile-menu__label">Social</span>
              <div className="mobile-menu__socials">
                {site.socials.map((social) => (
                  <a key={social.label} href={social.href}>
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <span className="mobile-menu__watermark" aria-hidden="true">
            AYAZ
          </span>
        </div>
      ) : null}
    </>
  )
}
