import './Hero.css'

/* ==========================================================================
   CONFIG — drop your image files in src/assets and paste the paths below.
   Leave a field as '' to keep its clean "add image" placeholder.
   ========================================================================== */

/** Photo of the nurse (wine scrub) that fills the pentagon. */
const NURSE_PHOTO = ''

/** Six small circles under the text — school logos + awards you'll add. */
const CREDENTIALS = [
  { label: 'School', image: '' },
  { label: 'School', image: '' },
  { label: 'Award', image: '' },
  { label: 'Award', image: '' },
  { label: 'Award', image: '' },
  { label: 'Award', image: '' },
]

/** Four feature cards at the bottom of the hero. */
const FEATURES = [
  {
    title: 'Expert Nurse',
    text: 'Skilled, precise and confident in every procedure, every shift.',
    image: '',
  },
  {
    title: 'Compassionate Care',
    text: 'Gentle attention that treats every patient like family.',
    image: '',
  },
  {
    title: 'Certified & Licensed',
    text: 'Fully qualified with verified credentials and current training.',
    image: '',
  },
  {
    title: 'Trusted by Patients',
    text: 'Praised for calm, reliable care people recommend to loved ones.',
    image: '',
  },
]

/* ==========================================================================
   ORBIT "SOLAR SYSTEM"
   --------------------------------------------------------------------------
   Two counter-rotating rings around the emblem, each carrying two small
   medical icons (heart, cross, droplet, shield) like planets.
   ========================================================================== */
const ORBIT_RINGS = [
  {
    ring: 'outer',
    duration: 20,
    icons: [
      {
        label: 'heart',
        d: 'M12 21s-8-5.4-10.5-11C-.4 5.9 4-1 8.5 1.7c1.9 1.1 3.1 2.8 3.5 4 .4-1.2 1.6-2.9 3.5-4C20-1 24.4 5.9 22.5 10 20 15.6 12 21 12 21z',
      },
      {
        label: 'cross',
        d: 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z',
      },
    ],
  },
  {
    ring: 'inner',
    duration: 13,
    icons: [
      {
        label: 'droplet',
        d: 'M12 2s6 6.3 6 10.5a6 6 0 1 1-12 0C6 8.3 12 2 12 2z',
      },
      {
        label: 'shield',
        d: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z',
      },
    ],
  },
]

/* Small "+" placeholder shown until a real image is supplied */
function AddImageIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

/**
 * Hero — the landing section.
 *
 * Built to the design brief:
 *   LEFT   big bold text + two quote lines + creative line,
 *          View Portfolio / Contact Me buttons, and 6 overlapping
 *          credential circles (review-avatar stack).
 *   RIGHT  wine emblem with the nurse photo, a solar-system orbit of
 *          medical icons and an animated stethoscope.
 *   BOTTOM 4 feature cards (image + bold text).
 */
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__inner container">
        {/* =========================== LEFT =========================== */}
        <div className="hero__content">
          {/* Availability badge */}
          <span className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true"></span>
            Available for new patients
          </span>

          {/* Big bold headline — wine accent on the second part */}
          <h1 className="hero__title">
            People Health,
            <br />
            <span className="hero__title-accent">My Priority</span>
          </h1>

          {/* Quote lines */}
          <p className="hero__quote">
            I love seeing people live with purpose.
            <br />
            A life is more than code to me.
          </p>

          {/* Creative flourish line */}
          <p className="hero__script">Care that comforts. Hands that heal.</p>

          {/* Buttons — side by side */}
          <div className="hero__actions">
            <a href="#credentials" className="btn btn--wine">
              View Credentials
            </a>
            <a href="#contact" className="btn btn--outline">
              Contact Me
            </a>
          </div>

          {/* 6 circle slots for school logos + awards */}
          <div className="hero__credentials">
            <p className="hero__credentials-title">Education &amp; Recognition</p>
            <div className="hero__credentials-row">
              {CREDENTIALS.map((item) => (
                <span
                  className="hero__credential"
                  key={item.label + item.image}
                  title={item.label}
                >
                  <span className="hero__credential-circle">
                    {item.image ? (
                      <img src={item.image} alt={item.label} />
                    ) : (
                      <span className="hero__credential-add">
                        <AddImageIcon />
                      </span>
                    )}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ========================== RIGHT ========================== */}
        <div className="hero__visual">
          {/* Expanding heartbeat pulse rings */}
          <span className="hero__pulse" aria-hidden="true"></span>
          <span className="hero__pulse" aria-hidden="true"></span>

          {/* Animated SVG stethoscope on the left of the pentagon */}
          <svg
            className="hero__stethoscope"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Earpiece arms */}
            <path d="M28 6 c0 14 0 22 10 28 c6 4 12 4 12 4" />
            <path d="M72 6 c0 14 0 22 -10 28 c-6 4 -12 4 -12 4" />
            {/* Stem */}
            <path d="M50 38 v30" />
            {/* Chestpiece */}
            <circle cx="50" cy="72" r="14" />
            <path d="M38 74 a14 14 0 0 0 4 10" />
          </svg>

          {/* Soft wine glow behind the pentagon */}
          <span className="hero__visual-glow" aria-hidden="true"></span>

          {/* Wine emblem — the nurse photo sits inside a wine circle */}
          <div className="hero__emblem">
            {/* Slowly rotating dashed ring */}
            <span className="hero__emblem-ring" aria-hidden="true"></span>

            {/* Core: wine circle filled by the nurse photo */}
            <div className="hero__emblem-core">
              {NURSE_PHOTO ? (
                <img src={NURSE_PHOTO} alt="Nurse Morakinyo" />
              ) : (
                <div className="hero__emblem-placeholder">
                  <AddImageIcon />
                  <span>Add nurse photo</span>
                </div>
              )}
            </div>

            {/* Floating credential chips around the emblem */}
            <span className="hero__chip" data-index="0" aria-hidden="true">
              Graduate Nurse
            </span>
            <span className="hero__chip" data-index="1" aria-hidden="true">
              BLS Certified
            </span>
          </div>

          {/* Subtle dashed base ring */}
          <span className="hero__orbit-ring" aria-hidden="true"></span>

          {/* Solar-system orbit: medical icons circling the emblem */}
          <div className="hero__orbit-system" aria-hidden="true">
            {ORBIT_RINGS.map(({ ring, duration, icons }) => (
              <div
                key={ring}
                className={`hero__orbit-orbit hero__orbit-orbit--${ring}`}
                style={{ '--orbit-duration': `${duration}s` }}
              >
                {icons.map((icon, index) => (
                  <span
                    key={icon.label}
                    className={`hero__orbit-planet hero__orbit-planet--${
                      index === 0 ? 'a' : 'b'
                    }`}
                  >
                    <i className="hero__orbit-icon">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d={icon.d} />
                      </svg>
                    </i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== BOTTOM: 4 FEATURE CARDS ==================== */}
      <div className="hero__cards container">
        {FEATURES.map((feature) => (
          <article className="hero__card" key={feature.title}>
            <div className="hero__card-media">
              {feature.image ? (
                <img src={feature.image} alt={feature.title} />
              ) : (
                <span className="hero__card-add">
                  <AddImageIcon />
                </span>
              )}
            </div>
            <h3 className="hero__card-title">{feature.title}</h3>
            <p className="hero__card-text">{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Hero
