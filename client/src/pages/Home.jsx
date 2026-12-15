import { Link } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback } from 'react';
import CurvedCarousel from '../components/CurvedCarousel';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import TeamCarousel from '../components/TeamCarousel';
import Reveal from '../components/Reveal';
import { CalendlyCarousel } from '../components/ui/connected-carousel';
import { usePageData } from '../content/ContentProvider';
import { HOME_DEFAULTS } from '../content/homeDefaults';

const opt = (src) => {
  if (!src || /^(https?:|data:|\/api\/)/.test(src) || src.includes('/images/opt/')) return src;
  const clean = src.replace(/^\/?images\//, '');
  const base = clean.replace(/\.(png|jpe?g|webp|gif)$/i, '');
  return `/images/opt/${base}.webp`;
};

/* ------------------------------------------------------------------
   IMPACT STATS, odometer model
   ------------------------------------------------------------------ */

// Indian digit grouping: 20,000 / 4,500 / 3,00,000 / 10,00,000
const formatIndian = (n) => {
  const s = String(Math.abs(n));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  const groups = [];
  while (rest.length > 0) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  return groups.join(',') + ',' + last3;
};

// Odometer spin profile: the units wheel spins 3 turns, tens 2, hundreds 1,
// thousands and above land directly, an authentic odometer cascade
// (fast low wheel, slow high wheel).
const odoSpins = (placeIndex) => Math.max(0, 3 - placeIndex);

// Vertical digit strip: one digit per line, "0".."9" repeated (spins + 1) times.
const buildStrip = (spins) => {
  const cycle = '0\n1\n2\n3\n4\n5\n6\n7\n8\n9';
  const out = [];
  for (let i = 0; i <= spins; i++) out.push(cycle);
  return out.join('\n');
};

// Turns a number into an ordered list of wheels and comma separators.
// placeIndex counts from the RIGHT (0 = units).
const buildOdometer = (value) => {
  const grouped = formatIndian(value);
  const chars = grouped.split('');

  // Place index (from the right) for each digit character.
  const placeOf = new Array(chars.length);
  let place = 0;
  for (let i = chars.length - 1; i >= 0; i--) {
    if (chars[i] === ',') {
      placeOf[i] = -1;
    } else {
      placeOf[i] = place;
      place += 1;
    }
  }

  return chars.map((ch, i) => {
    if (ch === ',') {
      return { type: 'sep', key: `s${i}` };
    }
    const p = placeOf[i];
    const spins = odoSpins(p);
    const count = 10 * (spins + 1);
    const final = 10 * spins + Number(ch);
    return {
      type: 'wheel',
      key: `w${i}`,
      final,
      count,
      delay: p * 90,
      strip: buildStrip(spins),
    };
  });
};

const CAUSE_GROUPS = Array.from({ length: 8 }, (_, i) => i);

export default function Home() {
  const pageData = usePageData('home');
  const home = { ...HOME_DEFAULTS, ...(pageData || {}) };

  // Mobile menu


  // Quick Donate
  const [quickAmt, setQuickAmt] = useState(1000);

  const [activePreset, setActivePreset] = useState(1000);

  // Donation Basket
  const [basketOpen, setBasketOpen] = useState(false);
  const [cartQty, setCartQty] = useState({ annapurna: 0, vidhya: 0, aurat: 0, atma: 0, bezubaan: 0 });
  const [basketName, setBasketName] = useState('');
  const [basketPhone, setBasketPhone] = useState('');
  const [basketEmail, setBasketEmail] = useState('');
  const [showEmptyMsg, setShowEmptyMsg] = useState(false);
  const [basketPhoneErr, setBasketPhoneErr] = useState('');
  const [basketNameErr, setBasketNameErr] = useState('');
  const [basketEmailErr, setBasketEmailErr] = useState('');

  // Hero Slider
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = home.hero.slides.length || 1;

  // Impact Stories
  const [currentImpact, setCurrentImpact] = useState(0);
  const totalImpactSlides = home.stories.items.length || 1;

  // Latest Updates Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [currentMonthIdx, setCurrentMonthIdx] = useState(0);

  // Celebrity Notes
  const [activeNote, setActiveNote] = useState(0);

  // Featured Projects (tilted grid)

  



  // Impact Stats
  const impactRef = useRef(null);

  // Eye Health Programme counters
  const eyeSectionRef = useRef(null);

  // Month data for modal
  const monthData = home.latestUpdates.months.map((month) => ({
    ...month,
    img: month.img || month.image,
  }));

  const celebrityNotes = home.celebrityNotes.items;
  const activeCelebrity =
    celebrityNotes[activeNote] ||
    celebrityNotes[0] || { message: '', likes: '0', comments: '0' };



  // Hero Slider Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  // Impact Stories Auto Scroll (3 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImpact((prev) => (prev + 1) % totalImpactSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, [totalImpactSlides]);

  // Celebrity Notes, auto-advance
  useEffect(() => {
    if (!celebrityNotes.length) return undefined;
    const timer = setInterval(() => {
      setActiveNote((prev) => (prev + 1) % celebrityNotes.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [celebrityNotes.length]);

  // Impact Stats Animation with IntersectionObserver
  useEffect(() => {
    const root = impactRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Eye Health Programme, GSAP ScrollTrigger reveal + count-up
  const eyeStatsKey = JSON.stringify(home.eyeHealth.stats);
  useEffect(() => {
    const section = eyeSectionRef.current;
    if (!section) return;

    const els = Array.from(section.querySelectorAll('.eye-count'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      els.forEach((el) => {
        el.textContent = `${parseInt(el.dataset.count, 10) || 0}+`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.eye-stat', {
        scrollTrigger: { trigger: section, start: 'top 90%', once: true },
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        // Leave no inline transform behind, so the CSS hover pop still works.
        clearProps: 'opacity,transform',
      });

      els.forEach((el) => {
        const target = parseInt(el.dataset.count, 10) || 0;
        const counter = { value: 0 };

        el.textContent = '0+';

        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 98%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.floor(counter.value)}+`;
          },
          onComplete: () => {
            el.textContent = `${target}+`;
          },
        });
      });
    }, section);

    // Late-loading images/fonts shift layout; keep trigger points accurate.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [eyeStatsKey]);

  const handlePresetClick = (val) => {
    setQuickAmt(val);
    setActivePreset(val);
  };

  const handleQuickDonate = () => {
    setBasketOpen(true);
  };

  // Donation Basket logic
  const UNIT_PRICE = { annapurna: 1500, vidhya: 5000, aurat: 1000, atma: 19000, bezubaan: 5000 };
  const basketMissions = [
    { key: 'annapurna', icon: 'fa-wheat-awn', name: 'Mission Annapurna', desc: 'Dry Ration Kits & Mid-Day Meals for Visually Impaired & Underprivileged Individuals' },
    { key: 'vidhya', icon: 'fa-book-open', name: 'Mission Vidhya', desc: 'D.E.C - Digital Education Centre, Free digital education, Writing Pad & Stationery Kit Distribution' },
    { key: 'aurat', icon: 'fa-hand-holding-heart', name: 'Mission Aurat', desc: 'Sanitary Pad Distribution & Hygiene Kit Distribution for underprivileged women' },
    { key: 'atma', icon: 'fa-briefcase', name: 'Mission Atma Nirbhar', desc: 'Rozgaar Booth, Wheelchair & Tricycle Distribution, Sewing Machine & Flour Mill Distribution' },
    { key: 'bezubaan', icon: 'fa-paw', name: 'Mission Bezubaan', desc: 'Animal Feeding Center, Biscuit, Milk & Pedigree Distribution for stray animals' },
  ];
  const addMission = (key) => setCartQty(prev => ({ ...prev, [key]: 1 }));
  const removeMission = (key) => setCartQty(prev => ({ ...prev, [key]: 0 }));
  const changeQty = (key, delta) => setCartQty(prev => ({ ...prev, [key]: Math.max(1, prev[key] + delta) }));
  const basketTotal = Object.keys(cartQty).reduce((s, k) => s + cartQty[k] * UNIT_PRICE[k], 0);
  const proceedDonate = () => {
    if (basketTotal === 0) { setShowEmptyMsg(true); setTimeout(() => setShowEmptyMsg(false), 3000); return; }
    if (!basketName) { alert('Please enter your name.'); return; }
    if (!basketEmail) { alert('Please enter your email.'); return; }
    if (!basketPhone || basketPhone.length !== 10) { alert('Please enter a valid 10-digit phone number.'); return; }
    const items = Object.entries(cartQty).filter(([, q]) => q > 0).map(([k, q]) => k + 'x' + q).join(', ');
    const rzp = new window.Razorpay({
      key: 'rzp_live_StUN8QoR2STezo',
      amount: basketTotal * 100,
      currency: 'INR',
      name: 'Being Sevak Charitable Trust',
      description: 'Donation - ' + items,
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp',
      handler: function (response) {
        window.location.href = 'payment/success.html?payment_id=' + response.razorpay_payment_id + '&amount=' + basketTotal + '&name=' + encodeURIComponent(basketName);
      },
      prefill: { name: basketName, email: basketEmail, contact: '+91' + basketPhone },
      notes: { missions: items },
      theme: { color: '#315371' }
    });
    rzp.on('payment.failed', function (response) {
      window.location.href = 'payment/failure.html?error=' + encodeURIComponent(response.error.description);
    });
    rzp.open();
  };

  const handleGooglePay = () => {
    if (basketTotal === 0) { setShowEmptyMsg(true); setTimeout(() => setShowEmptyMsg(false), 3000); return; }
    if (!basketName) { alert('Please enter your name.'); return; }
    if (!basketEmail) { alert('Please enter your email.'); return; }
    if (!basketPhone || basketPhone.length !== 10) { alert('Please enter a valid 10-digit phone number.'); return; }
    const items = Object.entries(cartQty).filter(([, q]) => q > 0).map(([k, q]) => k + 'x' + q).join(', ');
    const rzp = new window.Razorpay({
      key: 'rzp_live_StUN8QoR2STezo',
      amount: basketTotal * 100,
      currency: 'INR',
      name: 'Being Sevak Charitable Trust',
      description: 'Donation - ' + items,
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp',
      handler: function (response) {
        window.location.href = 'payment/success.html?payment_id=' + response.razorpay_payment_id + '&amount=' + basketTotal + '&name=' + encodeURIComponent(basketName);
      },
      prefill: { name: basketName, email: basketEmail, contact: '+91' + basketPhone },
      notes: { missions: items },
      theme: { color: '#315371' },
      config: { display: { blocks: { upi: { instruments: [{ method: 'upi' }] } }, preferences: { show_default_blocks: true } } }
    });
    rzp.on('payment.failed', function (response) {
      window.location.href = 'payment/failure.html?error=' + encodeURIComponent(response.error.description);
    });
    rzp.open();
  };

  const handleBasketPhoneChange = (e) => {
    let val = e.target.value.replace(/[^0-9]/g, '');
    if (val.length > 10) {
      val = val.slice(0, 10);
      setBasketPhoneErr('Phone number must contain 10 digits.');
      setTimeout(() => setBasketPhoneErr(''), 2000);
      return;
    }
    setBasketPhone(val);
    setBasketPhoneErr('');
  };

  const handleBasketNameChange = (e) => {
    const val = e.target.value;
    if (/[^a-zA-Z\s]/.test(val)) {
      setBasketNameErr('Invalid name');
      setTimeout(() => setBasketNameErr(''), 2000);
      return;
    }
    setBasketName(val);
    setBasketNameErr('');
  };

  const handleBasketEmailChange = (e) => {
    const val = e.target.value;
    if (/[^a-zA-Z0-9@.]/.test(val)) {
      return;
    }
    setBasketEmail(val);
    setBasketEmailErr('');
  };

  const openModal = (idx) => {
    const data = monthData[idx];
    if (!data || !data.img) return;
    setCurrentMonthIdx(idx);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = '';
  };

  const prevMonth = () => {
    let idx = currentMonthIdx;
    do {
      idx = idx === 0 ? monthData.length - 1 : idx - 1;
    } while (!monthData[idx].img && idx !== currentMonthIdx);
    if (monthData[idx].img) {
      setCurrentMonthIdx(idx);
    }
  };

  const nextMonth = () => {
    let idx = currentMonthIdx;
    do {
      idx = idx === monthData.length - 1 ? 0 : idx + 1;
    } while (!monthData[idx].img && idx !== currentMonthIdx);
    if (monthData[idx].img) {
      setCurrentMonthIdx(idx);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = monthData[currentMonthIdx].img;
    link.download = monthData[currentMonthIdx].label.replace(/\s+/g, '_') + '.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Keyboard handler for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalOpen) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') prevMonth();
      if (e.key === 'ArrowRight') nextMonth();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <>
      <style>{`
        .basket-overlay{position:fixed;inset:0;background:rgba(30,51,71,0.45);z-index:10001}
        .basket-panel{position:fixed;top:0;right:-480px;width:460px;max-width:100vw;height:100vh;background:#fff;z-index:10002;display:flex;flex-direction:column;box-shadow:-4px 0 30px rgba(0,0,0,0.18);transition:right 0.35s cubic-bezier(.4,0,.2,1);font-family:'Figtree', 'Open Sans',sans-serif;overflow:hidden}
        .basket-panel.open{right:0}
        .basket-header{display:flex;align-items:center;justify-content:space-between;padding:18px 22px 14px;border-bottom:2px solid #e6f7fd;flex-shrink:0;background:#fff}
        .basket-title{font-family:'Montserrat',sans-serif;font-size:16px;font-weight:800;color:#315371;letter-spacing:1px;margin:0}
        .basket-close{background:none;border:none;font-size:18px;color:#315371;cursor:pointer;padding:4px 8px;border-radius:4px;transition:background 0.15s}
        .basket-close:hover{background:#e6f7fd}
        .basket-scroll{flex:1;overflow-y:auto;display:flex;flex-direction:column}
        .b-mission-card{display:flex;align-items:flex-start;gap:12px;padding:14px 20px;border-bottom:1px solid #eef5f8;transition:background 0.15s}
        .b-mission-card:hover{background:#f6fbfc}
        .b-mission-card.in-cart{background:#e6f7fd;border-left:3px solid #00A3DA}
        .b-mission-icon{font-size:22px;flex-shrink:0;width:42px;height:42px;background:#e6f7fd;border-radius:50%;display:flex;align-items:center;justify-content:center}
        .b-mission-info{flex:1;min-width:0}
        .b-mission-name{font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;color:#315371;margin-bottom:4px}
        .b-mission-desc{font-size:11.5px;color:#666;line-height:1.5}
        .b-mission-right{display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;min-width:80px}
        .b-mission-price{font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;color:#315371}
        .b-mission-qty-row{display:none;align-items:center;gap:8px;background:white;border:1.5px solid #00A3DA;border-radius:20px;padding:3px 8px}
        .b-mission-card.in-cart .b-mission-qty-row{display:flex}
        .b-qty-btn{background:none;border:none;color:#315371;font-size:10px;cursor:pointer;padding:2px 3px;border-radius:3px;transition:background 0.1s}
        .b-qty-btn:hover{background:#e6f7fd}
        .b-qty-val{font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;color:#315371;min-width:20px;text-align:center}
        .b-add-btn{background:#00A3DA;color:white;border:none;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:700;font-family:'Montserrat',sans-serif;cursor:pointer;transition:background 0.15s}
        .b-add-btn:hover{background:#0088bb}
        .b-mission-card.in-cart .b-add-btn{display:none}
        .b-remove-btn{background:none;border:none;color:#e53935;font-size:11px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:3px;padding:2px 0;font-family:'Montserrat',sans-serif}
        .b-remove-btn:hover{text-decoration:underline}
        .b-mission-card.in-cart .b-remove-btn{display:flex !important}
        .basket-divider{height:1px;background:#e6f7fd;margin:0 20px;flex-shrink:0}
        .basket-personal{padding:14px 20px 8px;flex-shrink:0}
        .basket-section-title{font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;color:#315371;margin-bottom:10px}
        .basket-input{width:100%;border:1.5px solid #c8dce6;border-radius:6px;padding:9px 12px;font-size:13px;font-family:'Figtree', 'Open Sans',sans-serif;color:#333;margin-bottom:8px;outline:none;transition:border-color 0.2s;box-sizing:border-box}
        .basket-input:focus{border-color:#00A3DA}
        .basket-phone-row{display:flex;align-items:center;gap:8px;margin-bottom:8px}
        .phone-flag{background:#f0f8fc;border:1.5px solid #c8dce6;border-radius:6px;padding:9px 10px;font-size:13px;white-space:nowrap;flex-shrink:0}
        .phone-inp{margin-bottom:0 !important;flex:1}
        .basket-checkboxes{padding:6px 20px 10px;flex-shrink:0}
        .basket-check{display:flex;align-items:flex-start;gap:8px;font-size:12px;color:#555;margin-bottom:7px;cursor:pointer;line-height:1.5}
        .basket-check input[type="checkbox"]{accent-color:#00A3DA;width:14px;height:14px;flex-shrink:0;margin-top:2px}
        .basket-footer{padding:16px 20px 28px;border-top:2px solid #e6f7fd;background:#f6fbfc;margin-top:auto}
        .basket-total-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
        .basket-total-label{font-family:'Montserrat',sans-serif;font-size:18px;font-weight:800;color:#315371}
        .basket-total-amt{font-family:'Montserrat',sans-serif;font-size:20px;font-weight:800;color:#315371}
        .gpay-btn{width:100%;background:#000;color:white;border:none;padding:14px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:16px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;margin-bottom:10px;transition:background 0.2s;letter-spacing:0.5px}
        .gpay-btn:hover{background:#1a1a1a}
        .basket-donate-btn{width:100%;background:#315371;color:white;border:none;padding:14px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:background 0.2s;letter-spacing:0.5px}
        .basket-donate-btn:hover{background:#00A3DA}
        .basket-empty-msg{display:none;text-align:center;color:#e53935;font-size:12px;margin-top:8px;font-family:'Montserrat',sans-serif}
        .basket-empty-msg.show{display:block}
        .basket-field-err{display:block;color:#e53935;font-size:11px;margin-top:4px;font-family:'Figtree', 'Open Sans',sans-serif;padding-left:80px}
        @media(max-width:500px){.basket-panel{width:100vw}}
      `}</style>

      {/* Being Sevak Charitable Trust ALERT BANNER */}
      <div className="alert-banner">
        <span className="alert-text">Being Sevak Charitable Trust</span>
        <Link to="/about" className="alert-link">Learn More</Link>
      </div>

      {/* QUICK DONATE BAR */}
      <div className="quick-donate-bar">
        <div className="qd-inner">
          <div className="currency-select">
            <span className="flag">🇮🇳</span>
            <span className="cur-code">INR</span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div className="amount-input-wrap">
            <input
              type="number"
              placeholder="Amount"
              className="amount-input"
              value={quickAmt}
              onChange={(e) => setQuickAmt(e.target.value)}
            />
          </div>
          <button className={`preset-amt ${activePreset === 1000 ? 'active' : ''}`} onClick={() => handlePresetClick(1000)}>₹1,000 INR</button>
          <button className={`preset-amt ${activePreset === 5000 ? 'active' : ''}`} onClick={() => handlePresetClick(5000)}>₹5,000 INR</button>
          <button className={`preset-amt ${activePreset === 10000 ? 'active' : ''}`} onClick={() => handlePresetClick(10000)}>₹10,000 INR</button>
          <button className={`preset-amt ${activePreset === 15000 ? 'active' : ''}`} onClick={() => handlePresetClick(15000)}>₹15,000 INR</button>
          <div className="payment-icons">
            <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/paypal.svg" alt="PayPal" className="pay-icon"
              onError={(e) => { e.target.outerHTML = '<span class="pay-icon-fb">PayPal</span>'; }} />
            <span className="pay-icon-text">VISA</span>
            <span className="pay-icon-text mc">MC</span>
            <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/applepay.svg" alt="Apple Pay"
              className="pay-icon" onError={(e) => { e.target.outerHTML = '<span class="pay-icon-fb">Apple Pay</span>'; }} />
            <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/googlepay.svg" alt="Google Pay"
              className="pay-icon" onError={(e) => { e.target.outerHTML = '<span class="pay-icon-fb">G Pay</span>'; }} />
          </div>
          <div className="quick-donate-pulse-wrap">
            <div className="quick-donate-pulse-ring"></div>
            <div className="quick-donate-pulse-ring ring2"></div>
            <button className="quick-donate-btn" onClick={handleQuickDonate}>Quick donate</button>
          </div>
        </div>
      </div>

      {/* HERO BANNER / SLIDESHOW */}
      <section className="hero-slider">
        {home.hero.slides.map((slide, index) => (
          <div
            className={`slide ${currentSlide === index ? 'active' : ''}`}
            key={slide.image || index}
          >
            <div
              className="slide-bg"
              style={{ backgroundImage: `url(${opt(slide.image)})` }}
              role="img"
              aria-label={slide.alt || undefined}
            />
          </div>
        ))}
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="about-left">
          <div className="single-image-box">
            <img src={opt(home.about.image)} alt={home.about.title} className="about-img" />
          </div>
        </div>
        <div className="about-right">
          <h2 className="about-title">{home.about.title}</h2>
          <p>{home.about.body}</p>
          <div className="about-boxes">
            <div className="about-box">
              <h3>{home.about.visionTitle}</h3>
              <p>{home.about.visionText}</p>
            </div>
            <div className="about-box">
              <h3>{home.about.missionTitle}</h3>
              <p>{home.about.missionText}</p>
            </div>
          </div>
          <Link to={home.about.cta.to} className="read-btn">
            {home.about.cta.label}
          </Link>
        </div>
      </section>

      {/* OUR IMPACT, COMPACT TICKER */}
<section className="impact-ticker" aria-label="Our impact">
  <div className="impact-ticker-viewport">
    <div className="impact-ticker-track">
      {[...Array(2)].map((_, loop) => (
        <div className="impact-ticker-group" key={loop}>
          {home.impactTicker.items.map((item) => (
            <div className="impact-ticker-item" key={item.label}>
              <img src={opt(item.image)} alt="" loading="lazy" />
              <div className="impact-ticker-copy">
                <strong>{item.number}</strong>
                <span>{item.label}</span>
              </div>
              <span className="impact-ticker-divider" />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
</section>

      

      {/* SUPPORT EDUCATION */}
      <section className="edu-spotlight" aria-labelledby="edu-spotlight-title">
        <div className="edu-spotlight-inner">
          <div className="edu-spotlight-media">
            <div className="edu-spotlight-frame">
              <img
                src={opt(home.education.image)}
                alt={home.education.giveTitle}
                loading="lazy"
              />
            </div>
            <div className="edu-spotlight-chip">
              <span className="edu-chip-amount">&#8377;{home.education.amount}</span>
              <span className="edu-chip-label">{home.education.amountNote}</span>
            </div>
          </div>

          <div className="edu-spotlight-content">
            <h2 className="edu-title" id="edu-spotlight-title">
              {home.education.title}{' '}
              <span className="edu-title-accent">{home.education.accent}</span>
            </h2>

            <p className="edu-lead">{home.education.lead}</p>

            <div className="edu-give-card">
              <div className="edu-give-figure">
                <span className="edu-give-currency">&#8377;</span>
                <strong>{home.education.amount}</strong>
                <span className="edu-give-period">/ month</span>
              </div>
              <div className="edu-give-copy">
                <strong>{home.education.giveTitle}</strong>
                <p>{home.education.giveText}</p>
              </div>
            </div>

            <div className="edu-actions">
              <Link to={home.education.primaryTo} className="edu-btn-primary">
                {home.education.primaryLabel}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link to={home.education.secondaryTo} className="edu-btn-ghost">
                {home.education.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EYE HEALTH PROGRAMME */}
      <section className="eye-health-slide" ref={eyeSectionRef}>
        <div className="eye-img">
          <img src={opt(home.eyeHealth.image)} alt="Eye Health" />
        </div>
        <div className="eye-content">
          <h2>{home.eyeHealth.title}</h2>
          <p>{home.eyeHealth.text}</p>
          <div className="stats">
            {home.eyeHealth.stats.map((stat, index) => (
              <div className="stat-box eye-stat" key={`${stat.label}-${index}`}>
                <h3 className="eye-count" data-count={stat.value}>
                  0+
                </h3>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <Link to={home.eyeHealth.ctaTo} className="donate-btn">
            {home.eyeHealth.ctaLabel}
          </Link>
        </div>
      </section>

      {/* URGENT APPEALS */}
      <section className="causes-section" aria-labelledby="causes-title">
        <div className="section-header">
          <h2 id="causes-title">
            Urgent <span className="accent">Appeals</span>
          </h2>
        </div>
        <div className="causes-marquee">
          <div className="causes-track">
            {CAUSE_GROUPS.map((loop) => (
              <div
                className="causes-group"
                key={loop}
                aria-hidden={loop > 0 ? 'true' : undefined}
              >
                {home.urgentAppeals.items.map((cause) => (
                  <article className="cause-card" key={`${loop}-${cause.title}`}>
                    <div
                      className="cause-img"
                      style={{ backgroundImage: `url(${opt(cause.image)})` }}
                    />
                    <div className="cause-body">
                      <h3>{cause.title}</h3>
                      <p>{cause.blurb}</p>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: cause.progress }}
                        />
                      </div>
                      <div className="cause-meta">
                        <span>{cause.funded}</span>
                        <span>{cause.raised}</span>
                      </div>
                      <Link
                        to={cause.to}
                        className="cause-btn"
                        tabIndex={loop > 0 ? -1 : undefined}
                      >
                        Donate Now
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT STORIES */}
     {/* IMPACT STORIES, EDITORIAL CAROUSEL */}
<section className="impact-stories">
  <div className="impact-stories-inner">
    <div className="impact-stories-heading">
      <div>
        <h2>
          Stories That <span className="accent">Matter.</span>
        </h2>
        <p>Every initiative creates a story of hope, dignity and a better tomorrow.</p>
      </div>

      <div className="impact-heading-count">
        <span>{String(currentImpact + 1).padStart(2, '0')}</span>
        <i />
        <span>{String(home.stories.items.length).padStart(2, '0')}</span>
      </div>
    </div>

    {home.stories.items.map((story, index, stories) => (
      <div
        className={`impact-feature ${currentImpact === index ? 'is-active' : ''}`}
        key={story.path}
        hidden={currentImpact !== index}
      >
        <Link
          to={story.path}
          className="impact-feature-image"
          aria-label={`Read the story: ${story.title}`}
        >
          <img src={opt(story.image)} alt={story.title} />

          <div className="impact-image-shade" />

          <span className="impact-image-index">
            STORY / {String(index + 1).padStart(2, '0')}
          </span>

          <span className="impact-image-open" aria-hidden="true">
            <i className="fas fa-arrow-up-right-from-square" />
          </span>
        </Link>

        <div className="impact-feature-copy">
          <span className="impact-category">{story.category}</span>

          <h3>{story.title}</h3>

          <p>{story.description}</p>

          <Link to={story.path} className="impact-read-link">
            Explore this story <span aria-hidden="true"><i className="fas fa-arrow-up-right-from-square" /></span>
          </Link>

          <div className="impact-feature-bottom">
            <span>Being Sevak Charitable Trust</span>
            <div className="impact-feature-arrows">
              <button
                type="button"
                aria-label="Previous impact story"
                onClick={() =>
                  setCurrentImpact(
                    (currentImpact - 1 + stories.length) % stories.length
                  )
                }
              >
                <i className="fas fa-arrow-left" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next impact story"
                onClick={() =>
                  setCurrentImpact((currentImpact + 1) % stories.length)
                }
              >
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}

    <div className="impact-story-picker" aria-label="Choose an impact story">
      {home.stories.items.map((story, index) => (
        <button
          type="button"
          key={story.title}
          className={`impact-story-thumb ${
            currentImpact === index ? 'active' : ''
          }`}
          onClick={() => setCurrentImpact(index)}
          aria-label={`Show ${story.title}`}
          aria-pressed={currentImpact === index}
        >
          <span className="impact-thumb-image">
            <img src={opt(story.image)} alt="" loading="lazy" />
            <span className="impact-thumb-number">
              {String(index + 1).padStart(2, '0')}
            </span>
          </span>
          <span className="impact-thumb-title">{story.title}</span>
        </button>
      ))}
    </div>
  </div>
</section>

      {/* MOST NEEDED CAUSES */}
      <section className="causes-section">
        <div className="section-header">
          <h2>Most <span className="accent">Needed</span></h2>
        </div>
                <div className="causes-grid">
          {home.mostNeeded.items.map((card, index) => (
            <div className="cause-card" key={`${card.title}-${index}`}>
              <div
                className="cause-img"
                style={{ backgroundImage: `url(${opt(card.image)})` }}
              ></div>
              <div className="cause-body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: card.progress }}></div>
                </div>
                <div className="cause-meta">
                  <span>{card.funded}</span>
                  <span>{card.raised}</span>
                </div>
                <Link to={card.to} className="cause-btn">Donate Now</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CELEBRITY NOTES */}
      <section
        className="celebrity-notes-section"
        aria-labelledby="celebrity-notes-title"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            setActiveNote((prev) => (prev - 1 + celebrityNotes.length) % celebrityNotes.length);
          }
          if (e.key === 'ArrowRight') {
            setActiveNote((prev) => (prev + 1) % celebrityNotes.length);
          }
        }}
      >
        <div className="celebrity-notes-heading">
          <h2 id="celebrity-notes-title">
            Celebrity <span>Notes</span>
          </h2>
          <p>Messages of encouragement and support for our mission.</p>
        </div>

        <div className="celebrity-stage">
          <div className="celebrity-stage-media">
            <div className="celebrity-stage-frame">
              {celebrityNotes.map((note, i) => (
                <img
                  key={note.image || i}
                  src={opt(note.image)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={i === activeNote ? 'is-active' : ''}
                  aria-hidden={i !== activeNote}
                />
              ))}
            </div>

            <span className="celebrity-stage-quote" aria-hidden="true">
              <i className="fa-solid fa-quote-left" />
            </span>

            <span className="celebrity-stage-count" aria-hidden="true">
              <strong>{String(activeNote + 1).padStart(2, '0')}</strong>
              <span>/ {String(celebrityNotes.length).padStart(2, '0')}</span>
            </span>
          </div>

          <div className="celebrity-stage-copy">
            <blockquote className="celebrity-stage-message" key={`note-${activeNote}`}>
              {activeCelebrity.message}
            </blockquote>

            <ul className="celebrity-stage-meta">
              <li>
                <i className="fa-regular fa-heart" aria-hidden="true" />
                {activeCelebrity.likes} likes
              </li>
              <li>
                <i className="fa-regular fa-comment" aria-hidden="true" />
                {activeCelebrity.comments} comments
              </li>
            </ul>

            <div className="celebrity-stage-controls">
              <div className="celebrity-rail" role="tablist" aria-label="Choose a celebrity note">
                {celebrityNotes.map((note, i) => (
                  <button
                    key={note.image || i}
                    type="button"
                    role="tab"
                    aria-selected={i === activeNote}
                    aria-label={`Show note ${i + 1} of ${celebrityNotes.length}`}
                    className={`celebrity-rail-item${i === activeNote ? ' is-active' : ''}`}
                    onClick={() => setActiveNote(i)}
                  >
                    <img src={opt(note.image)} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>

              <div className="celebrity-stage-arrows">
                <button
                  type="button"
                  aria-label="Previous note"
                  onClick={() =>
                    setActiveNote((prev) => (prev - 1 + celebrityNotes.length) % celebrityNotes.length)
                  }
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next note"
                  onClick={() => setActiveNote((prev) => (prev + 1) % celebrityNotes.length)}
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRO STATION INITIATIVE */}
      <section className="ms-section" aria-labelledby="ms-title">
        <div className="ms-inner">
          <header className="ms-head">
            <div className="ms-head-main">
              <h2 id="ms-title" className="ms-title">{home.metro.title}</h2>
              <p className="ms-subtitle">{home.metro.subtitle}</p>
            </div>
            <p className="ms-lead">{home.metro.lead}</p>
          </header>

          {/* PROCESS, the three steps as real HTML */}
          <ol className="ms-steps">
            {home.metro.steps.map((s, index) => (
              <li className="ms-step" key={s.step || index}>
                <span className="ms-step-index" aria-hidden="true">{s.step}</span>
                <span className="ms-step-figure">
                  <img src={opt(s.image)} alt={s.alt} decoding="async" />
                </span>
                <span className="ms-step-text">
                  <h3 className="ms-step-title">{s.title}</h3>
                  <p className="ms-step-desc">{s.description}</p>
                </span>
              </li>
            ))}
          </ol>

          <div className="ms-body">
            {/* INITIATIVES */}
            <div className="ms-cards">
              {home.metro.initiatives.map((item, index) => (
                <article className="ms-card" key={item.title || index}>
                  <div className="ms-card-figure">
                    <img src={opt(item.image)} alt={item.alt} decoding="async" />
                  </div>
                  <div className="ms-card-body">
                    <h3 className="ms-card-title">{item.title}</h3>
                    <p className="ms-card-blurb">{item.blurb}</p>
                    <Link to={item.cta.to} className="ms-cta">
                      {item.cta.label}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* NARRATIVE + STATS */}
            <div className="ms-content">
              <ul className="ms-stats">
                {home.metro.stats.map((stat) => (
                  <li className="ms-stat" key={stat.label}>
                    <span className="ms-stat-value">{stat.value}</span>
                    <span className="ms-stat-label">{stat.label}</span>
                  </li>
                ))}
              </ul>

              <ul className="ms-pillars">
                {home.metro.pillars.map((pillar, index) => (
                  <li className="ms-pillar" key={`${pillar.title}-${index}`}>
                    <span className="ms-pillar-icon" aria-hidden="true">
                      <i className={`fas ${pillar.icon}`} />
                    </span>
                    <span className="ms-pillar-body">
                      <strong className="ms-pillar-title">{pillar.title}</strong>
                      <span className="ms-pillar-text">{pillar.text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <Link to={home.metro.ctaTo} className="ms-primary-cta">
                {home.metro.ctaLabel}
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="promise-xection">
        <div className="promise-box">
          <div className="promise-logo">
            <img src={home.promise.logo} alt="Being Sevak Charitable Trust logo" />
          </div>
          <div className="promise-content">
            <h2>{home.promise.title} <span>{home.promise.accent}</span></h2>
            <p>{home.promise.body1}</p>
            <p>{home.promise.body2}</p>
          </div>
        </div>
      </section>

      {/* OUR ACTIVITIES */}
      <section className="activities-section" aria-labelledby="activities-title">
        <header className="activities-head">
          <h2 id="activities-title">
            Our <span>Activities</span>
          </h2>
          <p>
            From daily meals and eye camps to skill support and clean-up drives, a glimpse of the work your kindness makes possible.
          </p>
        </header>

        <div className="activities-marquee">
          <div className="activities-track">
            {[0, 1].map((loop) => (
              <div
                className="activities-group"
                key={loop}
                aria-hidden={loop === 1 ? 'true' : undefined}
              >
                {home.activities.items.map((activity) => (
                  <article className="activity-card" key={`${loop}-${activity.title}`}>
                    <img
                      src={opt(activity.image)}
                      alt={activity.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="activity-card-body">
                      <h3>{activity.title}</h3>
                      <span className="activity-card-line" aria-hidden="true" />
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PARTNERS */}
      <section className="partners-section" aria-labelledby="partners-title">
        <header className="partners-head">
          <h2 id="partners-title">
            Our <span>Partners</span>
          </h2>
          <p>
            Organisations and institutions who stand with us in service. Together, kindness reaches further.
          </p>
        </header>

        <div className="partners-marquee">
          <div className="partners-track">
            {[0, 1].map((loop) => (
              <div
                className="partners-group"
                key={loop}
                aria-hidden={loop === 1 ? 'true' : undefined}
              >
                {home.partners.items.map((src) => (
                  <div className="partner-chip" key={`${loop}-${src}`}>
                    <img src={opt(src)} alt="" loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="impact-section imp-impact" ref={impactRef} aria-labelledby="imp-title">
        <div className="imp-decor" aria-hidden="true">
          <span className="imp-orb imp-orb-a" />
          <span className="imp-orb imp-orb-b" />
          <span className="imp-dots" />
        </div>

        <div className="imp-inner">
          <div className="imp-head">
            <div className="imp-head-left">
              <h2 id="imp-title">11 Years of <span className="imp-title-accent">Impact</span></h2>
            </div>
            <p className="imp-sub">
              Since 2015, Being Sevak has been serving communities across India
            </p>
          </div>

          <ul className="imp-bento" role="list">
            {home.impactStats.items.map((stat) => (
              <li
                key={stat.value}
                className={`imp-cell${stat.featured ? ' imp-cell--hero' : ''}`}
              >
                <span className="imp-icon" aria-hidden="true">
                  <i className={`fas ${stat.icon}`} />
                </span>

                <span
                  className="imp-odo"
                  aria-hidden="true"
                >
                  {buildOdometer(stat.value).map((part) =>
                    part.type === 'sep' ? (
                      <span className="imp-odo-sep" key={part.key}>,</span>
                    ) : (
                      <span
                        className="imp-odo-wheel"
                        key={part.key}
                        style={{
                          '--odo-final': part.final,
                          '--odo-count': part.count,
                          '--odo-delay': `${part.delay}ms`,
                        }}
                      >
                        <span className="imp-odo-strip">{part.strip}</span>
                      </span>
                    )
                  )}
                </span>

                <span className="imp-sr-only">{formatIndian(stat.value)}+</span>

                <span className="imp-label">{stat.label}</span>
                {stat.note && <span className="imp-note">{stat.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <br />

      {/* DONOR TESTIMONIALS */}
      <section className="donor-testimonial-section">
        <div className="section-title">
          <h2>What our donors say</h2>
          <p>Voices of kindness that inspire our mission</p>
        </div>
        <div className="testimonial-track">
          {[...home.testimonials.items, ...home.testimonials.items].map((testimonial, index) => (
            <div className="testimonial-card" key={`${testimonial.name}-${index}`}>
              <div className="quote">❝</div>
              <p>{testimonial.quote}</p>
              <div className="donor-info">
                <h4>{testimonial.name}</h4>
                <span>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST UPDATES */}
      <section className="how-we-work">
        <div className="section-header">
          <h2>Latest <span className="accent">Updates</span></h2>
        </div>
        <div className="month-updates">
          <div className="month-tabs">
            {monthData.map((m, idx) => (
              <button
                key={m.id || m.label}
                className={`month-tab ${currentMonthIdx === idx && modalOpen ? 'checked' : ''}`}
                onClick={() => openModal(idx)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MONTH MODAL */}
      <div className={`month-modal ${modalOpen ? 'open' : ''}`}>
        <div className="month-modal-overlay" onClick={closeModal}></div>
        <div className="month-modal-content">
          <button className="month-modal-close" onClick={closeModal}><i className="fas fa-times"></i></button>
          <button className="month-modal-download" title="Download Image" onClick={handleDownload}><i className="fas fa-download"></i></button>
          <button className="month-modal-nav prev" onClick={prevMonth}><i className="fas fa-chevron-left"></i></button>
          <button className="month-modal-nav next" onClick={nextMonth}><i className="fas fa-chevron-right"></i></button>
          <img src={monthData[currentMonthIdx]?.img} alt="Monthly Update" />
          <div className="month-modal-caption">{monthData[currentMonthIdx]?.label}</div>
        </div>
      </div>

      {/* FEATURED PROJECTS */}
      <section className="tg-section">
        <Reveal>
          <div className="tg-header">
            <h2 className="tg-heading">Featured <span style={{ color: '#00a3da' }}>Projects</span></h2>
            <p className="tg-subtitle">Six initiatives you can fund today, from classrooms to clinics.</p>
          </div>
        </Reveal>
        <div style={{ height: 460, width: '100%' }}>
          <TeamCarousel
            members={home.featuredProjects.items.map((project) => ({
              name: project.name,
              bio: project.bio,
              tag: project.tag,
              mediaType: 'image',
              image: opt(project.image),
              bgColor: project.bgColor,
            }))}
            cardWidth={270}
            cardHeight={400}
            gap={32}
            cardRadius={16}
            accentColor="#00a3da"
          />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section">
        <Reveal>
          <div className="newsletter-inner">
            <div className="nl-text">
              <h2>{home.newsletter.title} <span className="accent">{home.newsletter.accent}</span></h2>
              <p>{home.newsletter.text}</p>
            </div>
            <div className="nl-form">
              <input type="email" placeholder="Enter your email address" className="nl-input" />
              <button className="nl-btn">Subscribe</button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Donation Basket Overlay */}
      {basketOpen && <div className="basket-overlay" onClick={() => setBasketOpen(false)}></div>}

      {/* Donation Basket Panel */}
      <div className={`basket-panel${basketOpen ? ' open' : ''}`}>
        <div className="basket-header">
          <h2 className="basket-title">YOUR DONATION BASKET</h2>
          <button className="basket-close" onClick={() => setBasketOpen(false)}><i className="fas fa-times"></i></button>
        </div>
        <div className="basket-scroll">
          {basketMissions.map(m => (
            <div key={m.key} className={`b-mission-card${cartQty[m.key] > 0 ? ' in-cart' : ''}`}>
              <div className="b-mission-icon" aria-hidden="true">
                <i className={`fas ${m.icon}`} />
              </div>
              <div className="b-mission-info">
                <div className="b-mission-name">{m.name}</div>
                <div className="b-mission-desc">{m.desc}</div>
              </div>
              <div className="b-mission-right">
                <div className="b-mission-price">{cartQty[m.key] > 0 ? `\u20B9${(cartQty[m.key] * UNIT_PRICE[m.key]).toLocaleString('en-IN')}` : '\u20B90'}</div>
                <div className="b-mission-qty-row">
                  <button className="b-qty-btn" onClick={() => changeQty(m.key, -1)}><i className="fas fa-minus"></i></button>
                  <span className="b-qty-val">{cartQty[m.key]}</span>
                  <button className="b-qty-btn" onClick={() => changeQty(m.key, 1)}><i className="fas fa-plus"></i></button>
                </div>
                <button className="b-add-btn" onClick={() => addMission(m.key)}>Add</button>
              </div>
            </div>
          ))}
          <div className="basket-divider"></div>
          <div className="basket-personal">
            <h3 className="basket-section-title">Your Details</h3>
            <input type="text" className="basket-input" placeholder="Enter your name" value={basketName} onChange={handleBasketNameChange} />
            {basketNameErr && <span className="basket-field-err">{basketNameErr}</span>}
            <div className="basket-phone-row">
              <span className="phone-flag">&#127470;&#127475; +91</span>
              <input type="tel" className="basket-input phone-inp" placeholder="Phone number" value={basketPhone} onChange={handleBasketPhoneChange} />
            </div>
            {basketPhoneErr && <span className="basket-field-err">{basketPhoneErr}</span>}
            <input type="email" className="basket-input" placeholder="Enter your email" value={basketEmail} onChange={handleBasketEmailChange} />
            {basketEmailErr && <span className="basket-field-err">{basketEmailErr}</span>}
          </div>
          <div className="basket-checkboxes">
            <label className="basket-check"><input type="checkbox" /> Send me impact updates via email</label>
            <label className="basket-check"><input type="checkbox" /> Send me WhatsApp/SMS updates</label>
            <label className="basket-check"><input type="checkbox" /> I have read and understood the <Link to="/terms" style={{color:'#00A3DA'}}>donation policy</Link></label>
          </div>
          <div className="basket-footer">
            <div className="basket-total-row">
              <span className="basket-total-label">Total</span>
              <span className="basket-total-amt">{'\u20B9'}{basketTotal.toLocaleString('en-IN')} INR</span>
            </div>
            <button className="gpay-btn" onClick={handleGooglePay}>Google Pay</button>
            <button className="basket-donate-btn" onClick={proceedDonate}>
              <i className="fas fa-heart"></i> Donate Now
            </button>
            <p className={`basket-empty-msg${showEmptyMsg ? ' show' : ''}`}>Please add at least one mission to donate.</p>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918879035035?text=Hello%20Being%20Sevak%20Charitable%20Trust%2C%20I%20would%20like%20to%20know%20more."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}
