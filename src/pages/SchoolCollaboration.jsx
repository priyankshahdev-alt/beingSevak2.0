import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const PILLARS = [
  { num: '01', title: 'Empathy Building', desc: 'Helping students understand social realities and humanity.' },
  { num: '02', title: 'Community Participation', desc: 'Encouraging kindness, gratitude, and the spirit of giving.' },
  { num: '03', title: 'Future Leaders', desc: 'Nurturing socially conscious and responsible citizens.' },
];

const PROGRAMMES = [
  { icon: 'fa-bullhorn', title: 'Awareness Sessions', desc: 'Interactive activities that create awareness about social inequalities and community welfare.' },
  { icon: 'fa-users', title: 'Student Engagement', desc: 'Meaningful participation programmes that encourage kindness and empathy among students.' },
  { icon: 'fa-hands-holding-heart', title: 'Social Responsibility', desc: 'Inspiring children to become responsible citizens dedicated to building a better society.' },
];

export default function SchoolCollaboration() {
  return (
    <div className="gi-page gi-school">
      <InvolvedStrip title="School & Institute Collaboration" />

      <section className="gi-section">
        <div className="gi-wrap">
          <div className="gi-school-grid">
            <div>
              <div className="gi-head">
                <span className="gi-kicker">Why It Matters</span>
                <h2>Building compassionate <span>future citizens</span></h2>
                <p>
                  Instilling compassion, empathy, and social responsibility at an early age helps shape responsible individuals and future leaders.
                </p>
              </div>

              <div className="gi-pillars">
                {PILLARS.map((pillar) => (
                  <div className="gi-pillar" key={pillar.num}>
                    <span className="gi-pillar__num">{pillar.num}</span>
                    <div>
                      <h4>{pillar.title}</h4>
                      <p>{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="gi-note-card" style={{ marginTop: '24px', textAlign: 'left' }}>
                <h3 style={{ margin: 0 }}>Sessions that stay with students long after the bell.</h3>
                <p style={{ margin: '10px 0 0' }}>
                  BSCT collaborates with schools, colleges, and educational institutes to conduct impactful sessions and activities that inspire students to embrace humanity, kindness, and social responsibility.
                </p>
              </div>
            </div>

            <div>
              <div className="gi-jog">
                <span className="gi-jog__tag"><i className="fas fa-star" aria-hidden="true" /> Flagship Programme</span>
                <h3>Joy Of Giving (JOG) Program</h3>
                <p>
                  Through interactive sessions, awareness activities, and meaningful engagements conducted in schools and educational institutions, the JOG Program helps students understand the realities faced by underprivileged communities. The initiative encourages children to value their privileges, develop empathy for others, and contribute positively towards society.
                </p>
                <div className="gi-jog-stats">
                  <div><strong>Since 2022</strong><span>Running</span></div>
                  <div><strong>100+</strong><span>Schools</span></div>
                  <div><strong>10,000+</strong><span>Students</span></div>
                </div>
              </div>

              <div className="gi-mini-cards">
                {PROGRAMMES.map((programme) => (
                  <div className="gi-mini" key={programme.title}>
                    <i className={`fas ${programme.icon}`} aria-hidden="true" />
                    <div>
                      <h4>{programme.title}</h4>
                      <p>{programme.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gi-section gi-section--soft gi-anchor" id="impact">
        <div className="gi-wrap">
          <div className="gi-stats">
            <div className="gi-stat"><strong>100+</strong><span>Schools Engaged</span></div>
            <div className="gi-stat"><strong>10,000+</strong><span>Students Reached</span></div>
            <div className="gi-stat"><strong>5+</strong><span>States Covered</span></div>
          </div>

          <div className="gi-note-card">
            <h3>Impact beyond the classroom</h3>
            <p>
              Every session and activity is designed to leave a lasting impression — shaping students into compassionate, responsible, and socially aware citizens who carry the spirit of service into their everyday lives.
            </p>
          </div>
        </div>
      </section>

      <section className="gi-section" style={{ paddingTop: 0 }}>
        <div className="gi-wrap">
          <div className="gi-cta">
            <span className="gi-eyebrow">Partner With Us</span>
            <h2 style={{ marginTop: '14px' }}>Together, let us inspire the <span>next generation</span></h2>
            <p>
              Invite the Joy Of Giving programme to your school or institute, or co-create a session that fits your students.
            </p>
            <div className="gi-cta__actions">
              <a href="mailto:being.sevak@gmail.com?subject=School%20Collaboration%20with%20Being%20Sevak" className="gi-btn gi-btn--primary">
                Start a conversation <i className="fas fa-envelope" aria-hidden="true" />
              </a>
              <a href="tel:+918879035035" className="gi-btn gi-btn--ghost">
                <i className="fas fa-phone" aria-hidden="true" /> +91 88790 35035
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
