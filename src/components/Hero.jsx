import './Hero.css';

import myImage1 from '../asset/cer1.jpg';
import myImage2 from '../asset/cer2.jpg';
import myImage3 from '../asset/cer3.jpg';

import myImage4 from '../asset/cer4.jpg';
import myImage5 from '../asset/cer5.jpeg';
import myImage6 from '../asset/hero.jpg';
import lay1 from '../asset/lay1.jpg';
import lay2 from '../asset/lay2.jpg';
import lay3 from '../asset/lay3.jpg';
import lay4 from '../asset/lay4.jpg';



const CREDENTIALS = [
  { label: 'School', image: myImage1 },
  { label: 'School', image: myImage2 },
  { label: 'Award', image: myImage3 },
  { label: 'Award', image: myImage4 },
  { label: 'Award', image: myImage5 },
];

/** Four feature cards at the bottom of the hero. */
const FEATURES = [
  {
    title: 'Expert Nurse',
    text: 'Skilled, precise and confident in every procedure, every shift.',
    image: lay2,
  },
  {
    title: 'Compassionate Care',
    text: 'Gentle attention that treats every patient like family.',
    image: lay3,
  },
  {
    title: 'Certified & Licensed',
    text: 'Fully qualified with verified credentials and current training.',
    image: lay4,
  },
  {
    title: 'Trusted by Patients',
    text: 'Praised for calm, reliable care people recommend to loved ones.',
    image: lay1,
  },
];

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
];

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
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__inner container">

        {/* LEFT */}
        <div className="hero__content">

          <span className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true"></span>
            Available for new patients
          </span>

          <h1 className="hero__title">
            People Health,
            <br />
            <span className="hero__title-accent">My Priority</span>
          </h1>

          <p className="hero__quote">
            I love seeing people live with purpose.
            <br />
            A life is more than gold to me.
          </p>

          <p className="hero__script">
            Care that comforts. Hands that heal.
          </p>

          <div className="hero__actions">
            <a href="#credentials" className="btn btn--wine">
              View Credentials
            </a>

            <a href="#contact" className="btn btn--outline">
              Contact Me
            </a>
          </div>

          <div className="hero__credentials">
            <p className="hero__credentials-title">
              Education &amp; Recognition
            </p>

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

        {/* RIGHT */}
        <div className="hero__visual">

          <span className="hero__pulse" aria-hidden="true"></span>
          <span className="hero__pulse" aria-hidden="true"></span>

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
            <path d="M28 6 c0 14 0 22 10 28 c6 4 12 4 12 4" />
            <path d="M72 6 c0 14 0 22 -10 28 c-6 4 -12 4 -12 4" />
            <path d="M50 38 v30" />
            <circle cx="50" cy="72" r="14" />
            <path d="M38 74 a14 14 0 0 0 4 10" />
          </svg>

          <span
            className="hero__visual-glow"
            aria-hidden="true"
          ></span>

          <div className="hero__emblem">

            <span
              className="hero__emblem-ring"
              aria-hidden="true"
            ></span>

            <div className="hero__emblem-core">
              {myImage6 ? (
                <img
                  src={myImage6}
                  alt="Nurse Morakinyo"
                />
              ) : (
                <div className="hero__emblem-placeholder">
                  <AddImageIcon />
                  <span>Add nurse photo</span>
                </div>
              )}
            </div>

            <span
              className="hero__chip"
              data-index="0"
              aria-hidden="true"
            >
              Graduate Nurse
            </span>

            <span
              className="hero__chip"
              data-index="1"
              aria-hidden="true"
            >
              BLS Certified
            </span>

          </div>

          <span
            className="hero__orbit-ring"
            aria-hidden="true"
          ></span>

          <div
            className="hero__orbit-system"
            aria-hidden="true"
          >
            {ORBIT_RINGS.map(({ ring, duration, icons }) => (
              <div
                key={ring}
                className={`hero__orbit-orbit hero__orbit-orbit--${ring}`}
                style={{
                  '--orbit-duration': `${duration}s`,
                }}
              >
                {icons.map((icon, index) => (
                  <span
                    key={icon.label}
                    className={`hero__orbit-planet hero__orbit-planet--${
                      index === 0 ? 'a' : 'b'
                    }`}
                  >
                    <i className="hero__orbit-icon">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="currentColor"
                      >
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

      {/* BOTTOM FEATURE CARDS */}
      <div className="hero__cards container">
        {FEATURES.map((feature) => (
          <article
            className="hero__card"
            key={feature.title}
          >
            <div className="hero__card-media">
              {feature.image ? (
                <img
                  src={feature.image}
                  alt={feature.title}
                />
              ) : (
                <span className="hero__card-add">
                  <AddImageIcon />
                </span>
              )}
            </div>

            <h3 className="hero__card-title">
              {feature.title}
            </h3>

            <p className="hero__card-text">
              {feature.text}
            </p>
          </article>
        ))}
      </div>

    </section>
  );
}

export default Hero;