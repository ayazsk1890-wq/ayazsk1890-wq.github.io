import { ArrowUpRight, MapPin } from 'lucide-react'
import { about, headings, site } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import './About.css'

export default function About() {
  const heading = headings.about

  return (
    <section id="about" className="sheet sheet--paper about">
      <div className="section container">
        <SectionHeading
          index={heading.index}
          label={heading.label}
          title={
            <>
              {heading.lead}{' '}
              <span className="accent">{heading.accent}</span>
            </>
          }
          description={heading.description}
        />

        <div className="about-grid">
          <Reveal className="about-figure" delay={80}>
            <span className="about-figure__backdrop" aria-hidden="true" />

            <figure className="about-card">
              <div className="about-card__image">
                <img
                  src={site.photo}
                  alt="Portrait of Ayaz"
                  loading="lazy"
                  decoding="async"
                />
                <span className="about-card__badge">
                  <span className="status-dot" aria-hidden="true" />
                  {site.availability}
                </span>
              </div>

              <figcaption className="about-card__caption">
                <span>
                  <span className="about-card__name">
                    Ayaz<span>.</span>
                  </span>
                  <span className="about-card__role">{site.role}</span>
                </span>
                <span className="about-card__location">
                  <MapPin aria-hidden="true" />
                  {site.location}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="about-main">
            <Reveal as="p" className="about-lead" delay={120}>
              {about.lead}
            </Reveal>

            <div className="about-copy">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal as="p" key={paragraph.slice(0, 24)} delay={160 + index * 60}>
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal as="dl" className="about-facts" delay={220}>
              {about.facts.map((fact) => (
                <div className="about-fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </Reveal>

            <Reveal className="about-cta" delay={260}>
              <a className="btn btn--dark" href="#contact">
                Let&apos;s work together
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="about-cta__mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
