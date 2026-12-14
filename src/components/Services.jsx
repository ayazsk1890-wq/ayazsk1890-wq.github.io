import { ArrowUpRight, Code2, Gauge, LayoutTemplate, Sparkles } from 'lucide-react'
import { headings, services } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import './Services.css'

const ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  sparkles: Sparkles,
  gauge: Gauge,
}

export default function Services() {
  const heading = headings.services

  return (
    <section id="services" className="sheet sheet--yellow services">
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

        <div className="services-list">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon] || Code2

            return (
              <Reveal
                as="a"
                href="#contact"
                key={service.title}
                className="service-row"
                delay={index * 70}
                aria-label={`${service.title} — get in touch`}
              >
                <span className="service-row__index">0{index + 1}</span>

                <span className="service-row__icon">
                  <Icon aria-hidden="true" />
                </span>

                <div className="service-row__main">
                  <h3 className="service-row__title">{service.title}</h3>
                  <p className="service-row__desc">{service.description}</p>
                </div>

                <span className="service-row__meta">
                  <span className="service-row__tags">{service.tags}</span>
                  <span className="service-row__arrow">
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </span>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="services-cta" delay={140}>
          <div>
            <span className="services-cta__label">Need something else?</span>
            <p>Tell me what you have in mind — I’m happy to talk it through.</p>
          </div>
          <a className="btn btn--dark" href="#contact">
            Start a project
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
