import { ArrowDown, ArrowUpRight, Mail, Sparkles } from 'lucide-react'
import { site } from '../data/site'
import './BrowserFrame.css'

export default function BrowserFrame() {
  return (
    <div className="browser-wrap">
      <div className="browser">
        <div className="browser-bar">
          <a className="browser-brand" href="#home" aria-label="Ayaz — home">
            ayaz<span>.</span>
          </a>

          <nav className="browser-nav" aria-label="Preview navigation">
            {site.nav.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <span className="browser-status">
            <span className="status-dot" aria-hidden="true" />
            Available
          </span>
        </div>

        <div className="browser-body">
          <div className="browser-copy">
            <span className="browser-kicker">
              <span aria-hidden="true" />
              Hello, I&apos;m
            </span>

            <h2 className="browser-name">
              Ayaz<span className="browser-name__dot">.</span>
            </h2>

            <p className="browser-role">{site.role}</p>
            <p className="browser-tagline">{site.tagline}</p>

            <div className="browser-ctas">
              <a className="btn btn--dark btn--sm" href="#work">
                View my work
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="browser-mail" href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                {site.email}
              </a>
            </div>
          </div>

          <div className="browser-visual">
            <img
              className="browser-photo"
              src={site.photo}
              alt="Portrait of Ayaz"
            />
            <span className="browser-visual__shade" aria-hidden="true" />
            <span className="browser-visual__stamp" aria-hidden="true">
              Portfolio — {site.year}
            </span>

            {site.photoIsPlaceholder ? (
              <span className="browser-visual__note">Your portrait here</span>
            ) : null}

            <span className="browser-badge browser-badge--top">
              <Sparkles aria-hidden="true" />
              Open to work
            </span>

            <span className="browser-badge browser-badge--bottom">
              <span>
                <small>Design + Code</small>
                Crafting digital experiences
              </span>
              <span className="browser-badge__dot" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="browser-labels">
          {site.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
          <a className="browser-scroll" href="#about">
            Scroll
            <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>

      <a
        className="hero-sticker"
        href="#contact"
        aria-label="Available for work — get in touch"
      >
        <svg className="hero-sticker__ring" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path
              id="sticker-circle"
              d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
            />
          </defs>
          <text>
            <textPath href="#sticker-circle">
              AVAILABLE FOR WORK • LET’S BUILD SOMETHING •
            </textPath>
          </text>
        </svg>
        <ArrowUpRight className="hero-sticker__icon" aria-hidden="true" />
      </a>
    </div>
  )
}
