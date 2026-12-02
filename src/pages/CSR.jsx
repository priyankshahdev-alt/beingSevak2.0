import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const FOCUS_AREAS = [
  { icon: 'fa-graduation-cap', color: 'blue', title: 'Education', desc: 'Empowering children & youth with quality learning opportunities' },
  { icon: 'fa-briefcase', color: 'navy', title: 'Livelihood', desc: 'Building sustainable income sources through skill development' },
  { icon: 'fa-leaf', color: 'green', title: 'Environment', desc: 'Protecting nature through conservation & green initiatives' },
  { icon: 'fa-running', color: 'rose', title: 'Sports', desc: 'Fostering teamwork, health & excellence through sports' },
  { icon: 'fa-palette', color: 'amber', title: 'Arts & Culture', desc: 'Preserving heritage & nurturing creative expression' },
  { icon: 'fa-heartbeat', color: 'teal', title: 'Health & Nutrition', desc: 'Ensuring wellness & food security for communities' },
  { icon: 'fa-cogs', color: 'violet', title: 'Assistive Technology', desc: 'Enabling independence through innovative support tools' },
  { icon: 'fa-hand-holding-heart', color: 'rose', title: 'Women Empowerment', desc: 'Supporting women with skills, dignity & self-reliance' },
];

const VALUES = [
  {
    icon: 'fa-handshake',
    color: 'cyan',
    title: 'Shared vision',
    desc: 'Corporates contribute resources and expertise; we bring grassroots understanding and community reach.',
  },
  {
    icon: 'fa-location-dot',
    color: 'green',
    title: 'Real grassroots reach',
    desc: 'Active across healthcare, education, women empowerment, skill development and disability inclusion.',
  },
  {
    icon: 'fa-chart-line',
    color: 'violet',
    title: 'Measurable change',
    desc: 'Programmes designed for long-term, measurable impact — not one-off moments of giving.',
  },
  {
    icon: 'fa-shield-halved',
    color: 'amber',
    title: 'Transparency first',
    desc: 'High standards of accountability and ethical practice, aligned with sustainable development goals.',
  },
];

const STEPS = [
  {
    icon: 'fa-compass',
    title: 'Align on goals',
    desc: 'We start with your CSR priorities, focus areas and the communities you want to reach.',
  },
  {
    icon: 'fa-pen-ruler',
    title: 'Co-create the programme',
    desc: 'Together we shape an initiative around real needs, clear budgets and agreed outcomes.',
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Deliver & report',
    desc: 'Our teams execute on the ground and share transparent progress you can report with confidence.',
  },
];

const CSR = () => {
  return (
    <div className="gi-page gi-csr">
      <InvolvedStrip title="CSR Partnerships" />

      <section className="gi-section">
        <div className="gi-wrap">
          <div className="gi-csr-intro">
            <div className="gi-head">
              <span className="gi-kicker">Together for Good</span>
              <h2>When corporates and NGOs <span>join hands</span></h2>
              <p>
                The partnership between corporates and non-government organisations creates a powerful and sustainable impact. While corporates contribute valuable resources, expertise, and CSR support, NGOs bring deep grassroots understanding, community reach, and effective implementation capabilities.
              </p>
              <p style={{ marginTop: '14px' }}>
                Being Sevak Charitable Trust has been actively working across healthcare, education, women empowerment, skill development, disability inclusion, livelihood generation, and community welfare — serving underprivileged and specially-abled individuals with compassion and commitment.
              </p>
              <a href="#initiatives" className="gi-link-arrow" style={{ marginTop: '22px' }}>
                See where your CSR can go <i className="fas fa-arrow-right" aria-hidden="true" />
              </a>
            </div>

            <div className="gi-values">
              {VALUES.map((value) => (
                <article className="gi-card gi-card--hover" key={value.title}>
                  <span className={`gi-icon gi-icon--${value.color}`}>
                    <i className={`fas ${value.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="gi-csr-highlight">
            <span className="gi-icon gi-icon--teal"><i className="fas fa-scale-balanced" aria-hidden="true" /></span>
            <div>
              <h3>Transparency, accountability, ethical practice.</h3>
              <p>We maintain the highest standards of governance, making BSCT a trusted partner for organisations looking to create impactful CSR initiatives aligned with sustainable development goals.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="gi-section gi-section--soft gi-anchor" id="initiatives">
        <div className="gi-wrap">
          <div className="gi-head gi-head--center">
            <span className="gi-kicker">What We Focus On</span>
            <h2>Our <span>initiatives</span></h2>
            <p>These programmes strengthen our role as a trusted NGO in India for CSR projects.</p>
          </div>

          <div className="gi-tiles" style={{ marginTop: 'clamp(30px, 4vw, 44px)' }}>
            {FOCUS_AREAS.map((area) => (
              <article className="gi-tile" key={area.title}>
                <span className={`gi-icon gi-icon--${area.color}`}>
                  <i className={`fas ${area.icon}`} aria-hidden="true" />
                </span>
                <h3>{area.title}</h3>
                <p>{area.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gi-section">
        <div className="gi-wrap">
          <div className="gi-head gi-head--center">
            <span className="gi-kicker">How We Work</span>
            <h2>From conversation to <span>community impact</span></h2>
            <p>A simple, accountable partnership model that keeps you informed at every stage.</p>
          </div>

          <div className="gi-steps" style={{ marginTop: 'clamp(30px, 4vw, 44px)' }}>
            {STEPS.map((step, index) => (
              <article className="gi-step" key={step.title}>
                <span className="gi-step__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="gi-icon"><i className={`fas ${step.icon}`} aria-hidden="true" /></span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gi-section" style={{ paddingTop: 0 }}>
        <div className="gi-wrap">
          <div className="gi-cta">
            <div className="gi-cta__row">
              <div>
                <span className="gi-eyebrow">Let's Build Together</span>
                <h2 style={{ marginTop: '14px' }}>Partner with <span>Being Sevak</span></h2>
                <p>We welcome corporates, institutions, and partners to collaborate with us in building an inclusive, empowered, and better society for all.</p>
                <div className="gi-cta__actions">
                  <a href="mailto:being.sevak@gmail.com" className="gi-btn gi-btn--primary">
                    Start a conversation <i className="fas fa-envelope" aria-hidden="true" />
                  </a>
                  <a href="tel:+918879035035" className="gi-btn gi-btn--ghost">
                    +91 88790 35035
                  </a>
                </div>
              </div>

              <div className="gi-contact-list">
                <a href="mailto:being.sevak@gmail.com">
                  <i className="fas fa-envelope" aria-hidden="true" /> being.sevak@gmail.com
                </a>
                <a href="tel:+918879035035">
                  <i className="fas fa-phone" aria-hidden="true" /> +91 8879035035
                </a>
                <span>
                  <i className="fas fa-location-dot" aria-hidden="true" /> Mumbai, Maharashtra
                </span>
              </div>
            </div>

            <p style={{ marginTop: '30px', fontFamily: "'Montserrat', sans-serif", fontStyle: 'italic', fontWeight: 600, color: '#7fdcff' }}>
              “Together, we can create lasting social impact.”
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CSR;
