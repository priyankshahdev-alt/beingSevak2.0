import { Link } from 'react-router-dom';

const opt = (src) => {
  if (!src || /^(https?:|data:)/.test(src) || src.includes('/images/opt/')) return src;
  const clean = src.replace(/^\/?images\//, '');
  const base = clean.replace(/\.(png|jpe?g|webp|gif)$/i, '');
  return `/images/opt/${base}.webp`;
};

const GALLERY_ONE = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246231/Beingsevak/images/opt/hj.webp', alt: 'Annapurna ration kits being packed for distribution' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246188/Beingsevak/images/opt/a4.webp', alt: 'Volunteers handing over an Annapurna kit' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246188/Beingsevak/images/opt/a3.webp', alt: 'Foodgrain kit ready for a family' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246192/Beingsevak/images/opt/annapurna-2.webp', alt: 'Annapurna food distribution drive' },
];

const GALLERY_SNACK = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246265/Beingsevak/images/opt/snk1.webp', alt: 'Snacks being packed for children' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246265/Beingsevak/images/opt/snk2.webp', alt: 'Snack distribution in a community' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246265/Beingsevak/images/opt/snk3.webp', alt: 'Children receiving snack packs' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246265/Beingsevak/images/opt/snk4.webp', alt: 'Volunteers with snack boxes' },
];

const GALLERY_MEAL = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246256/Beingsevak/images/opt/roti1.webp', alt: 'Fresh rotis prepared for the meal drive' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246256/Beingsevak/images/opt/roti2.webp', alt: 'Meal service at a community kitchen' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246256/Beingsevak/images/opt/roti3.webp', alt: 'Cooking for the Sevak Meal Drive' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246257/Beingsevak/images/opt/roti4.webp', alt: 'Volunteers serving hot food' },
];

const GALLERY_ROTI = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246243/Beingsevak/images/opt/meal1.webp', alt: 'Meals ready for distribution' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246243/Beingsevak/images/opt/meal2.webp', alt: 'Packed meal boxes' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246244/Beingsevak/images/opt/meal3.webp', alt: 'Serving meals to families' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246244/Beingsevak/images/opt/meal4.webp', alt: 'Community meal service' },
];

const GALLERY_SWEET = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246261/Beingsevak/images/opt/shi1.webp', alt: 'Festival clothes and sweets distribution' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246216/Beingsevak/images/opt/dd.webp', alt: 'Dry ration and sweets being shared' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246261/Beingsevak/images/opt/shi3.webp', alt: 'Children at a festival distribution' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246223/Beingsevak/images/opt/f1.webp', alt: 'Sweets handed to families' },
];

const GALLERY_SUMMER = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246262/Beingsevak/images/opt/snack2.webp', alt: 'Buttermilk distribution drive' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246262/Beingsevak/images/opt/snack3.webp', alt: 'Volunteers serving buttermilk' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246263/Beingsevak/images/opt/snack7.webp', alt: 'Summer hydration support' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246263/Beingsevak/images/opt/snack8.webp', alt: 'Community members receiving buttermilk' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246263/Beingsevak/images/opt/snack9.webp', alt: 'Sevak Summer Drive team' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246191/Beingsevak/images/opt/ai1.webp', alt: 'Refreshing drinks for people on the street' },
];

