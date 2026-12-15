import { useEffect, useMemo, useState } from 'react';
import BankDetails from '../components/BankDetails';

const opt = (src) => {
  if (!src || /^(https?:|data:)/.test(src) || src.includes('/images/opt/')) return src;
  const clean = src.replace(/^\/?images\//, '');
  const base = clean.replace(/\.(png|jpe?g|webp|gif)$/i, '');
  return `/images/opt/${base}.webp`;
};

const TABS = [  { id: 'tab-annapurna', label: 'Mission Annapurna', title: 'Mission Annapurna', desc: 'Providing nutritious meals and dry ration kits to underprivileged children and visually impaired individuals across Mumbai.', src: '../donations/donation-mission.html?mission=annapurna' },
  { id: 'tab-vidya', label: 'Mission Vidya', title: 'Mission Vidya', desc: 'Quality education support for underprivileged children, school dropouts, and visually impaired students through scholarships and supplies.', src: '../donations/donation-mission.html?mission=vidhya' },
  { id: 'tab-aurat', label: 'Mission Aurat', title: 'Mission Aurat', desc: 'Empowering women through education, skill development, legal awareness, health support, and self-help groups.', src: '../donations/donation-mission.html?mission=aurat' },
  { id: 'tab-bezubaan', label: 'Mission Bezubaan', title: 'Mission Bezubaan', desc: 'Animal welfare initiatives including rescue, medical care, feeding programs, and shelter for stray and abandoned animals.', src: '../donations/donation-mission.html?mission=bezubaan' },
  { id: 'tab-atmanirbhar', label: 'Mission Atmanirbhar', title: 'Mission Atmanirbhar', desc: 'Skill development and vocational training for visually impaired individuals, widows, and underprivileged youth to achieve self-reliance.', src: '../donations/donation-mission.html?mission=atmanirbhar' },
  { id: 'tab-arogya', label: 'Mission Arogya', title: 'Mission Arogya', desc: 'Healthcare initiatives including medical camps, eye check-ups, health awareness drives, and medicine distribution for the needy.', src: '../donations/donation-mission.html?mission=arogya' },
  { id: 'tab-eco', label: 'Mission Eco Warriors', title: 'Mission Eco Warriors', desc: 'Environmental conservation projects including tree plantation drives, beach clean-ups, recycling awareness, and sustainability education.', src: '../donations/donation-mission.html?mission=ecoWarriors' },
  { id: 'tab-sevaknivas', label: 'Sevak Nivas', title: 'Sevak Nivas', desc: 'Providing shelter, care, skill development, and independent living opportunities for visually impaired students through 12 dedicated facilities.', src: '../donations/donation-mission.html?mission=sevakSevaKendra' },
];

export default function Donation2() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const active = useMemo(
    () => TABS.find((tab) => tab.id === activeTab) || TABS[0],
    [activeTab]
  );

  useEffect(() => {
    const handleIframeMessage = (e) => {
      if (typeof e.data !== 'number' || !Number.isFinite(e.data)) return;
      const frames = document.querySelectorAll('.donation-frame');
      frames.forEach((frame) => {
        if (frame.contentWindow === e.source) {
          frame.style.height = `${Math.max(480, Math.ceil(e.data))}px`;
        }
      });
    };
    window.addEventListener('message', handleIframeMessage);
    return () => window.removeEventListener('message', handleIframeMessage);
  }, []);

  useEffect(() => {
    // Meta Pixel
    if (!window.fbq) {
      const f = window.fbq = function () {
        f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = f;
      f.push = f;
      f.loaded = true;
      f.version = '2.0';
      f.queue = [];
      const t = document.createElement('script');
      t.async = true;
      t.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(t);
    }
    window.fbq('init', '1466280918378719');
    window.fbq('track', 'PageView');
  }, []);

  return (
    <>
      <style>{`
        .dp-page,
        .dp-page * { box-sizing: border-box; }
        .dp-page {
          --ink: #0f2133;
          --muted: #55677a;
          --line: #e3ebf2;
          --accent: #009bd4;
          --accent-deep: #046fb1;
          --soft: #f5f9fc;
          background: #f7fafd;
          color: var(--ink);
          font-family: 'Figtree', 'Open Sans', sans-serif;
          overflow-x: hidden;
        }
        .dp-page h1,
        .dp-page h2,
        .dp-page h3,
        .dp-page p { margin: 0; padding: 0; }
        .dp-page img { display: block; max-width: 100%; }
        .dp-shell { width: min(1180px, 100%); margin: 0 auto; padding: 0 20px; }

        .dp-hero { padding: 56px 0 44px; }
        .dp-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 48px;
          align-items: center;
        }
        .dp-eyebrow {
          margin-bottom: 14px;
          color: var(--accent-deep);
          font-size: 13px;
          font-weight: 600;
        }
        .dp-hero h1 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(32px, 4.6vw, 52px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .dp-hero h1 span { color: var(--accent); }
        .dp-hero-text {
          max-width: 520px;
          margin-top: 16px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.7;
        }
        .dp-actions { margin-top: 24px; }
        .dp-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          padding: 0 24px;
          border-radius: 10px;
          background: var(--accent);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }
        .dp-btn:hover { background: #0084b5; }

        .dp-stats {
          display: flex;
          gap: 40px;
          margin-top: 32px;
          padding-top: 22px;
          border-top: 1px solid var(--line);
        }
        .dp-stat strong {
          display: block;
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: 24px;
          font-weight: 700;
          line-height: 1;
        }
        .dp-stat span {
          display: block;
          margin-top: 6px;
          color: var(--muted);
          font-size: 13px;
        }
        .dp-media { min-width: 0; }
        .dp-media img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 16px;
        }

        .dp-projects { padding: 16px 0 64px; }
        .dp-head { max-width: 660px; margin-bottom: 24px; }
        .dp-head h2 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .dp-head p {
          margin-top: 10px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
        }

        .dp-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }
        .dp-tab {
          min-height: 42px;
          padding: 0 16px;
          border: 1px solid #d8e5ef;
          border-radius: 9px;
          background: #fff;
          color: #315270;
          font-family: 'Figtree', 'Open Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .dp-tab:hover { border-color: #9fcfe5; }
        .dp-tab.is-active {
          background: #074d97;
          border-color: #074d97;
          color: #fff;
        }

        .dp-panel-head { margin-bottom: 14px; }
        .dp-panel-head h3 {
          color: var(--ink);
          font-family: 'Montserrat', sans-serif;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.3;
        }
        .dp-panel-head p {
          max-width: 720px;
          margin-top: 6px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .donation-frame {
          display: block;
          width: 100%;
          min-height: 640px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: #fff;
        }

        .dp-tax {
          margin: 0 0 64px;
          padding: 18px 20px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: #fff;
          text-align: center;
        }
        .dp-tax p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }
        .dp-tax b { color: var(--ink); font-weight: 600; }

        @media (min-width: 900px) {
          .dp-tabs {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .dp-tab { width: 100%; }
        }

        @media (max-width: 900px) {
          .dp-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
          .dp-hero { padding: 36px 0 32px; }
          .dp-media img { aspect-ratio: 16 / 10; }
        }

        @media (max-width: 640px) {
          .dp-hero h1 { font-size: 32px; }
          .dp-hero-text { font-size: 16px; }
          .dp-btn { width: 100%; }
          .dp-stats { gap: 24px; margin-top: 26px; }
          .dp-stat strong { font-size: 21px; }
          .dp-tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .dp-tab { padding: 0 10px; font-size: 13px; line-height: 1.25; height: auto; min-height: 44px; }
          .dp-panel-head h3 { font-size: 18px; }
          .donation-frame { min-height: 560px; border-radius: 12px; }
          .dp-tax { margin-bottom: 40px; }
        }
      `}</style>

      <div className="dp-page">
        <section className="dp-hero">
          <div className="dp-shell">
            <div className="dp-hero-grid">
              <div>
                <p className="dp-eyebrow">Donate</p>
                <h1>
                  Choose a project,
                  <br />
                  <span>make an impact</span>
                </h1>
                <p className="dp-hero-text">
                  Your generosity fuels life-changing programs across India. Select a project below
                  and contribute to a brighter future.
                </p>
                <div className="dp-actions">
                  <a href="#projects" className="dp-btn">Explore projects</a>
                </div>
                <div className="dp-stats">
                  <div className="dp-stat">
                    <strong>7+</strong>
                    <span>Active missions</span>
                  </div>
                  <div className="dp-stat">
                    <strong>1000+</strong>
                    <span>Lives impacted</span>
                  </div>
                </div>
              </div>
              <div className="dp-media">
                <img
                  src={opt('https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246188/Beingsevak/images/opt/a4.webp')}
                  alt="Volunteers unloading Annapurna ration kits"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="dp-projects" id="projects">
          <div className="dp-shell">
            <header className="dp-head">
              <h2>Our projects</h2>
              <p>Choose a mission to see what it funds and donate directly.</p>
            </header>

            <div className="dp-tabs" role="tablist" aria-label="Choose a mission">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`dp-tab${activeTab === tab.id ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="dp-panel-head">
              <h3>{active.title}</h3>
              <p>{active.desc}</p>
            </div>

            <iframe
              key={active.id}
              src={active.src}
              className="donation-frame"
              scrolling="no"
              title={active.title}
            />
          </div>
        </section>

        <div className="dp-shell">
          <BankDetails />
          <section className="dp-tax">
            <p>
              Get <b>50% exemption</b> on your donation under <b>Section 80G of the Income Tax Act,
              1961</b>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
