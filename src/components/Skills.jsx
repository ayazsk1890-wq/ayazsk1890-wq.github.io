import { ArrowUpRight, Code2, Layers, Sparkles } from 'lucide-react'
import { headings, skills } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import './Skills.css'

const ICONS = [Code2, Layers, Sparkles]

export default function Skills() {
  const heading = headings.skills

  return (
    <section id="skills" className="sheet sheet--yellow skills">
      <span className="skills__glow" aria-hidden="true" />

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

        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = ICONS[index % ICONS.length]
            const dark = index === 1

            return (
              <Reveal
                as="article"
                key={group.title}
                className={`skill-card${dark ? ' skill-card--dark' : ''}`}
                delay={index * 90}
              >
                <div className="skill-card__top">
                  <span className="skill-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="skill-card__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__desc">{group.description}</p>

                <ul className="chips skill-card__chips">
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="skills-foot" delay={150}>
          <p>
            <span className="status-dot" aria-hidden="true" />
            Open to freelance projects and collaborations.
          </p>
          <a className="text-link" href="#contact">
            Start a conversation
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
