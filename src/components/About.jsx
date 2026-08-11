import './About.css'
import about from '../asset/nurse1.jpg';

/* ==========================================================================
   CONFIG: drop the nurse photo in src/assets and paste the path below.
   Leave it as '' to keep the clean "add image" placeholder.
   ========================================================================== */

/** Square nurse photo shown in the big card on the right. */
const ABOUT_PHOTO = about

/** Four quick stats under the story text. */
const STATS = [
  { value: '5', label: 'Years of Training' },
  { value: '3', label: 'Leadership Roles' },
  { value: '3', label: 'Certifications' },
  { value: '100%', label: 'Commitment' },
]

/** Small points that go between the paragraphs and the signature. */
const HIGHLIGHTS = [
  'Evidence-based, patient-centred care',
  'BLS-trained and calm in every emergency',
  'Community health education & outreach',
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
 * About — the story section.
 *
 *   LEFT   label + heading + paragraphs + highlights + signature + CTA
 *   RIGHT  big square photo card with a rotating dashed frame, floating
 *          badge, and decorative heartbeat accent.
 */
function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner container">
        {/* ========================== LEFT ========================== */}
        <div className="about__content">
          <span className="about__label">About Me</span>
          <h2 className="about__title">
            A nurse who sees <span className="about__title-accent">the person</span>,
            not just the patient.
          </h2>

          <p className="about__lead">
            My name is <strong>John Anuoluwapo Morakinyo</strong>, a graduate
            nurse from LAUTECH&apos;s Department of Nursing Science. I blend
            skilled, evidence-based care with genuine warmth. From the first
            hello to the final checkup, I treat every patient like family.
          </p>

          <p className="about__text">
            My experience spans clinical practice, community health outreach,
            health education and research. I have stood beside people in their
            most vulnerable moments, calm in emergencies, patient in recovery,
            and always present. For me, nursing is more than a job; it is a
            calling to help people live with purpose and dignity.
          </p>

          <ul className="about__highlights">
            {HIGHLIGHTS.map((point) => (
              <li key={point}>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {point}
              </li>
            ))}
          </ul>

          <div className="about__sign-row">
            <div className="about__sign">
              <span className="about__sign-script">Morakinyo</span>
              <span className="about__sign-role">Graduate Nurse · LAUTECH</span>
            </div>
            <a href="#contact" className="btn btn--wine">
              Let&apos;s Work Together
            </a>
          </div>

          {/* Quick stats strip */}
          <div className="about__stats">
            {STATS.map((stat) => (
              <div className="about__stat" key={stat.label}>
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ========================== RIGHT ========================== */}
        <div className="about__visual">
          {/* Rotating dashed frame around the card */}
          <span className="about__frame" aria-hidden="true"></span>

          {/* Big square card holding the nurse photo */}
          <div className="about__card">
            {ABOUT_PHOTO ? (
              <img src={ABOUT_PHOTO} alt="Nurse Morakinyo" />
            ) : (
              <div className="about__card-placeholder">
                <AddImageIcon />
                <span>Add nurse photo</span>
              </div>
            )}

            {/* Animated heartbeat line along the bottom edge */}
            <span className="about__heartbeat" aria-hidden="true">
              <svg viewBox="0 0 120 24" preserveAspectRatio="none">
                <path d="M0 12 h30 l6 -8 l8 16 l8 -16 l8 16 l6 -8 h54" />
              </svg>
            </span>
          </div>

          {/* Floating badge on the card corner */}
          <span className="about__badge" aria-hidden="true">
            <span className="about__badge-cross">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
              </svg>
            </span>
            Trusted Care
          </span>

          {/* Floating year chip */}
          <span className="about__chip">B.N.Sc. Nursing · LAUTECH</span>
        </div>
      </div>
    </section>
  )
}

export default About