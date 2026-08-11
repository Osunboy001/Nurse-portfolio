import './Credentials.css'
import skill from '../asset/skills.jpg';

import myImage1 from '../asset/cer1.jpg';
import myImage2 from '../asset/cer2.jpg';
import myImage3 from '../asset/cer3.jpg';

import myImage4 from '../asset/cer4.jpg';

/* ==========================================================================
   CONFIG: all content comes from the resume. Edit freely.
   ========================================================================== */

/** School history, newest first. Drop your photos in src/assets and paste the paths. */
const EDUCATION = [
  {
    period: '2021 – 2026',
    school: 'LAUTECH, Ogbomoso',
    title: 'Bachelor of Nursing Science (B.N.Sc.)',
    text: 'Graduate of the Department of Nursing Science, trained in clinical practice, community health, research and evidence based, patient-centred care.',
    image: myImage1,
  },
  {
    period: '2015 – 2021',
    school: 'Hope Model College',
    title: 'SSCE Certificate',
    text: '',
    image: myImage4,
  },
  {
    period: '2010 – 2015',
    school: 'Oluwadamilola Primary School',
    title: 'Primary School Leaving Certificate',
    text: '',
    image: myImage3,
  },
]

/** Credentials and certificates, newest first. */
const CERTIFICATIONS = [
  {
    title: 'Basic Life Support (BLS)',
    date: 'August 2026',
    text: 'Trained in life saving interventions: CPR, airway management and emergency response for critically ill patients.',
  },
  {
    title: 'Certificate of Merit: Health Coordinator',
    date: 'July 2026',
    org: 'Nigerian Federation of Catholic Students (NFCS)',
    text: 'Recognized for dedicated service, leadership and contributions to student health and welfare.',
  },
  {
    title: 'Certificate of Volunteering: Medical Team Member',
    date: 'July 2026',
    org: 'Society of Petroleum Engineers (SPE) Industry Week',
    text: 'Volunteered as a medical team member, contributing to the health and safety of participants.',
  },
]

/** Leadership roles and involvement. */
const LEADERSHIP = [
  {
    role: 'Chapter President',
    org: 'FECAMDS, LAUTECH Chapter',
    period: '2025 / 2026',
  },
  {
    role: 'Vice President',
    org: 'FECAMDS, LAUTECH Chapter',
    period: '2024 / 2025',
  },
  {
    role: 'Medical Team Lead',
    org: 'SPE Industry Week',
    period: '2026',
  },
  {
    role: 'Volunteer',
    org: 'NUNSA Community Health Outreach',
    period: '',
  },
]

/** Professional skills. */
const SKILLS = [
  'Strong Empathy & Compassion',
  'Patient Communication',
  'Active Listening',
  'Health Education',
  'Research Writing',
  'Data Analysis',
  'Graphic Design',
  'Leadership',
  'Digital Communication',
]

/** Photo for the Skills block: drop yours in src/assets and paste the path. */
const SKILLS_PHOTO = skill

/* Small person silhouette shown in the empty photo slots */
function PersonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
    </svg>
  )
}

/* ---- Inline SVG icons ---- */
function Icon({ type }) {
  const common = {
    viewBox: '0 0 24 24',
    width: '18',
    height: '18',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (type === 'cap')
    return (
      <svg {...common}>
        <path d="M22 9L12 4 2 9l10 5 10-5z" />
        <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
        <path d="M22 9v5" />
      </svg>
    )
  if (type === 'award')
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="5" />
        <path d="M8.5 12L7 22l5-3 5 3-1.5-10" />
      </svg>
    )
  if (type === 'medal')
    return (
      <svg {...common}>
        <circle cx="12" cy="9" r="5" />
        <path d="M8.8 13L6 22l6-3 6 3-2.8-9" />
      </svg>
    )
  if (type === 'check')
    return (
      <svg {...common} strokeWidth="2.4">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    )
  return null
}

/**
 * Credentials: Education, Certifications, Leadership & Skills.
 * The full "qualifications" block: a timeline for school history,
 * cards for certifications, a grid for leadership roles, and chips
 * for skills.
 */
function Credentials() {
  return (
    <section id="credentials" className="cred">
      <div className="cred__inner container">
        {/* Header */}
        <div className="cred__header">
          <span className="cred__label">Credentials</span>
          <h2 className="cred__title">
            Education, skills &amp; <span className="cred__title-accent">recognition.</span>
          </h2>
        </div>

        {/* ============ EDUCATION + CERTIFICATIONS ============ */}
        <div className="cred__grid">
          {/* ---- Education timeline ---- */}
          <div className="cred__block">
            <h3 className="cred__block-title">
              <Icon type="cap" />
              Education
            </h3>
            <ol className="cred__timeline">
              {EDUCATION.map((item) => (
                <li className="cred__timeline-item" key={item.title}>
                  <span className="cred__timeline-dot" aria-hidden="true"></span>
                  <div className="cred__edu">
                    {/* Photo slot: shows your image or an "add photo" placeholder */}
                    <div className="cred__edu-head">
                      {item.image ? (
                        <img
                          className="cred__edu-img"
                          src={item.image}
                          alt={item.school}
                        />
                      ) : (
                        <span className="cred__edu-img cred__edu-img--add">
                          <PersonIcon />
                          <span>Add photo</span>
                        </span>
                      )}
                      <div className="cred__edu-meta">
                        <span className="cred__period">{item.period}</span>
                        <h4 className="cred__edu-title">{item.title}</h4>
                        <span className="cred__edu-school">{item.school}</span>
                      </div>
                    </div>
                    {item.text && <p className="cred__edu-text">{item.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ---- Certifications ---- */}
          <div className="cred__block">
            <h3 className="cred__block-title">
              <Icon type="award" />
              Certifications
            </h3>
            <div className="cred__certs">
              {CERTIFICATIONS.map((cert) => (
                <article className="cred__cert" key={cert.title}>
                  <span className="cred__cert-icon" aria-hidden="true">
                    <Icon type="medal" />
                  </span>
                  <div className="cred__cert-body">
                    <span className="cred__cert-date">{cert.date}</span>
                    <h4 className="cred__cert-title">{cert.title}</h4>
                    {cert.org && (
                      <span className="cred__cert-org">{cert.org}</span>
                    )}
                    <p className="cred__cert-text">{cert.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* ============ LEADERSHIP + SKILLS ============ */}
        <div className="cred__block">
          <h3 className="cred__block-title">
            <Icon type="medal" />
            Leadership &amp; Involvement
          </h3>
          <div className="cred__lead-grid">
            {LEADERSHIP.map((item) => (
              <article className="cred__lead" key={item.role + item.org}>
                <span className="cred__lead-icon" aria-hidden="true">
                  <Icon type="medal" />
                </span>
                <h4 className="cred__lead-role">{item.role}</h4>
                <span className="cred__lead-org">{item.org}</span>
                {item.period && (
                  <span className="cred__lead-period">{item.period}</span>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="cred__block">
          <h3 className="cred__block-title">Skills</h3>
          <div className="cred__skills-row">
            {/* Photo slot: drop your own image in src/assets and paste the path */}
            <div className="cred__skills-media">
              {SKILLS_PHOTO ? (
                <img src={SKILLS_PHOTO} alt="John Anuoluwapo Morakinyo" />
              ) : (
                <div className="cred__skills-placeholder">
                  <PersonIcon />
                  <span>Add your photo</span>
                </div>
              )}
            </div>
            <ul className="cred__skill-list">
              {SKILLS.map((skill) => (
                <li className="cred__skill" key={skill}>
                  <Icon type="check" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Credentials