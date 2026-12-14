import Reveal from './Reveal'
import './SectionHeading.css'

export default function SectionHeading({ index, label, title, description }) {
  return (
    <header className="section-heading">
      <Reveal className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        <span className="section-heading__label">{label}</span>
      </Reveal>

      <div className="section-heading__row">
        <Reveal as="h2" className="section-heading__title" delay={70}>
          {title}
        </Reveal>
        {description ? (
          <Reveal as="p" className="section-heading__desc" delay={150}>
            {description}
          </Reveal>
        ) : null}
      </div>
    </header>
  )
}
