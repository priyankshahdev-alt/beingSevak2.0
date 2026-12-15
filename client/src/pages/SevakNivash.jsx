import { Link } from 'react-router-dom';

const opt = (src) => {
  if (!src || /^(https?:|data:)/.test(src) || src.includes('/images/opt/')) return src;
  const clean = src.replace(/^\/?images\//, '');
  const base = clean.replace(/\.(png|jpe?g|webp|gif)$/i, '');
  return `/images/opt/${base}.webp`;
};

const facilities = [
  {
    title: 'Help, Support & Counseling Center',
    desc: 'Professional guidance, emotional support and counseling services for individuals in need.',
    fullDesc: 'Your support helps us provide professional counseling, emotional assistance, guidance, and rehabilitation services for visually impaired, disabled, and underprivileged individuals. Through this facility, we empower beneficiaries to overcome challenges, build confidence, and lead independent lives with dignity and hope.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246278/Beingsevak/images/opt/z1.webp',
  },
  {
    title: 'Vocational Training & Youth Skill Development Unit',
    desc: 'Supporting skill development and livelihood opportunities for a brighter future.',
    fullDesc: 'This facility provides vocational education, practical skill training, and career guidance to youth and individuals from underserved communities. Your contribution helps create employment opportunities, encourage self-reliance, and empower beneficiaries with the skills needed for a sustainable future.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246217/Beingsevak/images/opt/e1.webp',
  },
  {
    title: 'Library - Study and Explore',
    desc: 'Providing accessible books, learning resources, and educational opportunities for all.',
    fullDesc: 'This facility provides an inclusive learning space equipped with books, study materials, Braille resources, audio learning tools, and digital educational content. Your support helps visually impaired, disabled, and underprivileged individuals access knowledge, enhance their education, and unlock new opportunities for personal and professional growth.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246278/Beingsevak/images/opt/zz.webp',
  },
  {
    title: 'BPO & Employment Training Unit',
    desc: 'Creating employment opportunities through professional training and workplace readiness.',
    fullDesc: 'This facility equips visually impaired, disabled, and underprivileged individuals with professional communication, computer, and workplace skills required for BPO and corporate employment opportunities. Your support helps beneficiaries gain industry-relevant training, improve employability, and achieve financial independence through sustainable careers.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246239/Beingsevak/images/opt/l1.webp',
  },
  {
    title: 'Computer Training Lab',
    desc: 'Providing digital education, computer skills, and technology-based learning opportunities.',
    fullDesc: "This facility equips visually impaired, disabled, and underprivileged individuals with essential computer and digital skills required in today's technology-driven world. Your support helps provide access to computers, assistive technologies, software training, and digital literacy programs, enabling beneficiaries to pursue education, employment, and greater independence.",
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246272/Beingsevak/images/opt/u1.webp',
  },
  {
    title: 'Communication & Personality Development Center',
    desc: 'Building confidence, communication skills, and leadership qualities for a brighter future.',
    fullDesc: 'This facility helps individuals enhance their communication, leadership, confidence, and interpersonal skills through structured training and personal development programs. Your support empowers beneficiaries to build self-confidence, improve public interaction, and prepare for educational, professional, and social success.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246252/Beingsevak/images/opt/pr1.webp',
  },
  {
    title: 'Career Guidance & Placement Center',
    desc: 'Guiding individuals towards meaningful careers and sustainable employment opportunities.',
    fullDesc: 'This facility provides career counseling, job readiness training, placement support, and professional guidance for visually impaired, disabled, and underprivileged individuals. Your support helps beneficiaries identify suitable career paths, develop workplace skills, and connect with employment opportunities, paving the way for financial independence and long-term success.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246235/Beingsevak/images/opt/j11.webp',
  },
  {
    title: 'AI & Digital Innovation Lab',
    desc: 'Empowering future innovators through AI, technology, and digital skill development.',
    fullDesc: 'This facility provides access to emerging technologies, artificial intelligence, digital tools, and innovation-driven learning opportunities. Your support helps individuals develop future-ready skills, explore digital careers, and participate in a technology-enabled world with confidence and independence.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246234/Beingsevak/images/opt/III.webp',
  },
  {
    title: 'Physiotherapy & Wellness Room',
    desc: 'Supporting physical well-being, mobility, and rehabilitation through specialized care.',
    fullDesc: 'This facility provides physiotherapy, rehabilitation support, and wellness services for visually impaired, disabled, and underprivileged individuals. Your contribution helps improve mobility, physical health, independence, and overall quality of life by ensuring access to essential therapeutic care and wellness resources.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246278/Beingsevak/images/opt/y1.webp',
  },
  {
    title: 'Women Empowerment & Self Employment Unit',
    desc: 'Empowering women with skills, confidence, and opportunities for self-reliance.',
    fullDesc: 'This facility supports women through skill development, entrepreneurship training, and livelihood opportunities. Your contribution helps women become financially independent, build self-confidence, and create sustainable sources of income for themselves and their families.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246267/Beingsevak/images/opt/t2.webp',
  },
  {
    title: 'Community Kitchen (Rasoi Ghar)',
    desc: 'Providing nutritious meals and food support to those in need with dignity and care.',
    fullDesc: 'This facility serves freshly prepared and nutritious meals to visually impaired individuals, persons with disabilities, underprivileged families, and those facing food insecurity. Your support helps ensure that no one goes hungry while promoting health, dignity, and community care through regular meal assistance programs.',
    img: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246257/Beingsevak/images/opt/s1.webp',
  },
];

export default function SevakNivash() {
  return (
    <>
      <style>{`
        .sn-page,
        .sn-page * { box-sizing: border-box; }
        .sn-page {
          --ink: #0f2133;
          --muted: #55677a;
          --line: #e3ebf2;
          --accent: #009bd4;
          --accent-deep: #046fb1;
          --soft: #f5f9fc;
          background: #fff;
          color: var(--ink);
          font-family: 'Figtree', 'Open Sans', sans-serif;
          overflow-x: hidden;
        }
        .sn-page h1,
        .sn-page h2,
        .sn-page h3,
        .sn-page p { margin: 0; padding: 0; }
        .sn-page img { display: block; max-width: 100%; }

        .sn-shell { width: min(1180px, 100%); margin: 0 auto; padding: 0 20px; }

        .sn-hero {
          position: relative;
          display: flex;
          align-items: flex-end;
          min-height: 500px;
          padding: 120px 0 56px;
          background: #0b1d2e;
          overflow: hidden;
        }
        .sn-hero > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .sn-hero::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(7, 20, 33, 0.45), rgba(7, 20, 33, 0.86));
        }
        .sn-hero .sn-shell { position: relative; z-index: 2; }
        .sn-eyebrow {
          margin-bottom: 12px;
          color: #e6f6fd;
          font-size: 13px;
          font-weight: 600;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.5);
        }
        .sn-hero h1 {
          max-width: 900px;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(30px, 4.4vw, 52px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.02em;
        }
        .sn-hero-text {
          max-width: 720px;
          margin-top: 14px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 16px;
          line-height: 1.7;
        }
        .sn-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          margin-top: 26px;
          padding: 0 22px;
          border: 1px solid transparent;
          border-radius: 10px;
          background: var(--accent);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }
        .sn-btn:hover { background: #0084b5; }

        .sn-main { padding: 52px 0 8px; }

        .sn-vm {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 32px;
          padding-bottom: 40px;
          border-bottom: 1px solid var(--line);
        }
        .sn-vm h2 {
          margin-bottom: 10px;
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: 18px;
          font-weight: 600;
          line-height: 1.3;
        }
        .sn-vm p {
          color: var(--muted);
          font-size: 15px;
          line-height: 1.7;
          text-align: left;
        }

        .sn-about { max-width: 780px; padding: 44px 0 8px; }
        .sn-about h2,
        .sn-facilities > h2,
        .sn-end h2 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .sn-about p,
        .sn-end p {
          margin-top: 12px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
          text-align: left;
        }

        .sn-facilities { padding: 36px 0 8px; }
        .sn-list { margin-top: 8px; }
        .sn-facility {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 44px;
          align-items: center;
          padding: 36px 0;
          border-top: 1px solid var(--line);
        }
        .sn-facility.is-reverse .sn-media { order: 2; }
        .sn-facility.is-reverse .sn-copy { order: 1; }
        .sn-media img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 12px;
        }
        .sn-copy h3 {
          margin-bottom: 12px;
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(20px, 2.2vw, 24px);
          font-weight: 700;
          line-height: 1.28;
          letter-spacing: -0.01em;
        }
        .sn-copy p {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
          text-align: left;
        }

        .sn-end {
          margin: 40px 0 0;
          padding: 32px 0 40px;
          border-top: 1px solid var(--line);
        }

        .sn-tax {
          margin: 0 0 64px;
          padding: 18px 20px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--soft);
          text-align: center;
        }
        .sn-tax p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }
        .sn-tax b { color: var(--ink); font-weight: 600; }

        @media (max-width: 860px) {
          .sn-vm { grid-template-columns: minmax(0, 1fr); gap: 22px; }
          .sn-facility { grid-template-columns: minmax(0, 1fr); gap: 20px; }
          .sn-facility.is-reverse .sn-media { order: 0; }
          .sn-facility.is-reverse .sn-copy { order: 0; }
        }

        @media (max-width: 640px) {
          .sn-hero { min-height: 440px; padding: 96px 0 36px; }
          .sn-hero h1 { font-size: 30px; }
          .sn-hero-text { font-size: 15px; }
          .sn-btn { width: 100%; }
          .sn-main { padding: 34px 0 4px; }
          .sn-vm { padding-bottom: 30px; }
          .sn-about { padding-top: 32px; }
          .sn-about h2,
          .sn-facilities > h2,
          .sn-end h2 { font-size: 24px; }
          .sn-about p,
          .sn-end p { font-size: 15px; }
          .sn-facility { padding: 28px 0; }
          .sn-copy h3 { font-size: 20px; }
          .sn-copy p { font-size: 15px; }
          .sn-tax { margin-bottom: 40px; }
        }
      `}</style>

      <div className="sn-page">
        <section className="sn-hero">
          <img
            src={opt('https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246260/Beingsevak/images/opt/sevaknivash.webp')}
            alt="Sevak Niwas accommodation and care centre"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="sn-shell">
            <p className="sn-eyebrow">Sevak Niwas</p>
            <h1>Providing shelter and support through Sevak Niwas</h1>
            <p className="sn-hero-text">
              Sevak Niwas offers safe, accessible, and supportive temporary accommodation for
              visually impaired students, so they can focus on education, skill development, and
              personal growth.
            </p>
            <Link to="/donate" className="sn-btn">Support Sevak Niwas</Link>
          </div>
        </section>

        <main className="sn-main">
          <div className="sn-shell">
            <section className="sn-vm">
              <div>
                <h2>Our vision</h2>
                <p>
                  To build an inclusive society where every individual, regardless of ability or
                  background, gets equal opportunity to learn, grow, and live with dignity.
                </p>
              </div>
              <div>
                <h2>Our mission</h2>
                <p>
                  To provide education, skill training, employment opportunities, health care, and
                  a supportive environment for overall development and independence.
                </p>
              </div>
            </section>

            <section className="sn-about">
              <h2>Sevak Niwas</h2>
              <p>
                Sevak Seva Kendra is a one-stop hub with 12 dedicated facilities aimed at
                education, skill development, employment, wellness, and independent living. We
                envision a society where every individual is respected, empowered, and included.
              </p>
            </section>

            <section className="sn-facilities">
              <h2>Our facilities and programmes</h2>
              <div className="sn-list">
                {facilities.map((facility, index) => (
                  <article
                    className={`sn-facility${index % 2 === 1 ? ' is-reverse' : ''}`}
                    key={facility.title}
                  >
                    <div className="sn-media">
                      <img
                        src={opt(facility.img)}
                        alt={facility.title}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                    <div className="sn-copy">
                      <h3>{facility.title}</h3>
                      <p>{facility.fullDesc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="sn-end">
              <h2>Help us keep these facilities running</h2>
              <p>
                Every contribution supports the classrooms, care services, and daily meals that
                keep Sevak Niwas open to the people who need it.
              </p>
              <Link to="/donate" className="sn-btn">Support Sevak Niwas</Link>
            </section>

            <section className="sn-tax">
              <p>
                Get <b>50% tax exemption</b> on your donation under <b>Section 80G of the Income Tax
                Act, 1961</b>.
              </p>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
