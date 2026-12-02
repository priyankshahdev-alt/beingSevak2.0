import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const PARTNER_TYPES = [
  { icon: 'fa-handshake-angle', title: 'NGOs' },
  { icon: 'fa-people-group', title: 'Community Groups' },
  { icon: 'fa-school', title: 'Educational Institutes' },
  { icon: 'fa-hospital', title: 'Healthcare Organisations' },
  { icon: 'fa-user-tie', title: 'Social Leaders' },
];

export default function NGOCollaboration() {
  return (
    <div className="gi-page gi-ngo">
      <InvolvedStrip title="NGO Collaboration & Partnerships" />

      <section className="gi-section">
        <div className="gi-wrap">
          <div className="gi-head gi-head--center">
            <span className="gi-kicker">Why Collaborate</span>
            <h2>Creating sustainable impact, <span>together</span></h2>
            <p>In today's rapidly evolving world, no single organisation can solve complex social challenges alone. Partnerships let us go further.</p>
          </div>

          <div className="gi-ngo-grid" style={{ marginTop: 'clamp(30px, 4vw, 44px)' }}>
            <article className="gi-card gi-card--hover">
              <span className="gi-icon"><i className="fas fa-seedling" aria-hidden="true" /></span>
              <h3>Creating Sustainable Impact</h3>
              <p>
                NGOs play a vital role in creating positive change, but the journey of building and sustaining impactful initiatives often comes with significant challenges.
              </p>
              <p>
                By joining forces, organisations can share the load and keep programmes running long after the first wave of support.
              </p>
            </article>

            <article className="gi-card gi-card--hover">
              <span className="gi-icon gi-icon--green"><i className="fas fa-circle-nodes" aria-hidden="true" /></span>
              <h3>Why Collaboration Matters</h3>
              <p>
                At Being Sevak Charitable Trust, we strongly believe that collaboration is the key to creating long-term and sustainable social impact.
              </p>
              <p>
                By partnering with like-minded organisations, institutions, social groups, and changemakers, we can combine resources, expertise, and community reach to serve society more effectively.
              </p>
            </article>

            <article className="gi-card gi-card--hover">
              <span className="gi-icon gi-icon--violet"><i className="fas fa-bullseye" aria-hidden="true" /></span>
              <h3>Shared Mission</h3>
              <p>
                Collaboration is more than just working together — it is a shared commitment towards common goals, social responsibility, and community empowerment.
              </p>
              <p>
                When values align, every partner brings something the other cannot do alone.
              </p>
            </article>

            <article className="gi-card gi-card--feature">
              <span className="gi-icon"><i className="fas fa-people-roof" aria-hidden="true" /></span>
              <h3>Building Stronger Communities</h3>
              <p>
                Whether through formal partnerships or informal associations, these relationships help strengthen initiatives, expand outreach, and create greater impact for the communities we serve.
              </p>
              <p>
                BSCT welcomes NGOs, community groups, educational institutions, healthcare organisations, and social leaders to join hands with us in building a compassionate, inclusive, and empowered society.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="gi-section gi-section--soft gi-anchor" id="partners">
        <div className="gi-wrap">
          <div className="gi-head gi-head--center">
            <span className="gi-kicker">Who We Partner With</span>
            <h2>A wider circle of <span>changemakers</span></h2>
            <p>If you work with communities and believe in collective responsibility, there is a place for you here.</p>
          </div>

          <div className="gi-ngotypes" style={{ marginTop: 'clamp(30px, 4vw, 44px)' }}>
            {PARTNER_TYPES.map((partner) => (
              <div className="gi-ngotype" key={partner.title}>
                <i className={`fas ${partner.icon}`} aria-hidden="true" />
                <h4>{partner.title}</h4>
              </div>
            ))}
          </div>

          <div className="gi-quote">
            <p>“Together, we can create stronger communities and lasting change.”</p>
            <span>Being Sevak Charitable Trust</span>
          </div>
        </div>
      </section>

      <section className="gi-section" style={{ paddingTop: 0 }}>
        <div className="gi-wrap">
          <div className="gi-cta">
            <div className="gi-cta__row">
              <div>
                <span className="gi-eyebrow">Join Hands</span>
                <h2 style={{ marginTop: '14px' }}>Let's build something that <span>lasts</span></h2>
                <p>Tell us about your organisation and the communities you work with. We will find the right way to collaborate.</p>
                <div className="gi-cta__actions">
                  <a href="mailto:being.sevak@gmail.com?subject=NGO%20Collaboration%20with%20Being%20Sevak" className="gi-btn gi-btn--primary">
                    Start a conversation <i className="fas fa-envelope" aria-hidden="true" />
                  </a>
                  <a href="/contact" className="gi-btn gi-btn--ghost">
                    Contact us <i className="fas fa-arrow-right" aria-hidden="true" />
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
          </div>
        </div>
      </section>
    </div>
  );
}
