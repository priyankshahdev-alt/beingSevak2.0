import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function ImpactEmergencyMedical() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const css = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root { --navy: #03163E; --mid: #315371; --cyan: #00A2D9; --cyan-light: #33bce8; --green: #2eb85c; --gold: #D4AF37; --white: #ffffff; --light-bg: #f4f7fb; --text-dark: #1a1a2e; --text-mid: #4a5568; }
    body { font-family: 'Figtree', 'Open Sans', sans-serif; color: var(--text-dark); overflow-x: clip; }

    .medical-support-section { background: #fff; padding: 100px 8%; overflow: hidden; }
    .medical-container { margin: auto; }
    .medical-heading { text-align: left; margin: 0 auto 70px; }
    .medical-tag { display: inline-block; padding: 10px 24px; background: rgba(0,163,218,.12); color: #00a3da; border-radius: 50px; font-size: 13px; font-weight: 700; letter-spacing: 1px; margin-bottom: 20px; }
    .medical-heading h2 { font-size: 52px; color: #111; margin-bottom: 20px; }
    .medical-heading p { color: #666; line-height: 1.9; font-size: 17px; }
    .medical-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .medical-image { position: relative; }
    .medical-image::before { content: ""; position: absolute; width: 200px; height: 200px; background: #00a3da; border-radius: 50%; top: -35px; left: -35px; opacity: .12; }
    .medical-image img { width: 100%; border-radius: 25px; box-shadow: 0 15px 40px rgba(0,0,0,.12); position: relative; z-index: 2; }
    .medical-content { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .medical-card { background: #fff; border: 1px solid rgba(0,163,218,.15); padding: 30px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,.05); transition: .4s; }
    .medical-card:hover { background: #00a3da; transform: translateY(-8px); }
    .medical-card h3 { font-size: 22px; margin-bottom: 12px; transition: .4s; }
    .medical-card p { color: #666; line-height: 1.7; transition: .4s; }
    .medical-card:hover h3, .medical-card:hover p { color: #fff; }
    .medical-impact { margin-top: 80px; background: linear-gradient(135deg,#00a3da,#008ec0); padding: 60px; border-radius: 30px; color: #fff; display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: center; }
    .medical-story span { font-size: 14px; font-weight: 700; letter-spacing: 1px; }
    .medical-story h3 { font-size: 42px; margin: 15px 0; }
    .medical-story p { line-height: 1.9; }
    .medical-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 15px; }
    .medical-box { background: rgba(255,255,255,.12); backdrop-filter: blur(10px); padding: 30px 15px; text-align: center; border-radius: 20px; }
    .medical-box h2 { font-size: 40px; margin-bottom: 10px; }
    .medical-box span { font-size: 14px; }

    @media(max-width:991px) {
      .medical-grid { grid-template-columns: 1fr; }
      .medical-content { grid-template-columns: 1fr; }
      .medical-impact { grid-template-columns: 1fr; padding: 35px; }
      .medical-stats { grid-template-columns: 1fr; }
      .medical-heading h2 { font-size: 38px; }
      .medical-story h3 { font-size: 30px; }
    }

    .shital-gallery-section { padding: 90px 8%; background: #fff; }
    .shital-gallery-heading { text-align: left; margin: 0 auto 50px; }
    .shital-gallery-heading span { display: inline-block; padding: 10px 24px; background: rgba(0,163,218,.12); color: #00a3da; border-radius: 50px; font-size: 13px; font-weight: 700; letter-spacing: 1px; margin-bottom: 18px; }
    .shital-gallery-heading h2 { font-size: 48px; color: #111; margin-bottom: 15px; }
    .shital-gallery-heading p { color: #666; font-size: 17px; line-height: 1.8; }
    .shital-gallery { display: grid; grid-template-columns: repeat(3,1fr); gap: 25px; }
    .shital-gallery-item { overflow: hidden; border-radius: 25px; box-shadow: 0 15px 35px rgba(0,0,0,.08); position: relative; }
    .shital-gallery-item img { width: 100%; height: auto; display: block; transition: 0.6s ease; }
    .shital-gallery-item:hover img { transform: scale(1.08); }
    .shital-gallery-item::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.15), transparent); opacity: 0; transition: .4s; }
    .shital-gallery-item:hover::after { opacity: 1; }
    @media(max-width:991px) { .shital-gallery { grid-template-columns: 1fr; } .shital-gallery-heading h2 { font-size: 38px; } }
  `;

  return (
    <>
      <style>{css}</style>

      <section className="medical-support-section">
        <div className="medical-container">
          <div className="medical-heading">
            <h2>Emergency Medical Support</h2>
            <p>
              Medical emergencies can strike any family without warning.
              Through our Emergency Medical Support initiative, Being Sevak
              Charitable Trust provides timely financial assistance, treatment
              support, medicines, hospitalization aid, and life-saving care
              to underprivileged patients facing critical health conditions.
              Our mission is to ensure that no life is lost due to lack of
              medical resources or financial constraints.
            </p>
          </div>

          <div className="medical-grid">
            <div className="medical-image">
              <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246134/Beingsevak/images/g54.webp" alt="Emergency Medical Support" />
            </div>
            <div className="medical-content">
              <div className="medical-card">
                <h3>Critical Care Assistance</h3>
                <p>Providing urgent medical aid for life-threatening illnesses, surgeries, and emergency treatments.</p>
              </div>
              <div className="medical-card">
                <h3>Hospitalization Support</h3>
                <p>Helping financially challenged families access quality healthcare and hospitalization facilities.</p>
              </div>
              <div className="medical-card">
                <h3>Medicines & Treatment</h3>
                <p>Supporting patients with essential medicines, diagnostics, and specialized medical care.</p>
              </div>
              <div className="medical-card">
                <h3>Saving Precious Lives</h3>
                <p>Every contribution helps a patient receive timely treatment and a second chance at life.</p>
              </div>
            </div>
          </div>

          <div className="medical-impact">
            <div className="medical-story">
              <span>IMPACT STORY</span>
              <h3>Hope During a Medical Emergency</h3>
              <p>
                Master Imad Shaikh, an 8-month-old child suffering from
                congenital heart disease, came from Uttar Pradesh with his
                family seeking urgent medical assistance. His father worked
                as a labourer and his mother was a housewife. Through the
                support of Being Sevak Charitable Trust, he received
                emergency medical help and hospitalization support during
                a critical stage of treatment.
              </p>
            </div>
            <div className="medical-stats">
              <div className="medical-box">
                <h2>2400+</h2>
                <span>Medical Relief Cases</span>
              </div>
              <div className="medical-box">
                <h2>24/7</h2>
                <span>Emergency Response</span>
              </div>
              <div className="medical-box">
                <h2>100%</h2>
                <span>Life Saving Focus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shital-gallery-section">
        <div className="shital-gallery-heading">
          <h2>Moments of Impact</h2>
          <p>Explore glimpses of our initiatives, community outreach programs, and the positive impact created through collective efforts.</p>
        </div>
        <div className="shital-gallery">
          <div className="shital-gallery-item"><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246133/Beingsevak/images/g51.webp" alt="" /></div>
          <div className="shital-gallery-item"><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246133/Beingsevak/images/g52.webp" alt="" /></div>
          <div className="shital-gallery-item"><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246133/Beingsevak/images/g53.webp" alt="" /></div>
        </div>
      </section>
    </>
  );
}
