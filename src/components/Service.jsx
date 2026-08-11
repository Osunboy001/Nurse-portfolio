import './Service.css';

import myImage1 from '../asset/nurse1.jpg';
import myImage2 from '../asset/hero.jpg';
import myImage3 from '../asset/nurse3.jpg';
import myImage4 from '../asset/nurse4.jpg';

const SERVICES = [
  {
    tag: '01 · Everyday Care',
    title: 'Wound Care & Dressing',
    text: 'Clean, gentle and professional dressing changes that speed up healing and keep infection away.',
    image: myImage1,
  },
  {
    tag: '02 · Chronic Support',
    title: 'Medication & Health Monitoring',
    text: 'Timely medication reminders, vital checks and progress tracking for those living with long-term conditions.',
    image: myImage2,
  },
  {
    tag: '03 · Recovery',
    title: 'Post-Surgery & Home Care',
    text: 'Compassionate at-home recovery support so patients heal comfortably in their own space.',
    image: myImage3,
  },
  {
    tag: '04 · Wellness',
    title: 'Patient Education & Comfort',
    text: 'Clear guidance and a reassuring presence for patients and families at every step of the journey.',
    image: myImage4,
  },
];

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
    </svg>
  );
}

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

function Service() {
  return (
    <section id="service" className="service">

      <div className="service__intro container">
        <span className="service__label">
          Services
        </span>

        <h2 className="service__title">
          Care that stacks up, <span>one promise at a time.</span>
        </h2>
      </div>

      <div className="service__stack">

        {SERVICES.map((service) => (
          <article
            className="service__card"
            key={service.tag}
          >

            <div className="service__card-media">

              {service.image ? (
                <img
                  src={service.image}
                  alt={service.title}
                />
              ) : (
                <span className="service__card-media-placeholder">
                  <AddImageIcon />
                  <span>Add image</span>
                </span>
              )}

            </div>

            <div className="service__card-body">

              <span className="service__card-tag">
                {service.tag}
              </span>

              <span className="service__card-icon">
                <CrossIcon />
              </span>

              <h3 className="service__card-title">
                {service.title}
              </h3>

              <p className="service__card-text">
                {service.text}
              </p>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Service;