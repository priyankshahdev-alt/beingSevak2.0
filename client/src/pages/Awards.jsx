import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const AWARDS = [
  { name: 'IIIA Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246152/Beingsevak/images/IIIA-AWARD.webp' },
  { name: 'Rashtra Seva Samman', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246256/Beingsevak/images/opt/RO1.webp' },
  { name: 'Being Sevak Charitable Trust', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246256/Beingsevak/images/opt/RO2.webp' },
  { name: 'Covid Warrior', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246114/Beingsevak/images/COVID-WARRIOR.webp' },
  { name: 'Business Award 2023', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246107/Beingsevak/images/BUSINESS-AWARD-2023.webp' },
  { name: 'Achievement Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246072/Beingsevak/images/ACHIEVEMENT-AWARD.webp' },
  { name: 'Sevak Star Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246293/Beingsevak/images/SEVAK-STAR-AWARD.webp' },
  { name: 'Popular Civilian Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246281/Beingsevak/images/POPULAR-CIVILIAN-AWARD.webp' },
  { name: 'Dada Saheb', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246114/Beingsevak/images/DADA-SAHEB.webp' },
  { name: 'Pride of India Icon Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246282/Beingsevak/images/PRIDE-OF-INDIA-ICON-AWARD.webp' },
  { name: 'Business Award 2023', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246107/Beingsevak/images/BUSINESS-AWARD-2023-1.webp' },
  { name: 'Mahatma Gandhi Ratna Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246162/Beingsevak/images/MAHATMA-GANDHI-RATNA-AWARD.webp' },
  {
    name: 'Chhatrapati Shivaji Maharaj Gaurav Award 2021',
    src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246113/Beingsevak/images/CHHATRAPATI-SHIVAJI-MAHARAJ-GAURAV-AWARD-2021.webp',
  },
  { name: 'Borivali Blood Centre Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246103/Beingsevak/images/BORIVALI-BLOOD-CENTRE-AWARD.webp' },
  { name: 'Maratha Life Foundation Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246164/Beingsevak/images/MARATHA-LIFE-FOUNDATION-AWARD.webp' },
  { name: 'Guru Bharat Bharti Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246139/Beingsevak/images/GURU-BHARAT-BHARTI-AWARD.webp' },
  { name: 'Pride Awards', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246253/Beingsevak/images/opt/PRIDE-AWARDS.webp' },
  { name: 'Social Worker and Trustee', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246267/Beingsevak/images/opt/SOCIAL-WORKER-AND-TRUSTEE.webp' },
  { name: 'Tasveer Welfare Foundation', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246268/Beingsevak/images/opt/TASVEER-WELFARE-FOUNDATION.webp' },
  { name: 'Bharat Business Award', src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246102/Beingsevak/images/BHARAT-BUSINESS-AWARD.webp' },
];

const LETTERS = [
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246076/Beingsevak/images/appre1.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246076/Beingsevak/images/appre2.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246077/Beingsevak/images/appre3.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246077/Beingsevak/images/appre4.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246078/Beingsevak/images/appre5.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246078/Beingsevak/images/appre6.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246078/Beingsevak/images/appre7.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246078/Beingsevak/images/appre8.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246079/Beingsevak/images/appre9.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246247/Beingsevak/images/opt/MO2.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246250/Beingsevak/images/opt/O1.webp',
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246194/Beingsevak/images/opt/appre11.webp',
];

const HONORS = [
  {
    icon: 'fas fa-trophy',
    title: 'National Recognition',
    text: 'Honored with prestigious awards including the Dada Saheb Phalke Award and Mahatma Gandhi Ratna.',
  },
  {
    icon: 'fas fa-star',
    title: 'Excellence',
    text: 'Recognised for outstanding contribution to social welfare and community development.',
  },
  {
    icon: 'fas fa-medal',
    title: 'World Records',
    text: 'Harvard World Record and multiple national accolades for humanitarian work.',
  },
  {
    icon: 'fas fa-award',
    title: 'Industry Honour',
    text: 'IIIA Award, Business Award 2023, and numerous other prestigious recognitions.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      "BSCT's award-winning work in education and nourishment sets a benchmark for NGOs across India.",
    name: 'Dr. Amit Sharma',
    role: 'Award Committee Member',
  },
  {
    quote:
      'Their Harvard World Record is a testament to the scale and quality of their social impact.',
    name: 'Prof. Sunita Reddy',
    role: 'Academic & Researcher',
  },
  {
    quote:
      "Being Sevak's achievements inspire other organizations to strive for excellence in social service.",
    name: 'Rajiv Kapoor',
    role: 'Philanthropist',
  },
];

const Awards = () => {
  const [lightbox, setLightbox] = useState(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const els = document.querySelectorAll('.awd-reveal');
    if (!els.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  return (
    <>
      <style>{`
        .awd-page{--awd-navy:#03163e;--awd-cyan:#00a3da;--awd-gold:#d4af37;--awd-ink:#0f1c2e;--awd-muted:#5f7183;background:#fff;color:var(--awd-ink);font-family:'Figtree', 'Open Sans',sans-serif;overflow-x:hidden}
        .awd-page *,.awd-page *::before,.awd-page *::after{box-sizing:border-box}
        .awd-page h1,.awd-page h2,.awd-page h3,.awd-page p,.awd-page figure,.awd-page blockquote{margin:0}
        .awd-page p{text-align:left}
        .awd-page img{max-width:100%}

        /* ---------- TOP STRIP ---------- */
        .awd-strip{display:flex;align-items:center;justify-content:center;min-height:64px;margin-top:20px;padding:16px 20px;text-align:center;background:linear-gradient(90deg,#009bd4 0%,#0285c3 25%,#046fb1 50%,#074d97 75%,#083d8b 100%)}
        .awd-strip span{font-family:'Montserrat',sans-serif;font-size:18px;font-weight:700;letter-spacing:.02em;text-transform:none;color:#fff}

        /* ---------- HERO ---------- */
        .awd-hero{position:relative;overflow:hidden;padding:clamp(60px,7.5vw,98px) 20px;color:#03163e;background:#ffffff;border-bottom:1px solid #eef4f8}
        .awd-hero-inner{position:relative;z-index:1;max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(36px,5vw,72px);align-items:center}
        .awd-eyebrow{display:inline-flex;align-items:center;gap:9px;padding:9px 16px 9px 13px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;background:rgba(0,163,218,.09);color:#007c9f}
        .awd-eyebrow-light{background:rgba(0,163,218,.09);border:1px solid rgba(0,163,218,.2);color:#007c9f}
        .awd-dot{width:7px;height:7px;border-radius:50%;background:#00a3da;box-shadow:0 0 0 4px rgba(0,163,218,.18);flex:0 0 auto}
        .awd-hero h1{margin-top:20px;font-family:'Montserrat',sans-serif;font-size:clamp(34px,4.6vw,56px);font-weight:800;letter-spacing:-.02em;line-height:1.05;color:#03163e}
        .awd-hero h1 span{color:#00a3da}
        .awd-hero-copy p{max-width:520px;margin-top:18px;font-size:16px;line-height:1.8;color:#5f7183;text-align:left}
        .awd-hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
        .awd-btn{display:inline-flex;align-items:center;gap:10px;padding:14px 26px;border-radius:10px;background:linear-gradient(135deg,#00a3da,#0079c2);color:#fff;font-size:14.5px;font-weight:600;line-height:1;text-decoration:none;box-shadow:0 16px 30px -16px rgba(0,163,218,.85);transition:transform .22s ease,filter .22s ease,background-color .22s ease}
        .awd-btn:hover{transform:translateY(-2px);filter:brightness(1.06)}
        .awd-btn i{font-size:13px;transition:transform .22s ease}
        .awd-btn:hover i{transform:translateX(3px)}
        .awd-btn-ghost{background:#ffffff;border:1px solid rgba(3,22,62,.16);color:#03163e;box-shadow:0 12px 24px -20px rgba(3,22,62,.5)}
        .awd-btn-ghost:hover{background:#f4f9fc}
        .awd-hero-media{position:relative;justify-self:center;width:min(100%,430px)}
        .awd-hero-media img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:26px;border:1px solid #e6eef4;box-shadow:0 34px 64px -34px rgba(3,22,62,.45)}
        .awd-float{position:absolute;display:flex;flex-direction:column;gap:3px;padding:12px 18px;border-radius:14px;background:#ffffff;border:1px solid #e6eef4;color:#03163e;box-shadow:0 18px 34px -18px rgba(3,22,62,.4);backdrop-filter:blur(10px)}
        .awd-float strong{font-family:'Montserrat',sans-serif;font-size:22px;font-weight:800;line-height:1;color:#00a3da}
        .awd-float span{font-size:10px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#6b7f93}
        .awd-float-a{top:18px;left:-18px}
        .awd-float-b{bottom:20px;right:-18px}

        /* ---------- SECTION HEADS ---------- */
        .awd-section-head{max-width:720px;margin:0 auto clamp(30px,4vw,46px);text-align:center}
        .awd-section-head h2{margin:14px 0 12px;font-family:'Montserrat',sans-serif;font-size:clamp(28px,3.6vw,42px);font-weight:800;letter-spacing:-.02em;line-height:1.12;color:#03163e}
        .awd-section-head h2 span{color:#00a3da}
        .awd-section-head p{max-width:560px;margin:0 auto;font-size:15px;line-height:1.75;text-align:center;color:#5f7183}

        /* ---------- AWARDS ---------- */
        .awd-awards{padding:clamp(56px,7vw,92px) 20px;background:linear-gradient(180deg,#f5fafd 0%,#ffffff 100%);scroll-margin-top:80px}
        .awd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1180px;margin:0 auto}
        .awd-card{display:flex;flex-direction:column;padding:10px 10px 0;border:1px solid #e6eef4;border-radius:18px;background:#fff;font:inherit;text-align:left;cursor:pointer;overflow:hidden;box-shadow:0 18px 36px -34px rgba(3,22,62,.5);transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
        .awd-card:hover{transform:translateY(-5px);border-color:rgba(0,163,218,.42);box-shadow:0 26px 48px -30px rgba(3,22,62,.45)}
        .awd-card:focus-visible{outline:3px solid #00a3da;outline-offset:3px}
        .awd-card-media{display:block;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#f4f9fc}
        .awd-card-media img{display:block;width:100%;height:100%;object-fit:contain;padding:10px;transition:transform .5s cubic-bezier(.22,1,.36,1)}
        .awd-card:hover .awd-card-media img{transform:scale(1.04)}
        .awd-card-body{display:flex;align-items:flex-start;gap:9px;padding:13px 6px 15px}
        .awd-card-body i{margin-top:2px;font-size:12px;color:#00a3da;flex:0 0 auto}
        .awd-card-body span{font-family:'Montserrat',sans-serif;font-size:12.5px;font-weight:700;line-height:1.35;color:#03163e}

        /* ---------- LETTERS ---------- */
        .awd-letters{padding:clamp(56px,7vw,92px) 20px;background:#fff}
        .awd-letter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1180px;margin:0 auto}
        .awd-letter{position:relative;display:block;padding:0;border:1px solid #e6eef4;border-radius:16px;background:#fff;cursor:pointer;overflow:hidden;aspect-ratio:1 / 1.14;box-shadow:0 18px 36px -34px rgba(3,22,62,.5);transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
        .awd-letter:hover{transform:translateY(-5px);border-color:rgba(0,163,218,.42);box-shadow:0 26px 48px -30px rgba(3,22,62,.45)}
        .awd-letter:focus-visible{outline:3px solid #00a3da;outline-offset:3px}
        .awd-letter img{display:block;width:100%;height:100%;object-fit:contain;padding:8px;background:#fbfdfe;transition:transform .5s cubic-bezier(.22,1,.36,1)}
        .awd-letter:hover img{transform:scale(1.03)}
        .awd-letter-tag{position:absolute;left:10px;bottom:10px;padding:5px 10px;border-radius:999px;background:rgba(3,22,62,.86);color:#fff;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;backdrop-filter:blur(6px)}

        /* ---------- HONORS ---------- */
        .awd-honors{padding:clamp(56px,7vw,92px) 20px;background:linear-gradient(180deg,#f5fafd 0%,#ffffff 100%)}
        .awd-honor-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1180px;margin:0 auto}
        .awd-honor{position:relative;padding:26px 22px;border:1px solid #e8f0f5;border-radius:20px;background:#fff;overflow:hidden;transition:transform .35s ease,box-shadow .35s ease}
        .awd-honor::before{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#00a3da,#5bd0f3);transform:scaleX(0);transform-origin:left;transition:transform .4s ease}
        .awd-honor:hover::before{transform:scaleX(1)}
        .awd-honor:hover{transform:translateY(-5px);box-shadow:0 24px 44px -34px rgba(3,22,62,.5)}
        .awd-honor-icon{display:grid;place-items:center;width:46px;height:46px;margin-bottom:16px;border-radius:13px;background:rgba(0,163,218,.1);color:#00a3da;font-size:18px}
        .awd-honor h3{margin-bottom:8px;font-family:'Montserrat',sans-serif;font-size:16px;font-weight:800;color:#03163e}
        .awd-honor p{font-size:13.5px;line-height:1.7;color:#5f7183}

        /* ---------- TESTIMONIALS ---------- */
        .awd-quotes{padding:clamp(56px,7vw,92px) 20px;background:#fff}
        .awd-quote-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;max-width:1180px;margin:0 auto}
        .awd-quote{display:flex;flex-direction:column;justify-content:space-between;gap:22px;padding:26px;border:1px solid #e6eef4;border-radius:20px;background:#fff;box-shadow:0 20px 44px -38px rgba(3,22,62,.55);transition:transform .35s ease,box-shadow .35s ease}
        .awd-quote:hover{transform:translateY(-5px);box-shadow:0 28px 52px -34px rgba(3,22,62,.45)}
        .awd-quote-mark{font-family:Georgia,serif;font-size:38px;line-height:.7;color:rgba(0,163,218,.28)}
        .awd-quote p{margin-top:12px;font-size:14.5px;line-height:1.8;text-align:left;color:#516273}
        .awd-quote footer{padding-top:14px;border-top:1px solid #e8f0f5}
        .awd-quote strong{display:block;font-family:'Montserrat',sans-serif;font-size:14px;color:#03163e}
        .awd-quote span{display:block;margin-top:3px;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#00a3da}

        /* ---------- CTA ---------- */
        .awd-cta{padding:0 20px clamp(52px,7vw,88px);background:#fff}
        .awd-cta-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:28px;padding:clamp(26px,3.5vw,40px);border-radius:24px;background:radial-gradient(420px 220px at 95% 10%,rgba(0,163,218,.35),transparent 70%),linear-gradient(135deg,#041a33,#0a4b7d);color:#fff}
        .awd-cta h2{margin-bottom:8px;font-family:'Montserrat',sans-serif;font-size:clamp(22px,2.6vw,30px);font-weight:800;letter-spacing:-.01em;color:#fff}
        .awd-cta p{max-width:520px;font-size:14.5px;line-height:1.7;color:rgba(226,240,250,.78)}

        /* ---------- LIGHTBOX ---------- */
        .awd-lightbox{position:fixed;inset:0;z-index:1200;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(3,15,33,.88);backdrop-filter:blur(6px);animation:awdFade .2s ease}
        .awd-lightbox-inner{display:flex;flex-direction:column;gap:12px;max-width:min(860px,100%);max-height:88vh;padding:14px;border-radius:18px;background:#fff;box-shadow:0 40px 90px -30px rgba(0,0,0,.8)}
        .awd-lightbox-inner img{display:block;width:auto;height:auto;max-width:100%;max-height:70vh;margin:0 auto;object-fit:contain;border-radius:10px}
        .awd-lightbox-inner figcaption{font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;text-align:center;color:#03163e;padding:0 8px 4px}
        .awd-lightbox-close{position:fixed;top:18px;right:18px;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.38);background:rgba(255,255,255,.14);color:#fff;font-size:24px;line-height:1;cursor:pointer;transition:background-color .2s ease,transform .2s ease}
        .awd-lightbox-close:hover{background:rgba(255,255,255,.26);transform:scale(1.05)}
        .awd-lightbox-close:focus-visible{outline:3px solid #fff;outline-offset:3px}
        @keyframes awdFade{from{opacity:0}to{opacity:1}}

        /* ---------- REVEAL ---------- */
        @media (prefers-reduced-motion: no-preference){
          .awd-reveal{opacity:0;transform:translateY(24px);transition:opacity .65s ease,transform .65s cubic-bezier(.22,1,.36,1)}
          .awd-reveal.is-visible{opacity:1;transform:none}
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width:1080px){
          .awd-grid,.awd-letter-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
          .awd-honor-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
          .awd-quote-grid{grid-template-columns:1fr;max-width:640px;margin:0 auto}
        }
        @media (max-width:900px){
          .awd-hero{padding:clamp(54px,8vw,76px) 20px}
          .awd-hero-inner{grid-template-columns:1fr;gap:40px}
          .awd-hero-copy{text-align:center}
          .awd-hero-copy p{margin-left:auto;margin-right:auto;text-align:center}
          .awd-hero-actions{justify-content:center}
          .awd-hero-media{max-width:360px}
          .awd-float-a{left:-8px}
          .awd-float-b{right:-8px}
        }
        @media (max-width:760px){
          .awd-strip{min-height:54px;margin-top:14px;padding:13px 16px}
          .awd-strip span{font-size:16px;letter-spacing:.02em}
          .awd-grid,.awd-letter-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
          .awd-honor-grid{grid-template-columns:1fr}
          .awd-card-body span{font-size:11.5px}
          .awd-lightbox{padding:16px}
        }
        @media (max-width:520px){
          .awd-hero{padding:52px 18px}
          .awd-float{padding:10px 14px}
          .awd-float strong{font-size:19px}
          .awd-cta-inner{align-items:flex-start;flex-direction:column}
        }
        @media (max-width:767px){
          .awd-strip{background:#046fb1}
          .awd-btn{background:#00a3da}
          .awd-awards,.awd-honors{background:#f6fafc}
          .awd-honor::before{background:#00a3da}
          .awd-cta-inner{background:#062c52}
          .awd-hero-media img{aspect-ratio:4 / 3;object-fit:contain;background:#f4fafd}
        }
      `}</style>

      <div className="awd-page">
        <div className="awd-strip">
          <span>Awards &amp; Achievements</span>
        </div>

        <section className="awd-hero">
          <div className="awd-hero-inner">
            <div className="awd-hero-copy">
              <h1>
                Awards &amp; <span>Achievements</span>
              </h1>
              <p>
                Recognised nationally for outstanding contribution to social welfare, community
                development and humanitarian service across India.
              </p>
              <div className="awd-hero-actions">
                <a href="#achievements" className="awd-btn">
                  View all awards
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
                <Link to="/donate" className="awd-btn awd-btn-ghost">
                  Support our work
                </Link>
              </div>
            </div>

            <div className="awd-hero-media">
              <img
                src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246094/Beingsevak/images/awardsAchive.webp"
                alt="Awards and recognitions received by Being Sevak Charitable Trust"
              />
              <div className="awd-float awd-float-a">
                <strong>20</strong>
                <span>Awards</span>
              </div>
              <div className="awd-float awd-float-b">
                <strong>12</strong>
                <span>Letters</span>
              </div>
            </div>
          </div>
        </section>

        <section className="awd-awards" id="achievements" aria-labelledby="awd-awards-title">
          <div className="awd-section-head awd-reveal">
            <h2 id="awd-awards-title">
              Honours that <span>inspire us</span>
            </h2>
            <p>
              Twenty recognitions from national and civic bodies for service to communities across
              India. Select any award to see it up close.
            </p>
          </div>

          <div className="awd-grid">
            {AWARDS.map((award, index) => (
              <button
                type="button"
                className="awd-card awd-reveal"
                key={`${award.src}-${index}`}
                onClick={() => setLightbox(award)}
                aria-label={`View ${award.name}`}
              >
                <span className="awd-card-media">
                  <img src={award.src} alt={award.name} loading="lazy" decoding="async" />
                </span>
                <span className="awd-card-body">
                  <i className="fas fa-trophy" aria-hidden="true"></i>
                  <span>{award.name}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="awd-letters" aria-labelledby="awd-letters-title">
          <div className="awd-section-head awd-reveal">
            <h2 id="awd-letters-title">
              Appreciation <span>Letters</span>
            </h2>
            <p>
              Notes from partners, civic bodies and institutions acknowledging the work of Being
              Sevak Charitable Trust.
            </p>
          </div>

          <div className="awd-letter-grid">
            {LETTERS.map((src, index) => (
              <button
                type="button"
                className="awd-letter awd-reveal"
                key={src}
                onClick={() =>
                  setLightbox({
                    name: `Appreciation Letter ${index + 1}`,
                    src,
                  })
                }
                aria-label={`View appreciation letter ${index + 1}`}
              >
                <img
                  src={src}
                  alt={`Appreciation letter ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="awd-letter-tag">{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="awd-honors" aria-labelledby="awd-honors-title">
          <div className="awd-section-head awd-reveal">
            <h2 id="awd-honors-title">
              Recognition that <span>matters</span>
            </h2>
          </div>

          <div className="awd-honor-grid">
            {HONORS.map((honor) => (
              <article className="awd-honor awd-reveal" key={honor.title}>
                <span className="awd-honor-icon">
                  <i className={honor.icon} aria-hidden="true"></i>
                </span>
                <h3>{honor.title}</h3>
                <p>{honor.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="awd-quotes" aria-labelledby="awd-quotes-title">
          <div className="awd-section-head awd-reveal">
            <h2 id="awd-quotes-title">
              Recognised by <span>leaders</span>
            </h2>
          </div>

          <div className="awd-quote-grid">
            {TESTIMONIALS.map((item) => (
              <figure className="awd-quote awd-reveal" key={item.name}>
                <div>
                  <div className="awd-quote-mark" aria-hidden="true">
                    &ldquo;
                  </div>
                  <p>{item.quote}</p>
                </div>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </figure>
            ))}
          </div>
        </section>

        <section className="awd-cta">
          <div className="awd-cta-inner awd-reveal">
            <div>
              <h2>Help us earn the next one</h2>
              <p>
                Every award began with a meal served, a child educated or a family supported. Your
                contribution keeps that work going.
              </p>
            </div>
            <Link to="/donate" className="awd-btn">
              Donate now
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </section>
      </div>

      {lightbox && (
        <div
          className="awd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.name}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            ref={closeRef}
            className="awd-lightbox-close"
            aria-label="Close image"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
          <figure className="awd-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.name} />
            <figcaption>{lightbox.name}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
};

export default Awards;
