import { useState } from 'react'
import './Contact.css'

/* ==========================================================================
   CONFIG — messages are delivered straight to this email via FormSubmit
   (formsubmit.co). No account needed. The only one-time step: submit the
   form once, then open the email FormSubmit sends you and click
   "Activate Form". After that every message lands in this inbox.
   ========================================================================== */

const CONTACT_EMAIL = 'johnmorakinyo22@gmail.com'

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

/** Quick-contact rows shown under the intro text. */
const CONTACT_INFO = [
  {
    label: 'Email me',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: 'email',
  },
  {
    label: 'Call / WhatsApp',
    value: '+234 807 846 3532',
    href: 'tel:+2348078463532',
    icon: 'phone',
  },
  {
    label: 'Location',
    value: 'Ogbomoso, Oyo State, Nigeria',
    href: null,
    icon: 'location',
  },
]

const MAX_MESSAGE_LENGTH = 1000

/* ---- Inline SVG icons ---- */
function Icon({ type }) {
  const common = {
    viewBox: '0 0 24 24',
    width: '20',
    height: '20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (type === 'email')
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    )
  if (type === 'phone')
    return (
      <svg {...common}>
        <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    )
  if (type === 'location')
    return (
      <svg {...common}>
        <path d="M12 21s-7-5.4-7-11a7 7 0 0 1 14 0c0 5.6-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    )
  if (type === 'user')
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
      </svg>
    )
  if (type === 'subject')
    return (
      <svg {...common}>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    )
  if (type === 'send')
    return (
      <svg {...common} strokeWidth="2">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
      </svg>
    )
  return null
}

/**
 * Contact — the last section.
 *
 *   LEFT  label + heading + intro + quick-contact rows + availability note
 *   RIGHT form card (name, email, subject, message) that POSTs to FormSubmit
 *         and shows sending / success / error states.
 */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status !== 'idle') return

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          // FormSubmit extras — nicer email + no captcha prompt
          _subject: `New message from ${form.name} — Nurse Morakinyo`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await response.json()
      // FormSubmit returns success as the string "true"; a refusal comes
      // back as HTTP 200 with { success: "false" }, so we must read the body.
      if (data.success !== 'true') throw new Error('FormSubmit refused the submission')

      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__inner container">
        {/* ====================== LEFT: INFO ====================== */}
        <div className="contact__info">
          <span className="contact__label">Contact</span>
          <h2 className="contact__title">
            Let&apos;s get in <span className="contact__title-accent">touch.</span>
          </h2>
          <p className="contact__lead">
            Booking a visit, a check-up, or just have a question about care —
            send a message and I&apos;ll get back to you personally.
          </p>

          <div className="contact__details">
            {CONTACT_INFO.map((item) => (
              <div className="contact__detail" key={item.label}>
                <span className="contact__detail-icon">
                  <Icon type={item.icon} />
                </span>
                <div className="contact__detail-text">
                  <span className="contact__detail-label">{item.label}</span>
                  {item.href ? (
                    <a className="contact__detail-value" href={item.href}>
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact__detail-value">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <span className="contact__note">
            <span className="contact__note-dot" aria-hidden="true"></span>
            I usually reply within 24 hours
          </span>
        </div>

        {/* ====================== RIGHT: FORM ====================== */}
        <div className="contact__panel">
          {status === 'sent' ? (
            /* ---- Success state ---- */
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">
                <Icon type="send" />
              </span>
              <h3 className="contact__success-title">Message sent!</h3>
              <p className="contact__success-text">
                Thank you for reaching out. Your message is on its way to my
                inbox and I&apos;ll reply within 24 hours.
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setStatus('idle')}
              >
                Send another message
              </button>
            </div>
          ) : (
            /* ---- Form ---- */
            <form className="contact__form" onSubmit={handleSubmit}>
              <h3 className="contact__form-title">Send a message</h3>

              {status === 'error' && (
                <p className="contact__error" role="alert">
                  Something went wrong sending your message. Please try again,
                  or email me directly at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </p>
              )}

              <div className="contact__fields">
                <div className="contact__field">
                  <label htmlFor="contact-name">Full name</label>
                  <div className="contact__input">
                    <Icon type="user" />
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email">Email address</label>
                  <div className="contact__input">
                    <Icon type="email" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field contact__field--full">
                  <label htmlFor="contact-subject">Subject</label>
                  <div className="contact__input">
                    <Icon type="subject" />
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Home care visit, medication help, a question…"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field contact__field--full">
                  <div className="contact__field-head">
                    <label htmlFor="contact-message">Message</label>
                    <span className="contact__counter" aria-live="polite">
                      {form.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <div className="contact__input contact__input--area">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      placeholder="Tell me a little about what you need…"
                      maxLength={MAX_MESSAGE_LENGTH}
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn--wine contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="contact__spinner" aria-hidden="true"></span>
                    Sending…
                  </>
                ) : (
                  <>
                    <Icon type="send" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
