import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import BrowserFrame from './BrowserFrame'
import './Hero.css'

function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hb-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFECA4" />
            <stop offset="1" stopColor="#FFDD5F" />
          </linearGradient>
          <linearGradient id="hb-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FCB913" />
            <stop offset="1" stopColor="#F5AE09" />
          </linearGradient>
        </defs>

        <path
          className="hero-bg__shape hero-bg__shape--a"
          d="M1600 -140 C1180 90 1000 380 1100 720 C1180 1000 1400 1110 1700 1120 L1700 -140 Z"
          fill="url(#hb-light)"
          opacity="0.72"
        />
        <circle
          className="hero-bg__shape hero-bg__shape--b"
          cx="1490"
          cy="120"
          r="470"
          fill="#FFE17A"
          opacity="0.5"
        />
        <circle cx="60" cy="1110" r="540" fill="url(#hb-gold)" opacity="0.55" />
        <path
          d="M-120 1300 C230 1000 600 860 1080 930"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.07"
          strokeWidth="2"
        />
        <path
          d="M1200 0 C1080 230 820 330 480 300"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.06"
          strokeWidth="2"
        />
        <circle
          cx="1420"
          cy="820"
          r="300"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.07"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    let frame = 0

    const onPointerMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        section.style.setProperty('--mx', `${event.clientX - rect.left}px`)
        section.style.setProperty('--my', `${event.clientY - rect.top}px`)
        frame = 0
      })
    }

    section.addEventListener('pointermove', onPointerMove)
    return () => {
      section.removeEventListener('pointermove', onPointerMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="hero" id="home" ref={sectionRef}>
      <HeroBackground />
      <span className="hero-spotlight" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-topline">
          <span className="hero-topline__item">
            <span className="hero-topline__mark" aria-hidden="true" />
            Portfolio — {site.year}
          </span>
          <span className="hero-topline__item">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </span>
        </div>

        <h1 className="hero-title" aria-label={site.displayName}>
          {site.displayName.split('').map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              style={{ '--i': index }}
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
        </h1>

        <BrowserFrame />

        <div className="hero-actions">
          <a className="btn btn--dark" href="#contact">
            Let&apos;s work together
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="btn btn--ghost" href="#work">
            Explore my work
            <ArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="hero-foot">
          <span>Web Developer</span>
          <span className="hero-foot__center">Based in {site.location}</span>
          <a className="hero-foot__scroll" href="#about">
            Scroll to explore
            <span className="hero-foot__line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
