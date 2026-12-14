import { ArrowUpRight, Github } from 'lucide-react'
import { headings, projects } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import './Projects.css'

function ProjectArt({ variant = 0 }) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="1200" height="900" fill="#111111" />
        <circle cx="1010" cy="140" r="330" fill="#FEC72D" />
        <circle cx="1010" cy="140" r="232" fill="#111111" />
        <circle cx="1010" cy="140" r="232" fill="none" stroke="#FEC72D" strokeWidth="2" />
        <circle
          cx="1010"
          cy="140"
          r="128"
          fill="none"
          stroke="#FFE17A"
          strokeOpacity="0.55"
          strokeDasharray="6 12"
          strokeWidth="2"
        />
        <path
          d="M0 840 C250 650 500 680 730 800"
          fill="none"
          stroke="#FEC72D"
          strokeOpacity="0.55"
          strokeWidth="2"
        />

        <g transform="rotate(5 420 470)">
          <rect
            x="196"
            y="196"
            width="440"
            height="530"
            rx="30"
            fill="#FEC72D"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="140"
            y="140"
            width="440"
            height="530"
            rx="30"
            fill="#F7F7F5"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect
            x="168"
            y="168"
            width="384"
            height="34"
            rx="17"
            fill="#EFEFE9"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="188" cy="185" r="5" fill="#111111" />
          <circle cx="204" cy="185" r="5" fill="#111111" fillOpacity="0.35" />
          <circle cx="220" cy="185" r="5" fill="#111111" fillOpacity="0.35" />

          <rect x="168" y="238" width="82" height="8" rx="4" fill="#111111" fillOpacity="0.35" />
          <text
            x="165"
            y="322"
            fontFamily="Archivo, Helvetica, sans-serif"
            fontSize="72"
            fontWeight="900"
            letterSpacing="-4"
            fill="#111111"
          >
            Ayaz
          </text>
          <rect x="168" y="346" width="300" height="9" rx="4.5" fill="#111111" fillOpacity="0.22" />
          <rect x="168" y="366" width="230" height="9" rx="4.5" fill="#111111" fillOpacity="0.22" />

          <rect
            x="168"
            y="402"
            width="384"
            height="164"
            rx="18"
            fill="#FEC72D"
            stroke="#111111"
            strokeWidth="2"
          />
          <path
            d="M196 520 C238 480 270 512 306 470 C342 428 382 462 424 430 C462 402 496 430 524 408"
            fill="none"
            stroke="#111111"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="524" cy="408" r="7" fill="#111111" />

          <rect x="168" y="592" width="168" height="48" rx="24" fill="#111111" />
          <path
            d="M206 616 h26 m0 0 -8 -8 m8 8 -8 8"
            fill="none"
            stroke="#FEC72D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="352"
            y="592"
            width="120"
            height="48"
            rx="24"
            fill="none"
            stroke="#111111"
            strokeWidth="2"
          />
        </g>

        <g transform="rotate(-6 880 640)">
          <rect
            x="744"
            y="490"
            width="280"
            height="290"
            rx="28"
            fill="#FFE17A"
            stroke="#111111"
            strokeWidth="3"
          />
          <text
            x="884"
            y="660"
            textAnchor="middle"
            fontFamily="Archivo, Helvetica, sans-serif"
            fontSize="124"
            fontWeight="900"
            fill="#111111"
          >
            ✳
          </text>
          <rect x="780" y="706" width="208" height="10" rx="5" fill="#111111" fillOpacity="0.3" />
          <rect x="780" y="730" width="140" height="10" rx="5" fill="#111111" fillOpacity="0.18" />
        </g>
      </svg>
    )
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="1200" height="900" fill="#FFE17A" />
        <circle cx="170" cy="780" r="430" fill="#FEC72D" />
        <circle
          cx="170"
          cy="780"
          r="312"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <circle cx="1000" cy="130" r="250" fill="#111111" />
        <circle cx="1000" cy="130" r="168" fill="#FFE17A" />
        <circle cx="1000" cy="130" r="168" fill="none" stroke="#FEC72D" strokeWidth="2" />
        <path
          d="M0 160 C240 280 480 250 700 120"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.16"
          strokeWidth="2"
        />

        <g transform="rotate(-4 560 420)">
          <rect x="240" y="180" width="640" height="480" rx="32" fill="#111111" />
          <text
            x="286"
            y="336"
            fontFamily="'Instrument Serif', Georgia, serif"
            fontStyle="italic"
            fontSize="158"
            letterSpacing="-4"
            fill="#FEC72D"
          >
            craft
          </text>
          <text
            x="294"
            y="400"
            fontFamily="Archivo, Helvetica, sans-serif"
            fontSize="36"
            fontWeight="800"
            letterSpacing="5"
            fill="#F7F7F5"
          >
            PORTFOLIO
          </text>
          <rect x="294" y="446" width="296" height="10" rx="5" fill="#F7F7F5" fillOpacity="0.25" />
          <rect x="294" y="472" width="376" height="10" rx="5" fill="#F7F7F5" fillOpacity="0.14" />

          <circle cx="744" cy="500" r="72" fill="#FEC72D" />
          <path
            d="M722 522 L766 478 M730 478 h36 v36"
            fill="none"
            stroke="#111111"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect x="294" y="536" width="156" height="48" rx="24" fill="#F7F7F5" />
          <rect
            x="468"
            y="536"
            width="120"
            height="48"
            rx="24"
            fill="none"
            stroke="#FEC72D"
            strokeWidth="2"
          />
        </g>

        <g transform="rotate(6 900 700)">
          <rect
            x="748"
            y="592"
            width="286"
            height="224"
            rx="26"
            fill="#F7F7F5"
            stroke="#111111"
            strokeWidth="3"
          />
          <circle cx="794" cy="642" r="17" fill="#FEC72D" stroke="#111111" strokeWidth="1.5" />
          <circle cx="844" cy="642" r="17" fill="#FCB913" stroke="#111111" strokeWidth="1.5" />
          <circle cx="894" cy="642" r="17" fill="#111111" />
          <rect x="778" y="692" width="210" height="10" rx="5" fill="#111111" fillOpacity="0.28" />
          <rect x="778" y="716" width="150" height="10" rx="5" fill="#111111" fillOpacity="0.16" />
          <rect x="778" y="748" width="86" height="30" rx="15" fill="#111111" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1200" height="620" fill="#FCB913" />
      <circle cx="1060" cy="60" r="340" fill="#FFE17A" />
      <path d="M0 620 C260 470 520 450 790 520 C1020 580 1120 580 1200 520 L1200 620 Z" fill="#FEC72D" />
      <circle cx="1010" cy="420" r="208" fill="#111111" />
      <circle cx="1010" cy="420" r="146" fill="none" stroke="#FEC72D" strokeWidth="2" />
      <circle
        cx="1010"
        cy="420"
        r="74"
        fill="none"
        stroke="#F7F7F5"
        strokeOpacity="0.7"
        strokeDasharray="4 10"
        strokeWidth="1.5"
      />
      <path d="M672 620 L940 300" stroke="#111111" strokeOpacity="0.2" strokeWidth="2" />

      <g transform="rotate(-3.5 430 310)">
        <rect
          x="120"
          y="86"
          width="620"
          height="448"
          rx="26"
          fill="#F7F7F5"
          stroke="#111111"
          strokeWidth="3"
        />
        <rect
          x="148"
          y="112"
          width="564"
          height="34"
          rx="17"
          fill="#EFEFE9"
          stroke="#111111"
          strokeWidth="1.5"
        />
        <circle cx="170" cy="129" r="5" fill="#111111" />
        <circle cx="186" cy="129" r="5" fill="#111111" fillOpacity="0.35" />
        <circle cx="202" cy="129" r="5" fill="#111111" fillOpacity="0.35" />

        <rect x="148" y="174" width="96" height="8" rx="4" fill="#111111" fillOpacity="0.35" />
        <text
          x="144"
          y="306"
          fontFamily="Archivo, Helvetica, sans-serif"
          fontSize="136"
          fontWeight="900"
          letterSpacing="-9"
          fill="#111111"
        >
          Aa
        </text>
        <rect x="148" y="344" width="404" height="9" rx="4.5" fill="#111111" fillOpacity="0.22" />
        <rect x="148" y="364" width="330" height="9" rx="4.5" fill="#111111" fillOpacity="0.22" />
        <rect x="148" y="402" width="148" height="44" rx="22" fill="#111111" />
        <path
          d="M184 424 h24 m0 0 -7 -7 m7 7 -7 7"
          fill="none"
          stroke="#FEC72D"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="310"
          y="402"
          width="112"
          height="44"
          rx="22"
          fill="none"
          stroke="#111111"
          strokeWidth="2"
        />

        <rect
          x="462"
          y="190"
          width="226"
          height="136"
          rx="18"
          fill="#FEC72D"
          stroke="#111111"
          strokeWidth="2"
        />
        <circle cx="575" cy="258" r="38" fill="none" stroke="#111111" strokeWidth="2" />
        <path
          d="M575 232 L583 254 L606 254 L588 268 L595 291 L575 277 L555 291 L562 268 L544 254 L567 254 Z"
          fill="#111111"
        />
      </g>

      <g fill="#111111" fillOpacity="0.4">
        <circle cx="70" cy="540" r="3" />
        <circle cx="90" cy="540" r="3" />
        <circle cx="110" cy="540" r="3" />
        <circle cx="70" cy="560" r="3" />
        <circle cx="90" cy="560" r="3" />
        <circle cx="110" cy="560" r="3" />
      </g>
    </svg>
  )
}

