import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LEADERS = [
  { name: 'Priyank Shah', role: 'Founder & Chairperson', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246282/Beingsevak/images/priyank-shah.webp' },
  { name: 'Shweta Shah', role: 'President', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246306/Beingsevak/images/swethashah.webp' },
  { name: 'Vaishali Sawant', role: 'Treasurer', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246316/Beingsevak/images/vaishalisawant.webp' },
];

const CORE_TEAM = [
  { name: 'Mahendra Pal', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246163/Beingsevak/images/Mahendrapal.webp' },
  { name: 'Ashutosh Pawar', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246086/Beingsevak/images/ashutoshpawar.webp' },
  { name: 'Sakshi Singh', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246291/Beingsevak/images/SakshiSingh.webp' },
  { name: 'Jatin Nirmal', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246155/Beingsevak/images/jatinnirmal.webp' },
  { name: 'Mahima Redkar', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246314/Beingsevak/images/v1.webp' },
];

const VALUES = [
  {
    icon: 'fa-users',
    title: 'Visionary Leadership',
    text: 'Guided by experienced trustees with decades of social welfare expertise.',
  },
  {
    icon: 'fa-handshake',
    title: 'Integrity',
    text: 'Transparent governance and ethical practices in all our operations.',
  },
  {
    icon: 'fa-lightbulb',
    title: 'Innovation',
    text: 'Modern approaches to age-old social challenges for maximum impact.',
  },
  {
    icon: 'fa-heart',
    title: 'Dedication',
    text: 'A passionate team committed to uplifting communities across India.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Under the leadership of Priyank Shah and Shweta Shah, BSCT has grown into a trusted organization serving thousands across India.',
    name: 'Rahul Verma',
    role: 'NGO Partner',
  },
  {
    quote:
      "The management team's transparency and dedication inspire confidence in every donor and volunteer.",
    name: 'Dr. Meera Kulkarni',
    role: 'Social Worker',
  },
  {
    quote:
      'What sets BSCT apart is the genuine compassion its leaders bring to every initiative.',
    name: 'Vikram Joshi',
    role: 'Corporate Sponsor',
  },
];

const Management = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const ctx = gsap.context(() => {
      /* ---------- HERO INTRO ---------- */
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.mgt-hero h1', { y: 38, autoAlpha: 0, duration: 0.85 })
        .from('.mgt-hero-desc', { y: 24, autoAlpha: 0, duration: 0.7 }, '-=0.5');

      /* Floating background orbs */
      gsap.to('.mgt-orb-a', {
        x: 26,
        y: 20,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.mgt-orb-b', {
        x: -20,
        y: -24,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      /* ---------- FOUNDER ---------- */
      gsap.from('.mgt-founder-content > *, .mgt-founder-body > *', {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mgt-founder', start: 'top 78%', once: true },
      });
      /* Cards carry a CSS hover transition; pause it while GSAP moves them,
         then hand the element back to CSS so hover stays smooth. */
      const revealCards = (selector, vars) => {
        const targets = gsap.utils.toArray(selector);
        if (!targets.length) return;
        gsap.set(targets, { transition: 'none' });
        gsap.from(targets, {
          ...vars,
          clearProps: 'transform',
          onComplete: () => gsap.set(targets, { clearProps: 'transition' }),
        });
      };

      /* ---------- SECTION HEADINGS ---------- */
      gsap.utils.toArray('.mgt-section-head').forEach((head) => {
        gsap.from(head.children, {
          y: 26,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: head, start: 'top 85%', once: true },
        });
      });

      /* ---------- TEAM ---------- */
      revealCards('.mgt-lead-card', {
        y: 56,
        autoAlpha: 0,
        scale: 0.97,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mgt-lead-grid', start: 'top 85%', once: true },
      });
      revealCards('.mgt-core', {
        y: 26,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mgt-core-grid', start: 'top 90%', once: true },
      });

      /* ---------- VALUES ---------- */
      revealCards('.mgt-value', {
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mgt-values-grid', start: 'top 88%', once: true },
      });

      /* ---------- TESTIMONIALS ---------- */
      revealCards('.mgt-quote', {
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mgt-quotes-grid', start: 'top 88%', once: true },
      });
    }, root);

    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <style>{`
        .mgt-page{background:#fff;color:#0f1c2e;font-family:'Figtree', 'Open Sans',sans-serif;overflow-x:hidden}
        .mgt-page *,.mgt-page *::before,.mgt-page *::after{box-sizing:border-box}
        .mgt-page h1,.mgt-page h2,.mgt-page h3,.mgt-page p,.mgt-page blockquote,.mgt-page figure{margin:0}
        .mgt-page img{max-width:100%}

        /* ---------- HERO ---------- */
        .mgt-hero{position:relative;overflow:hidden;padding:clamp(72px,9vw,118px) 20px clamp(58px,7vw,86px);text-align:center;color:#fff;background:radial-gradient(820px 400px at 12% 4%,rgba(0,163,218,.30),transparent 62%),radial-gradient(660px 380px at 92% 96%,rgba(212,175,55,.16),transparent 64%),linear-gradient(140deg,#041a33 0%,#062c52 52%,#0a4b7d 100%)}
        .mgt-hero::after{content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.16) 1px,transparent 1px);background-size:22px 22px;opacity:.22;pointer-events:none}
        .mgt-hero > *{position:relative;z-index:1}
        .mgt-orb{position:absolute;border-radius:50%;filter:blur(64px);pointer-events:none;z-index:0}
        .mgt-orb-a{width:340px;height:340px;top:-130px;left:-90px;background:#00a3da;opacity:.45}
        .mgt-orb-b{width:280px;height:280px;right:-80px;bottom:-140px;background:#d4af37;opacity:.22}
        .mgt-hero-inner{max-width:760px;margin:0 auto}
        .mgt-eyebrow{display:inline-flex;align-items:center;gap:9px;padding:9px 16px 9px 13px;border-radius:999px;font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;line-height:1;background:rgba(0,163,218,.09);color:#007c9f}
        .mgt-hero .mgt-eyebrow{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);color:#cdeefb;backdrop-filter:blur(8px)}
        .mgt-dot{width:7px;height:7px;border-radius:50%;background:#00a3da;box-shadow:0 0 0 4px rgba(0,163,218,.18);flex:0 0 auto}
        .mgt-hero .mgt-dot{background:#57cdf1;box-shadow:0 0 0 4px rgba(87,205,241,.22)}
        .mgt-hero h1{margin:20px 0 0;font-family:'Montserrat',sans-serif;font-size:clamp(34px,5vw,58px);font-weight:800;letter-spacing:-.02em;line-height:1.05;color:#fff}
        .mgt-hero h1 span{color:#5bd0f3}
        .mgt-page .mgt-hero-desc{max-width:600px;margin:18px auto 0;font-size:16px;line-height:1.8;text-align:center;color:rgba(226,240,250,.8)}

        /* ---------- HEADINGS ---------- */
        .mgt-section-head{max-width:720px;margin:0 auto clamp(34px,4vw,52px);padding:0 20px;text-align:center}
        .mgt-section-head h2{margin:16px 0 12px;font-family:'Montserrat',sans-serif;font-size:clamp(28px,3.6vw,42px);font-weight:800;letter-spacing:-.02em;line-height:1.12;color:#03163e}
        .mgt-section-head h2 span{color:#00a3da}
        .mgt-section-head p{max-width:560px;margin:0 auto;font-size:15.5px;line-height:1.75;text-align:center;color:#5f7183}

        /* ---------- FOUNDER ---------- */
        .mgt-founder{padding:clamp(48px,5vw,76px) 20px clamp(16px,2vw,28px)}
        .mgt-founder-inner{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr);gap:clamp(32px,5vw,68px);align-items:start}
        .mgt-founder-eyebrow{display:inline-flex;align-items:center;gap:9px;padding:8px 14px 8px 12px;border-radius:999px;background:rgba(0,163,218,.09);font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;color:#007c9f}
        .mgt-founder-content h2{margin:16px 0 6px;font-family:'Montserrat',sans-serif;font-size:clamp(30px,3.6vw,44px);font-weight:800;letter-spacing:-.02em;line-height:1.1;color:#03163e}
        .mgt-page .mgt-founder-role{margin:0 0 24px;font-family:'Montserrat',sans-serif;font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#00a3da}
        .mgt-founder-quote{margin:0;padding:22px 24px;border-left:3px solid #00a3da;border-radius:0 16px 16px 0;background:linear-gradient(135deg,#f4fafd,#eef8fc);font-size:16px;line-height:1.75;color:#0f2c4a}
        .mgt-founder-body{display:flex;flex-direction:column;gap:16px;padding-top:8px}
        .mgt-founder-body p{font-size:15.5px;line-height:1.9;text-align:left;color:#5b6b7b;margin:0}
        .mgt-founder-body p:first-child{font-size:16.5px;line-height:1.85;color:#1c3a56;font-weight:500}
        .mgt-founder-body p + p{padding-top:16px;border-top:1px solid #e8f0f5}

        /* ---------- TEAM ---------- */
        .mgt-team{padding:clamp(28px,3.5vw,48px) 20px clamp(28px,3.5vw,44px);background:linear-gradient(180deg,#f5fafd 0%,#ffffff 100%)}
        .mgt-team-inner{max-width:1180px;margin:0 auto}
        .mgt-lead-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;max-width:980px;margin:0 auto}
        .mgt-lead-card{position:relative;overflow:hidden;border-radius:24px;aspect-ratio:4 / 4.6;background:#eaf4f9;box-shadow:0 24px 48px -34px rgba(3,22,62,.55);transition:transform .4s cubic-bezier(.22,1,.36,1),box-shadow .4s ease}
        .mgt-lead-card:hover{transform:translateY(-6px);box-shadow:0 32px 58px -30px rgba(3,22,62,.5)}
        .mgt-lead-card.is-empty{background:linear-gradient(145deg,#f4fafd,#e6f2f9);box-shadow:inset 0 0 0 1px rgba(0,163,218,.14),0 24px 48px -34px rgba(3,22,62,.35);cursor:default}
        .mgt-lead-card.is-empty::after{display:none}
        .mgt-lead-card.is-empty:hover{box-shadow:inset 0 0 0 1px rgba(0,163,218,.22),0 32px 58px -30px rgba(3,22,62,.4)}
        .mgt-lead-card.is-empty .mgt-lead-info p{color:#007c9f}
        .mgt-lead-card img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .7s cubic-bezier(.22,1,.36,1)}
        .mgt-lead-card:hover img{transform:scale(1.05)}
        .mgt-lead-card::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(3,22,62,0) 46%,rgba(3,22,62,.42) 70%,rgba(3,22,62,.9) 100%)}
        .mgt-lead-info{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:22px}
        .mgt-lead-info h3{font-family:'Montserrat',sans-serif;font-size:19px;font-weight:800;letter-spacing:-.01em;line-height:1.25;color:#fff;text-shadow:0 2px 12px rgba(0,20,40,.35)}
        .mgt-lead-info p{display:flex;align-items:center;gap:9px;margin-top:6px;font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8fe1fb}
        .mgt-lead-info p::before{content:'';width:18px;height:2px;border-radius:2px;background:#00a3da;flex:0 0 auto}
        .mgt-core-label{display:flex;align-items:center;gap:16px;max-width:1040px;margin:48px auto 22px}
        .mgt-core-label::before,.mgt-core-label::after{content:'';height:1px;flex:1;background:linear-gradient(90deg,transparent,#dbe8f0,transparent)}
        .mgt-core-label span{font-family:'Montserrat',sans-serif;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#82919f;white-space:nowrap}
        .mgt-core-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;max-width:1040px;margin:0 auto}
        .mgt-core{flex:0 0 calc((100% - 32px) / 3);min-width:0;display:flex;align-items:center;gap:16px;padding:16px 20px;border:1px solid #e6eef4;border-radius:18px;background:#fff;box-shadow:0 14px 30px -30px rgba(3,22,62,.55);transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
        .mgt-core:hover{transform:translateY(-3px);border-color:rgba(0,163,218,.4);box-shadow:0 22px 40px -30px rgba(3,22,62,.5)}
        .mgt-core img{flex:0 0 72px;width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:top center;background:#eaf4f9;border:2px solid rgba(0,163,218,.22)}
        .mgt-core h3{font-family:'Montserrat',sans-serif;font-size:17px;font-weight:700;line-height:1.3;color:#03163e}
        .mgt-core p{margin-top:4px;font-size:11px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#8a99a7}

        /* ---------- VALUES ---------- */
        .mgt-values{padding:clamp(28px,3.5vw,44px) 20px;background:#fff}
        .mgt-values-inner{max-width:1180px;margin:0 auto}
        .mgt-values-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
        .mgt-value{position:relative;overflow:hidden;padding:28px 24px;border:1px solid #e8f0f5;border-radius:20px;background:#f8fbfd;transition:transform .35s ease,box-shadow .35s ease,background .35s ease}
        .mgt-value::before{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#00a3da,#5bd0f3);transform:scaleX(0);transform-origin:left;transition:transform .4s ease}
        .mgt-value:hover::before{transform:scaleX(1)}
        .mgt-value:hover{transform:translateY(-5px);background:#fff;box-shadow:0 24px 44px -34px rgba(3,22,62,.5)}
        .mgt-value-icon{display:grid;place-items:center;width:46px;height:46px;margin-bottom:18px;border-radius:13px;background:rgba(0,163,218,.1);color:#00a3da;font-size:18px}
        .mgt-value h3{margin-bottom:8px;font-family:'Montserrat',sans-serif;font-size:16px;font-weight:800;color:#03163e}
        .mgt-value p{font-size:13.5px;line-height:1.7;color:#5f7183}

        /* ---------- TESTIMONIALS ---------- */
        .mgt-quotes{padding:clamp(28px,3.5vw,44px) 20px clamp(56px,7vw,96px);background:linear-gradient(180deg,#ffffff 0%,#f4fafd 100%)}
        .mgt-quotes-inner{max-width:1180px;margin:0 auto}
        .mgt-quotes-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
        .mgt-quote{display:flex;flex-direction:column;justify-content:space-between;gap:24px;padding:28px;border:1px solid #e6eef4;border-radius:22px;background:#fff;box-shadow:0 20px 44px -38px rgba(3,22,62,.55);transition:transform .35s ease,box-shadow .35s ease}
        .mgt-quote:hover{transform:translateY(-5px);box-shadow:0 28px 52px -34px rgba(3,22,62,.45)}
        .mgt-quote-mark{font-family:Georgia,serif;font-size:44px;line-height:.7;color:rgba(0,163,218,.28)}
        .mgt-quote p{margin-top:12px;font-size:14.5px;line-height:1.85;text-align:left;color:#516273}
        .mgt-quote footer{padding-top:16px;border-top:1px solid #e8f0f5}
        .mgt-quote strong{display:block;font-family:'Montserrat',sans-serif;font-size:14px;color:#03163e}
        .mgt-quote span{display:block;margin-top:4px;font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#00a3da}

        /* ---------- RESPONSIVE ---------- */
        @media (max-width:1024px){
          .mgt-founder-inner{grid-template-columns:minmax(0,1fr)}
          .mgt-core{flex-basis:calc((100% - 16px) / 2)}
          .mgt-values-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
          .mgt-quotes-grid{grid-template-columns:1fr;max-width:640px;margin:0 auto}
        }
        @media (max-width:860px){
          .mgt-founder-inner{max-width:620px}
          .mgt-lead-info{padding:16px}
          .mgt-lead-info h3{font-size:16px}
          .mgt-lead-info p{font-size:9.5px;gap:7px}
          .mgt-lead-info p::before{width:14px}
        }
        @media (max-width:700px){
          .mgt-lead-grid{grid-template-columns:1fr;max-width:520px;gap:12px}
          .mgt-lead-card{display:flex;align-items:center;gap:14px;aspect-ratio:auto;padding:12px;border:1px solid #e6eef4;border-radius:18px;background:#fff;box-shadow:0 14px 30px -30px rgba(3,22,62,.55)}
          .mgt-lead-card.is-empty{min-height:88px}
          .mgt-lead-card::after{display:none}
          .mgt-lead-card img{flex:0 0 64px;width:64px;height:64px;border-radius:50%;border:2px solid rgba(0,163,218,.25)}
          .mgt-lead-info{position:static;padding:0}
          .mgt-lead-info h3{font-size:15px;color:#03163e;text-shadow:none}
          .mgt-lead-info p{margin-top:3px;font-size:9.5px;color:#00a3da}
          .mgt-lead-info p::before{display:none}
          .mgt-core-label{margin-top:30px}
        }
        @media (max-width:560px){
          .mgt-hero{padding:64px 18px 54px}
          .mgt-hero-desc{font-size:14.5px}
          .mgt-core-grid{max-width:520px}
          .mgt-core{flex-basis:100%}
          .mgt-values-grid{grid-template-columns:1fr}
          .mgt-quote{padding:24px}
        }
      `}</style>

      <div className="mgt-page" ref={root}>
        <section className="mgt-hero">
          <span className="mgt-orb mgt-orb-a" aria-hidden="true" />
          <span className="mgt-orb mgt-orb-b" aria-hidden="true" />
          <div className="mgt-hero-inner">
            <h1>
              Our <span>Management</span>
            </h1>
            <p className="mgt-hero-desc">
              The trustees and core team who guide Being Sevak Charitable Trust
              with compassion, accountability and a shared purpose of service.
            </p>
          </div>
        </section>

        <section className="mgt-founder" aria-labelledby="mgt-founder-name">
          <div className="mgt-founder-inner">
            <div className="mgt-founder-content">
              <span className="mgt-founder-eyebrow">
                <span className="mgt-dot" aria-hidden="true" />
                Founder &amp; Chairperson
              </span>
              <h2 id="mgt-founder-name">Priyank Shah</h2>
              <p className="mgt-founder-role">Being Sevak Charitable Trust</p>
              <blockquote className="mgt-founder-quote">
                Our mission is to serve humanity with compassion, dignity, and purpose,
                ensuring that no individual is left behind.
              </blockquote>
            </div>
            <div className="mgt-founder-body">
              <p>
                Being Sevak Charitable Trust is driven by a vision of creating meaningful
                social impact through healthcare, education, environmental sustainability,
                women empowerment, and community welfare initiatives across India.
              </p>
              <p>
                Guided by compassion and social responsibility, we envision an inclusive
                future where every individual can thrive with dignity, equal opportunities,
                and access to essential resources.
              </p>
              <p>
                Through impactful projects in healthcare, education, women empowerment,
                environmental conservation, and humanitarian assistance, our trust continues
                to drive meaningful change and inspire communities nationwide.
              </p>
            </div>
          </div>
        </section>

        <section className="mgt-team" aria-labelledby="mgt-team-title">
          <div className="mgt-team-inner">
            <header className="mgt-section-head">
              <h2 id="mgt-team-title">
                Management <span>Team</span>
              </h2>
              <p>
                Meet the dedicated leaders of Being Sevak Charitable Trust who are
                passionately working towards social welfare, empowerment, and inclusive
                growth for society.
              </p>
            </header>

            <div className="mgt-lead-grid">
              {LEADERS.map((leader, index) => {
                const isEmpty = !leader.name && !leader.image;
                return (
                  <article
                    className={`mgt-lead-card${isEmpty ? ' is-empty' : ''}`}
                    key={leader.name || `empty-${index}`}
                    aria-hidden={isEmpty || undefined}
                  >
                    {leader.image && (
                      <img
                        src={leader.image}
                        alt={`${leader.name}, ${leader.role}`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {(!isEmpty || leader.role) && (
                      <div className="mgt-lead-info">
                        {leader.name && <h3>{leader.name}</h3>}
                        {leader.role && <p>{leader.role}</p>}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="mgt-core-label">
              <span>Core Team</span>
            </div>

            <div className="mgt-core-grid">
              {CORE_TEAM.map((member) => (
                <article className="mgt-core" key={member.name}>
                  <img
                    src={member.image}
                    alt={`${member.name}, Core Team Member`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3>{member.name}</h3>
                    <p>Core Team Member</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mgt-values" aria-labelledby="mgt-values-title">
          <div className="mgt-values-inner">
            <header className="mgt-section-head">
              <h2 id="mgt-values-title">
                Meet Our <span>Guiding Force</span>
              </h2>
            </header>

            <div className="mgt-values-grid">
              {VALUES.map((value) => (
                <article className="mgt-value" key={value.title}>
                  <div className="mgt-value-icon">
                    <i className={`fas ${value.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mgt-quotes" aria-labelledby="mgt-quotes-title">
          <div className="mgt-quotes-inner">
            <header className="mgt-section-head">
              <h2 id="mgt-quotes-title">
                What Partners <span>Say</span>
              </h2>
            </header>

            <div className="mgt-quotes-grid">
              {TESTIMONIALS.map((item) => (
                <figure className="mgt-quote" key={item.name}>
                  <div>
                    <div className="mgt-quote-mark" aria-hidden="true">&ldquo;</div>
                    <blockquote>
                      <p>{item.quote}</p>
                    </blockquote>
                  </div>
                  <footer>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </footer>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Management;