const GALLERY_THALI = [
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246268/Beingsevak/images/opt/Thali1.webp', alt: 'Annapurna Thali meal distribution' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246268/Beingsevak/images/opt/Thali2.webp', alt: 'Food distribution drive' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246268/Beingsevak/images/opt/Thali3.webp', alt: 'Community meal service' },
  { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246269/Beingsevak/images/opt/Thali4.webp', alt: 'Volunteers serving food' },
];

const TESTIMONIALS = [
  {
    quote: 'Aadhar initiative is doing amazing work by helping needy families with food support.',
    name: 'Riya Sharma',
  },
  {
    quote: 'Very transparent and impactful work. Happy to support this mission.',
    name: 'Rahul Mehta',
  },
  {
    quote: 'They truly bring hope to families struggling for basic needs.',
    name: 'Anjali Verma',
  },
];

function Gallery({ images, wide = false }) {
  return (
    <div className={`ann-gallery${wide ? ' ann-gallery--wide' : ''}`}>
      {images.map((image) => (
        <img
          key={image.src + image.alt}
          src={opt(image.src)}
          alt={image.alt}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

function Programme({ id, title, images, reverse = false, wide = false, children }) {
  return (
    <section className="ann-section" id={id}>
      <div className={`ann-grid${reverse ? ' ann-grid--reverse' : ''}`}>
        <div className="ann-copy">{children}</div>
        <Gallery images={images} wide={wide} />
      </div>
    </section>
  );
}

export default function Anndaan() {
  return (
    <>
      <style>{`
        .ann-page,
        .ann-page * { box-sizing: border-box; }
        .ann-page {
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
        .ann-page h1,
        .ann-page h2,
        .ann-page h3,
        .ann-page p,
        .ann-page ul { margin: 0; padding: 0; }
        .ann-page img { display: block; max-width: 100%; }
        .ann-page ul { list-style: none; }

        .ann-shell { width: min(1180px, 100%); margin: 0 auto; padding: 0 20px; }

        /* Hero */
        .ann-hero {
          position: relative;
          display: flex;
          align-items: flex-end;
          min-height: 520px;
          padding: 120px 0 56px;
          background: #0b1d2e;
          overflow: hidden;
        }
        .ann-hero > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ann-hero::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(7, 20, 33, 0.3), rgba(7, 20, 33, 0.85));
        }
        .ann-hero .ann-shell { position: relative; z-index: 2; }
        .ann-eyebrow {
          margin-bottom: 12px;
          color: #8ed8f5;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.01em;
        }
        .ann-hero h1 {
          max-width: 860px;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(30px, 4.4vw, 52px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.02em;
        }
        .ann-hero-text {
          max-width: 640px;
          margin-top: 14px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 16px;
          line-height: 1.7;
        }
        .ann-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 26px;
        }

        .ann-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          padding: 0 22px;
          border: 1px solid transparent;
          border-radius: 10px;
          background: var(--accent);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }
        .ann-btn:hover { background: #0084b5; }
        .ann-btn--ghost {
          background: transparent;
          border-color: rgba(255, 255, 255, 0.45);
          color: #fff;
        }
        .ann-btn--ghost:hover { background: rgba(255, 255, 255, 0.1); }

        /* Body */
        .ann-main { padding: 56px 0 8px; }
        .ann-intro {
          max-width: 760px;
          margin-bottom: 48px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.75;
        }
        .ann-intro p,
        .ann-copy p { text-align: left; }

        .ann-section {
          padding: 44px 0;
          border-top: 1px solid var(--line);
          scroll-margin-top: 90px;
        }
        .ann-intro + .ann-section { border-top: 0; padding-top: 0; }

        .ann-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 48px;
          align-items: center;
        }
        .ann-grid--reverse .ann-copy { order: 2; }
        .ann-grid--reverse .ann-gallery { order: 1; }

        .ann-copy h2 {
          margin-bottom: 14px;
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .ann-copy p {
          margin-bottom: 14px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
        }
        .ann-copy ul {
          display: grid;
          gap: 10px;
          margin-top: 18px;
        }
        .ann-copy li {
          position: relative;
          padding-left: 22px;
          color: var(--ink);
          font-size: 15px;
          line-height: 1.5;
        }
        .ann-copy li::before {
          content: '';
          position: absolute;
          top: 8px;
          left: 0;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
        }
        .ann-copy .ann-btn { margin-top: 20px; }

        .ann-gallery {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .ann-gallery--wide { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .ann-gallery img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 12px;
        }

        .ann-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 36px;
          margin: 24px 0 4px;
        }
        .ann-stat strong {
          display: block;
          color: var(--accent-deep);
          font-family: 'Montserrat', sans-serif;
          font-size: 28px;
          font-weight: 700;
          line-height: 1;
        }
        .ann-stat span {
          display: block;
          margin-top: 6px;
          color: var(--muted);
          font-size: 13px;
        }

        /* Testimonials */
        .ann-testimonials { padding: 48px 0; border-top: 1px solid var(--line); }
        .ann-testimonials h2 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .ann-quote-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 26px;
        }
        .ann-quote {
          padding: 20px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: #fff;
        }
        .ann-quote p {
          margin-bottom: 16px;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.7;
          text-align: left;
        }
        .ann-quote h3 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: 14px;
          font-weight: 600;
        }

        .ann-tax {
          margin: 40px 0 64px;
          padding: 18px 20px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--soft);
          text-align: center;
        }
        .ann-tax p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }
        .ann-tax b { color: var(--ink); font-weight: 600; }

        @media (max-width: 860px) {
          .ann-grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
          .ann-grid--reverse .ann-copy { order: 1; }
          .ann-grid--reverse .ann-gallery { order: 2; }
          .ann-quote-grid { grid-template-columns: minmax(0, 1fr); }
        }

        @media (max-width: 640px) {
          .ann-hero { min-height: 440px; padding: 96px 0 36px; }
          .ann-hero h1 { font-size: 30px; }
          .ann-hero-text { font-size: 15px; }
          .ann-actions { flex-direction: column; }
          .ann-actions .ann-btn { width: 100%; }
          .ann-copy .ann-btn { width: 100%; }
          .ann-main { padding: 36px 0 4px; }
          .ann-intro { margin-bottom: 32px; font-size: 16px; }
          .ann-section { padding: 32px 0; }
          .ann-gallery { gap: 8px; }
          .ann-gallery img { border-radius: 10px; }
          .ann-gallery--wide { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ann-copy h2 { font-size: 24px; }
          .ann-copy p { font-size: 15px; }
          .ann-stats { gap: 24px; }
          .ann-testimonials { padding: 36px 0; }
          .ann-quote-grid { margin-top: 20px; }
          .ann-tax { margin-bottom: 40px; }
        }
      `}</style>

      <div className="ann-page">
        <section className="ann-hero">
          <img
            src={opt('https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246193/Beingsevak/images/opt/anndan.webp')}
            alt="Annadaan meal distribution"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="ann-shell">
            <p className="ann-eyebrow">Annadaan</p>
            <h1>Nourishing lives through every meal and ration kit</h1>
            <p className="ann-hero-text">
              From hot meals to nutrition kits, every initiative is a step toward fighting hunger
              and spreading humanity with dignity, love, and care.
            </p>
            <div className="ann-actions">
              <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              <a href="#programmes" className="ann-btn ann-btn--ghost">Explore programmes</a>
            </div>
          </div>
        </section>

        <main className="ann-main">
          <div className="ann-shell">
            <div className="ann-intro">
              <p>
                Being Sevak Charitable Trust runs meal, ration and nutrition programmes across
                Mumbai. Each one is listed below with the people it serves and the way you can
                support it.
              </p>
            </div>

            <div id="programmes">
              <Programme title="Annapurna Kit" images={GALLERY_ONE}>
                <h2>Annapurna Kit</h2>
                <p>
                  Annapurna Kits are thoughtfully prepared with essential grocery items such as
                  rice, flour, pulses, oil, sugar, and daily nutrition supplies to support families
                  facing difficult times with dignity and care.
                </p>
                <p>
                  These kits are distributed during emergency relief drives, poverty support
                  initiatives, and community welfare programs to ensure that no family sleeps
                  hungry.
                </p>
                <p>
                  The kits are also extended to dedicated life supporters and humanitarian
                  contributors who continuously stand with society during times of need, as a
                  gesture of gratitude and community solidarity.
                </p>
                <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              </Programme>

              <Programme title="Snack Distribution" images={GALLERY_SNACK} reverse>
                <h2>Snack Distribution</h2>
                <p>
                  Through our Snack Distribution Drive, we provide wafers, biscuits, chocolates, and
                  other nutritious snacks to children and families living in slum areas. This
                  initiative brings joy, support, and care to underprivileged communities while
                  ensuring that every child receives a small treat filled with happiness and hope.
                </p>
                <Link to="/donate" className="ann-btn">Support this programme</Link>
              </Programme>

              <Programme title="Sevak Meal Drive" images={GALLERY_MEAL}>
                <h2>Sevak Meal Drive</h2>
                <p>
                  Through the Sevak Nutrition Drive, we provide nutritious food support to school
                  children by adding healthy ingredients like milk, pulses, cereals, and essential
                  nutrition supplements to their daily meals.
                </p>
                <p>
                  Our mission is to improve children's health, energy, and overall development by
                  ensuring they receive proper nutrition for a brighter and healthier future.
                </p>
                <ul>
                  <li>Fresh and hygienic food</li>
                  <li>Community volunteer participation</li>
                  <li>Serving with love and respect</li>
                </ul>
                <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              </Programme>

              <Programme title="Sevak Roti Drive" images={GALLERY_ROTI} reverse>
                <h2>Sevak Roti Drive</h2>
                <p>
                  Our Sevak Meal Drive focuses on distributing fresh and hygienic meals to needy
                  families, labourers, senior citizens, and homeless individuals. Through this
                  initiative, we ensure that no person sleeps hungry.
                </p>
                <p>
                  Every meal served carries compassion, hope, and humanity. Volunteers actively
                  participate in meal preparation, packaging, and distribution.
                </p>
                <div className="ann-stats">
                  <div className="ann-stat">
                    <strong>10K+</strong>
                    <span>Meals distributed</span>
                  </div>
                  <div className="ann-stat">
                    <strong>Daily</strong>
                    <span>Community support</span>
                  </div>
                </div>
                <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              </Programme>

              <Programme title="Clothes and Sweets Distribution" images={GALLERY_SWEET}>
                <h2>Distribution of Clothes and Sweets</h2>
                <p>
                  During festivals, celebrations, and special community events, we organise lunch
                  and sweets distribution programmes to spread happiness among children, elderly
                  people, and families in need.
                </p>
                <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              </Programme>

              <Programme title="Sevak Summer Drive" images={GALLERY_SUMMER} reverse wide>
                <h2>Sevak Summer Drive</h2>
                <p>
                  We also provide refreshing buttermilk to help people stay hydrated and protected
                  from the extreme heat, while promoting care, compassion, and community
                  well-being.
                </p>
                <Link to="/donate" className="ann-btn">Support Annapurna</Link>
              </Programme>

              <Programme title="Annapurna Thali" images={GALLERY_THALI}>
                <h2>Annapurna Thali</h2>
                <p>
                  The Annapurna Thali initiative is dedicated to serving nutritious, freshly
                  prepared meals to underprivileged children, women, elderly individuals, and
                  families struggling with food insecurity.
                </p>
                <p>
                  Each thali is designed to provide a balanced diet including essential nutrients,
                  helping improve health, reduce hunger, and restore dignity to those in need.
                </p>
                <div className="ann-stats">
                  <div className="ann-stat">
                    <strong>Nutritious</strong>
                    <span>Balanced meals</span>
                  </div>
                  <div className="ann-stat">
                    <strong>Hunger-free</strong>
                    <span>Community support</span>
                  </div>
                </div>
                <Link to="/donate" className="ann-btn">Support Annapurna Thali</Link>
              </Programme>
            </div>

            <section className="ann-testimonials">
              <h2>What supporters say</h2>
              <div className="ann-quote-grid">
                {TESTIMONIALS.map((item) => (
                  <figure className="ann-quote" key={item.name}>
                    <p>“{item.quote}”</p>
                    <h3>{item.name}</h3>
                  </figure>
                ))}
              </div>
            </section>

            <section className="ann-tax">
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