export default function Projects() {
  const heading = headings.work

  return (
    <section id="work" className="sheet sheet--paper projects">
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

        <div className="projects-grid">
          {projects.map((project, index) => {
            const isPlaceholderLink = !project.href || project.href === '#'

            return (
              <Reveal
                as="article"
                key={project.title}
                className={`project${index === 0 ? ' project--featured' : ''}`}
                delay={index * 90}
              >
                <a
                  className="project__link"
                  href={project.href || '#'}
                  onClick={(event) => {
                    if (isPlaceholderLink) event.preventDefault()
                  }}
                  aria-label={`${project.title} — ${project.category}${
                    isPlaceholderLink ? ' (case study coming soon)' : ''
                  }`}
                  {...(project.href && project.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer noopener' }
                    : {})}
                >
                  <div className="project__art">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <ProjectArt variant={project.art} />
                    )}

                    <span className="project__index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="project__category">{project.category}</span>
                    <span className="project__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>

                  <div className="project__body">
                    <div className="project__head">
                      <h3>{project.title}</h3>
                      <span className="project__rule" aria-hidden="true" />
                    </div>
                    <p>{project.description}</p>
                    <ul className="chips project__tags">
                      {project.tags.map((tag) => (
                        <li className="chip" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="projects-foot" delay={140}>
          <p>
            <Github aria-hidden="true" />
            More experiments and code live on GitHub.
          </p>
          <a className="text-link" href="#contact">
            Let&apos;s build the next one
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
