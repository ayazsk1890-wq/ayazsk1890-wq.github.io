import { site } from '../data/site'
import './Marquee.css'

const ITEMS = [
  ...site.labels,
  'React',
  'CSS Animation',
  'Responsive Design',
  'Accessibility',
  'Performance',
]

function Group() {
  return (
    <div className="marquee__group">
      {ITEMS.map((item) => (
        <span className="marquee__item" key={`${item}-group`}>
          {item}
          <span className="marquee__star" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="marquee__track">
          <Group />
          <Group />
        </div>
      </div>
    </div>
  )
}
