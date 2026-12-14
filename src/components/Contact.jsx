import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Dribbble,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { contact, headings, site } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import './Contact.css'

const SOCIAL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Dribbble: Dribbble,
}

export default function Contact() {
  const heading = headings.contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    },
    [],
  )

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `New project enquiry from ${form.name || 'your website'}`,
    )
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    )

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus('Opening your email app — if nothing happens, copy the address above.')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      const field = document.createElement('textarea')
      field.value = site.email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
    }

    setCopied(true)
    setStatus('Email address copied to your clipboard.')
    if (copyTimer.current) clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="sheet sheet--ink contact on-ink">
      <div className="section container">
        <div className="contact-grid">
          <div className="contact-left">
            <SectionHeading
              index={heading.index}
              label={heading.label}
              title={
                <>
                  {heading.lead}
                  <br />
                  <span className="accent">{heading.accent}</span>
                </>
              }
            />

            <Reveal as="p" className="contact-intro" delay={70}>
              {contact.copy}
            </Reveal>

            <Reveal className="contact-email-block" delay={90}>
              <span className="contact-label">Email me at</span>
              <div className="contact-email-row">
                <a className="contact-email" href={`mailto:${site.email}`}>
                  {site.email}
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="contact-copy"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </Reveal>

            <Reveal className="contact-details" delay={140}>
              <div className="contact-detail">
                <MapPin aria-hidden="true" />
                <span>
                  <small>Based in</small>
                  {site.location}
                </span>
              </div>
              <div className="contact-detail">
                <Clock aria-hidden="true" />
                <span>
                  <small>Response time</small>
                  {contact.responseNote}
                </span>
              </div>
            </Reveal>

            <Reveal className="contact-socials" delay={180}>
              {site.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.label]
                const isPlaceholder = !social.href || social.href === '#'

                return (
                  <a
                    key={social.label}
                    className="contact-social"
                    href={social.href || '#'}
                    onClick={(event) => {
                      if (isPlaceholder) event.preventDefault()
                    }}
                    aria-label={
                      isPlaceholder
                        ? `${social.label} — add your profile link in site.js`
                        : `Visit ${social.label} (opens in a new tab)`
                    }
                    {...(!isPlaceholder
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                  >
                    {Icon ? (
                      <Icon aria-hidden="true" />
                    ) : (
                      <ArrowUpRight aria-hidden="true" />
                    )}
                    <span>{social.label}</span>
                  </a>
                )
              })}
            </Reveal>
          </div>

          <Reveal className="contact-form-card" delay={120}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__head">
                <span className="status-dot" aria-hidden="true" />
                Start a conversation
              </div>

              <div className="contact-fields">
                <label className="contact-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={updateField}
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="jane@studio.com"
                    value={form.email}
                    onChange={updateField}
                    required
                  />
                </label>
              </div>

              <label className="contact-field">
                <span>Tell me about the project</span>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="A few words about what you’re building, your timeline and what you need help with…"
                  value={form.message}
                  onChange={updateField}
                  required
                />
              </label>

              <button className="btn btn--dark contact-submit" type="submit">
                Send message
                <Send aria-hidden="true" />
              </button>

              <p className="contact-form__note">{contact.formNote}</p>
              <p className="contact-form__status" role="status" aria-live="polite">
                {status}
              </p>
            </form>
          </Reveal>
        </div>

        <Reveal className="contact-foot" delay={160}>
          <span>
            <Mail aria-hidden="true" />
            {site.email}
          </span>
          <span>Available for freelance — worldwide</span>
          <span>© {site.year} Ayaz</span>
        </Reveal>
      </div>
    </section>
  )
}
