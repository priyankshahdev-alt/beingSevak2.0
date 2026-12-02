import { Link } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback } from 'react';
import CurvedCarousel from '../components/CurvedCarousel';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import TeamCarousel from '../components/TeamCarousel';
import Reveal from '../components/Reveal';
import { CalendlyCarousel } from '../components/ui/connected-carousel';

/* ------------------------------------------------------------------
   IMPACT STATS — odometer model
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
// thousands and above land directly — an authentic odometer cascade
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

// Featured first so the bento grid (and DOM order) stay in sync.
const IMPACT_STATS = [
  {
    value: 1000000,
    label: 'Beneficiaries Reached',
    icon: 'fa-people-group',
    featured: true,
    note: 'Across 12 states and 4,500+ support programs',
  },
  { value: 20000, label: 'Women Supported', icon: 'fa-user-friends', featured: false },
  { value: 12, label: 'States Connected', icon: 'fa-map-marker-alt', featured: false },
  { value: 4500, label: 'Support Programs', icon: 'fa-hand-holding-heart', featured: false },
  { value: 300000, label: 'Supported Children', icon: 'fa-child-reaching', featured: false },
];

/* ------------------------------------------------------------------
   METRO STATION INITIATIVE
   ------------------------------------------------------------------ */

// The three process steps, re-expressed as real HTML (the source artwork
// baked these as raster text, which was illegible on small screens).
const METRO_STEPS = [
  {
    key: 'drop-off',
    step: '01',
    title: 'Drop-off',
    image: '/images/metro/metro-step-1-drop-off.png',
    alt: 'Used PET bottles being fed into the metro station bottle collection machine',
    description: 'Commuters feed used PET bottles into the collection machine at the station.',
  },
  {
    key: 'crushing',
    step: '02',
    title: 'Crushing',
    image: '/images/metro/metro-step-2-crushing.png',
    alt: 'Plastic bottles being crushed into small fragments inside the machine',
    description: 'Plastic is shredded into small fragments ready for recycling.',
  },
  {
    key: 'bench',
    step: '03',
    title: 'Finished',
    image: '/images/metro/metro-step-3-bench.png',
    alt: 'Public bench made from recycled plastic collected by commuters',
    description: 'Fragments become recycled plastic benches for public spaces.',
  },
];

// Real numbers already published on the impact pages.
const METRO_STATS = [
  { value: '500+', label: 'Tons Recycled' },
  { value: '10+', label: 'Machines Installed' },
  { value: '50K+', label: 'Women Benefited' },
  { value: '100%', label: 'Eco-Friendly' },
];

const METRO_INITIATIVES = [
  {
    key: 'crusher',
    title: 'Bottle Crusher Machine',
    image: '/images/bottle.JPG',
    alt: 'Inauguration of the PET bottle crusher machine at a Mumbai metro station',
    blurb: '₹1,80,000 per machine — installed across metro stations.',
    cta: { label: 'DONATE NOW', to: '/impact/bottle-crusher' },
  },
  {
    key: 'sanitary',
    title: 'Sanitary Pad Vending Machine',
    image: '/images/yy.jpeg',
    alt: 'Inauguration of the digital sanitary pad vending machine at a metro station',
    blurb: 'Digital hygiene access for women commuters, round the clock.',
    cta: { label: 'DONATE NOW', to: '/impact/sanitary-pad' },
  },
];

const ACTIVITIES = [
  { image: 'images/Hospitalization&HealthCareIMG.jpg', title: 'Hospitalization & Health Care' },
  { image: 'images/NewClothingDistribution.jpg', title: 'New Clothing Distribution' },
  { image: 'images/CelebrationofNationalPrograms.jpg', title: 'Celebration of National Program' },
  { image: '/images/MG.jpg', title: 'Relief for Dialysis Patients' },
  { image: 'images/SwachhBharatAwarenessCampaign.jpg', title: 'Swachh Bharat Awareness' },
  { image: 'images/BLIND.jpg', title: 'Blind Widow Care' },
  { image: 'images/AwarenessCampaign.jpg', title: 'Public Awareness' },
  { image: 'images/EducationFacilitiesforBlind&UnderprivilegedChildren.jpg', title: 'Education for Blind & Underprivileged Children' },
  { image: 'images/SevakGameswithMembers.jpg', title: 'Sevak Games with Members' },
  { image: 'images/sevakMemCard.jpg', title: 'Sevak Membership Card' },
  { image: 'images/Matrimonial.jpeg', title: 'Matrimonial Program' },
  { image: 'images/houserepair.jpg', title: 'House Repairing Activity' },
  { image: 'images/EyeCamp.jpg', title: 'Eye Camp' },
  { image: 'images/Pandemic-1.jpg', title: 'Pandemic Relief Support' },
  { image: '/images/dd.jpeg', title: 'Dry Ration Kit' },
  { image: '/images/aq.jpeg', title: 'Mid-Day Meal' },
  { image: 'images/SNACKSKit.jpg', title: 'Snacks Kit Distribution' },
  { image: '/images/III.png', title: 'Digital Education Centre' },
  { image: 'images/stationarykit.jpg', title: 'Stationery Kit Distribution' },
  { image: '/images/tooo.jpeg', title: 'Rozgaar Booth' },
  { image: 'images/activity1.jpg', title: 'Wheelchair & Tricycle Distribution' },
  { image: 'images/SewingMachineDistribution.jpg', title: 'Sewing Machine Distribution' },
  { image: 'images/FlourMillDistribution.jpg', title: 'Flour Mill Distribution' },
  { image: 'images/SchoolRenovationProject.jpg', title: 'School Renovation' },
  { image: 'images/FinancialAssistanceProgram.jpg', title: 'Financial Assistance Program' },
  { image: 'images/HandwashingStationInstallation.jpg', title: 'Handwashing Station' },
  { image: 'images/TreePlantationDrive.jpg', title: 'Tree Plantation' },
  { image: 'images/bloodDonation.jpg', title: 'Blood Donation Camp' },
  { image: 'images/BottleCrusherMachineInitiative.jpg', title: 'Bottle Crusher Machine' },
  { image: 'images/AnimalFeedingCenter.jpg', title: 'Animal Feeding Center' },
  { image: 'images/sanitarypadkit.jpg', title: 'Sanitary Pad Distribution' },
  { image: 'images/HygieneKitDistribution.jpg', title: 'Hygiene Kit Distribution' },
  { image: 'images/BabyCare.jpg', title: 'Baby Care Center' },
  { image: 'images/Dialysis Centre.png', title: 'Dialysis Centre' },
  { image: 'images/BEACHcleaning.png', title: 'Beach Cleaning Drives' },
];

const CAUSES = [
  {
    title: 'Mission Annapurna',
    blurb: 'Dry Ration Kit, Mid-Day Meal and Snacks Kit. Meals with care.',
    progress: '78%',
    funded: '78% Funded',
    raised: '₹2,34,000 raised',
    image: 'cause-img-1',
    to: '/mission-annapurna',
  },
  {
    title: 'Mission Vidhya',
    blurb: 'Digital Education Center, Writing Pad Distribution and Stationery Kit Distribution.',
    progress: '55%',
    funded: '55% Funded',
    raised: '₹1,12,000 raised',
    image: 'cause-img-2',
    to: '/mission-vidhya',
  },
  {
    title: 'Medical Emergency',
    blurb: 'Financial aid for critical treatments, surgeries and emergency care.',
    progress: '91%',
    funded: '91% Funded',
    raised: '₹3,08,000 raised',
    image: 'cause-img-3',
    to: '/mission-wellness',
  },
  {
    title: 'Mission Atmanirbhar',
    blurb: 'Empowering lives through livelihood support and essential assistive tools.',
    progress: '63%',
    funded: '63% Funded',
    raised: '₹1,74,000 raised',
    image: 'cause-img-4',
    to: '/mission-atmanirbhar',
  },
];

/* The marquee renders the four appeals in repeated groups so the loop
   can run forever without a visible reset on any screen width. */
const CAUSE_GROUPS = Array.from({ length: 8 }, (_, i) => i);

const PARTNER_LOGOS = [
  '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg',
  '11.png', '12.png', '13.png', '14.png', '15.png', '16.png', '17.png', '18.png', '19.png', '20.png',
  '21.png', '22.png', '23.png', '24.png', '25.png',
];

export default function Home() {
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
  const totalSlides = 10;

  // Impact Stories
  const [currentImpact, setCurrentImpact] = useState(0);
  const totalImpactSlides = 10;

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
  const monthData = [
    { id: 'month-jan', label: 'Jan 2026', img: 'latesUpdates/JAN 2026.jpg' },
    { id: 'month-feb', label: 'Feb 2026', img: 'latesUpdates/FEB 2026.jpg' },
    { id: 'month-mar', label: 'Mar 2026', img: 'latesUpdates/MARCH 2026.jpg' },
    { id: 'month-apr', label: 'Apr 2026', img: 'latesUpdates/APRIL 2026.jpg' },
    { id: 'month-may', label: 'May 2026', img: 'images/MAY.jpeg' },
    { id: 'month-jun', label: 'Jun 2026', img: 'images/JUNE.jpeg' },
    { id: 'month-jul', label: 'Jul 2026', img: 'images/JULY.jpeg' },
    { id: 'month-aug', label: 'Aug 2026', img: 'images/agust report.jpeg' },
    { id: 'month-sep', label: 'Sep 2026', img: 'images/SEPT.jpeg' },
    { id: 'month-oct', label: 'Oct 2026', img: 'latesUpdates/OCT.jpeg' }
  ];

  const celebrityNotes = [
  {
    id: 1,
    image: "/images/celebritynote/sharman.jpg",
    likes: "12K",
    comments: "265",
    message:
      "Priyank ji and his team are doing great work. I can see the courage and efforts of all of you. Keep your spirits up; we will try to reach you as much as possible.",
  },
  {
    id: 2,
    image: "/images/celebritynote/shankar.jpg",
    likes: "8.4K",
    comments: "182",
    message:
      "It was inspiring to see the amazing work being done for visually impaired people. No disability will be able to stop you. Thank you very much.",
  },
  {
    id: 3,
    image: "/images/celebritynote/ghansyam.jpg",
    likes: "6.2K",
    comments: "143",
    message:
      "Being Sevak Charitable Trust is doing very good work. I am honored to serve you. May this trust grow further and provide service in every corner of the world.",
  },
  {
    id: 4,
    image: "/images/celebritynote/anuu.jpg",
    likes: "9.1K",
    comments: "207",
    message:
      "This is a great initiative to encourage people. Congratulations to all the recipients and the Being Sevak Charitable Trust. My best wishes to everyone involved.",
  },
  {
    id: 5,
    image: "/images/celebritynote/mandar.jpeg",
    likes: "7.3K",
    comments: "156",
    message:
      "Being Sevak's dedication to community service is truly inspiring. Proud to support this mission.",
  },
];



  // Hero Slider Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Impact Stories Auto Scroll (3 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImpact((prev) => (prev + 1) % totalImpactSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Celebrity Notes — auto-advance
  useEffect(() => {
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

  // Eye Health Programme — GSAP ScrollTrigger reveal + count-up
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
  }, []);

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
    { key: 'annapurna', icon: '\u{1F33E}', name: 'Mission Annapurna', desc: 'Dry Ration Kits & Mid-Day Meals for Visually Impaired & Underprivileged Individuals' },
    { key: 'vidhya', icon: '\u{1F4DA}', name: 'Mission Vidhya', desc: 'D.E.C \u2013 Digital Education Centre, Free digital education, Writing Pad & Stationery Kit Distribution' },
    { key: 'aurat', icon: '\u{1F469}', name: 'Mission Aurat', desc: 'Sanitary Pad Distribution & Hygiene Kit Distribution for underprivileged women' },
    { key: 'atma', icon: '\u{1F4AA}', name: 'Mission Atma Nirbhar', desc: 'Rozgaar Booth, Wheelchair & Tricycle Distribution, Sewing Machine & Flour Mill Distribution' },
    { key: 'bezubaan', icon: '\u{1F43E}', name: 'Mission Bezubaan', desc: 'Animal Feeding Center, Biscuit, Milk & Pedigree Distribution for stray animals' },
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
      image: '../logo11.png',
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
      image: '../logo11.png',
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
        .basket-panel{position:fixed;top:0;right:-480px;width:460px;max-width:100vw;height:100vh;background:#fff;z-index:10002;display:flex;flex-direction:column;box-shadow:-4px 0 30px rgba(0,0,0,0.18);transition:right 0.35s cubic-bezier(.4,0,.2,1);font-family:'Open Sans',sans-serif;overflow:hidden}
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
        .basket-input{width:100%;border:1.5px solid #c8dce6;border-radius:6px;padding:9px 12px;font-size:13px;font-family:'Open Sans',sans-serif;color:#333;margin-bottom:8px;outline:none;transition:border-color 0.2s;box-sizing:border-box}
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
        .basket-field-err{display:block;color:#e53935;font-size:11px;margin-top:4px;font-family:'Open Sans',sans-serif;padding-left:80px}
        @media(max-width:500px){.basket-panel{width:100vw}}
      `}</style>

      {/* BEING SEVAK CHARITABLE TRUST ALERT BANNER */}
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
            <button className="quick-donate-btn" onClick={handleQuickDonate}>QUICK DONATE</button>
          </div>
        </div>
      </div>

      {/* HERO BANNER / SLIDESHOW */}
      <section className="hero-slider">
        <div className={`slide ${currentSlide === 0 ? 'active' : ''}`} id="slide1">
          <div className="slide-bg slide-bg-1"></div>
        </div>
        <div className={`slide ${currentSlide === 1 ? 'active' : ''}`} id="slide2">
          <div className="slide-bg slide-bg-2"></div>
        </div>
        <div className={`slide ${currentSlide === 2 ? 'active' : ''}`} id="slide3">
          <div className="slide-bg slide-bg-3"></div>
        </div>
        <div className={`slide ${currentSlide === 3 ? 'active' : ''}`} id="slide4">
          <div className="slide-bg slide-bg-4"></div>
        </div>
        <div className={`slide ${currentSlide === 4 ? 'active' : ''}`} id="slide5">
          <div className="slide-bg slide-bg-5"></div>
        </div>
        <div className={`slide ${currentSlide === 5 ? 'active' : ''}`} id="slide6">
          <div className="slide-bg slide-bg-6"></div>
        </div>
        <div className={`slide ${currentSlide === 6 ? 'active' : ''}`} id="slide7">
          <div className="slide-bg slide-bg-7"></div>
        </div>
        <div className={`slide ${currentSlide === 7 ? 'active' : ''}`} id="slide8">
          <div className="slide-bg slide-bg-8"></div>
        </div>
        <div className={`slide ${currentSlide === 8 ? 'active' : ''}`} id="slide9">
          <div className="slide-bg slide-bg-9"></div>
        </div>
        <div className={`slide ${currentSlide === 9 ? 'active' : ''}`} id="slide10">
          <div className="slide-bg slide-bg-10"></div>
        </div>
        <div className="slider-controls">
          <button className="slider-arrow prev" onClick={() => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="slider-dots">
            {[...Array(totalSlides)].map((_, i) => (
              <span
                key={i}
                className={`dot ${currentSlide === i ? 'active' : ''}`}
                onClick={() => setCurrentSlide(i)}
              ></span>
            ))}
          </div>
          <button className="slider-arrow next" onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="about-left">
          <div className="single-image-box">
            <img src="images/about1.png" alt="Being Sevak" className="about-img" />
          </div>
        </div>
        <div className="about-right">
          <h2 style={{ textAlign: "center" }}>ABOUT BEING SEVAK CHARITABLE TRUST</h2>
          <p>
            Being Sevak Charitable Trust is a national non-profit organization serving society since 2015 through
            healthcare, education, women empowerment, vocational training, and child development, inspired by the vision of
            "Sevak Bano" and selfless service.
          </p>
          <div className="about-boxes">
            <div className="about-box">
              <h3>Our Vision</h3>
              <p>To create a world where visually impaired, underprivileged children and education</p>
            </div>
            <div className="about-box">
              <h3>Our Mission</h3>
              <p>To empower and uplift the lives of visually impaired individuals livelihood</p>
            </div>
          </div>
          <Link to="/about" className="read-btn">Read More</Link>
        </div>
      </section>

      {/* OUR IMPACT — COMPACT TICKER */}
<section className="impact-ticker">
  <div className="impact-ticker-label">
    <span className="impact-ticker-dot" />
    <span>OUR IMPACT</span>
  </div>

  <div className="impact-ticker-viewport">
    <div className="impact-ticker-track">
      {[...Array(2)].map((_, loop) => (
        <div className="impact-ticker-group" key={loop}>
          {[
            { number: '180000+', label: 'Mid-Day Meals', img: 'images/09.png' },
            { number: '2500+', label: 'Medical Relief', img: 'images/03.png' },
            { number: '40000+', label: 'Eye Care', img: 'images/02.png' },
            { number: '650000+', label: 'Annapurna Kits', img: 'images/04.png' },
            { number: '195000+', label: 'Vidhya Kits', img: 'images/05.png' },
            { number: '125000+', label: 'Mission Aurat', img: 'images/06.png' },
            { number: '3500+', label: 'Mission Bezubaan', img: 'images/07.png' },
            { number: '1200+', label: 'Digital Education', img: 'images/08.png' },
          ].map((item) => (
            <div className="impact-ticker-item" key={item.label}>
              <img src={item.img} alt="" loading="lazy" />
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
                src="/images/m1.jpeg"
                alt="A child supported through Being Sevak's education and meal programme"
                loading="lazy"
              />
            </div>
            <div className="edu-spotlight-chip">
              <span className="edu-chip-amount">&#8377;1,250</span>
              <span className="edu-chip-label">a month keeps a child in school</span>
            </div>
          </div>

          <div className="edu-spotlight-content">
            <span className="edu-eyebrow">
              <span className="edu-eyebrow-dot" aria-hidden="true" />
              Support Education
            </span>

            <h2 className="edu-title" id="edu-spotlight-title">
              Help Us Transform <span className="edu-title-accent">a Child&rsquo;s Life</span>
            </h2>

            <p className="edu-lead">
              Nourishing lives through every meal and ration kit &mdash; because no child
              should have to choose between a full plate and a classroom.
            </p>

            <div className="edu-give-card">
              <div className="edu-give-figure">
                <span className="edu-give-currency">&#8377;</span>
                <strong>1,250</strong>
                <span className="edu-give-period">/ month</span>
              </div>
              <div className="edu-give-copy">
                <strong>Sponsor a child&rsquo;s schooling</strong>
                <p>Your support gives education, hope and a brighter future to a child who needs it most.</p>
              </div>
            </div>

            <div className="edu-actions">
              <Link to="/donate" className="edu-btn-primary">
                Give Now
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link to="/mission-vidhya" className="edu-btn-ghost">
                Explore Mission Vidhya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EYE HEALTH PROGRAMME */}
      <section className="eye-health-slide" ref={eyeSectionRef}>
        <div className="eye-img">
          <img src="images/eye.jpeg" alt="Eye Health" />
        </div>
        <div className="eye-content">
          <span className="tag">Sevak Eye Health Programme</span>
          <h2>
            Protecting Vision <br />
            With Compassion
          </h2>
          <p>
            Being Sevak Charitable Trust believes prevention is better than cure.
            Through eye screenings, spectacles and cataract surgeries,
            we help thousands restore better eyesight.
          </p>
          <div className="stats">
            <div className="stat-box eye-stat">
              <h3 className="eye-count" data-count="9225">0+</h3>
              <span>Eye Screenings</span>
            </div>
            <div className="stat-box eye-stat">
              <h3 className="eye-count" data-count="5156">0+</h3>
              <span>People Refracted</span>
            </div>
            <div className="stat-box eye-stat">
              <h3 className="eye-count" data-count="4389">0+</h3>
              <span>Spectacles Dispensed</span>
            </div>
            <div className="stat-box eye-stat">
              <h3 className="eye-count" data-count="767">0+</h3>
              <span>Cataract Surgeries</span>
            </div>
          </div>
          <Link to="/donate" className="donate-btn">
            Donate Now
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
                {CAUSES.map((cause) => (
                  <article className="cause-card" key={`${loop}-${cause.title}`}>
                    <div className={`cause-img ${cause.image}`} />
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
     {/* IMPACT STORIES — EDITORIAL CAROUSEL */}
<section className="impact-stories">
  <div className="impact-stories-inner">
    <div className="impact-stories-heading">
      <div>
        <span className="impact-eyebrow">
          <span className="impact-eyebrow-line" />
          REAL PEOPLE. REAL CHANGE.
        </span>
        <h2>
          Stories That <span className="accent">Matter.</span>
        </h2>
        <p>Every initiative creates a story of hope, dignity and a better tomorrow.</p>
      </div>

      <div className="impact-heading-count">
        <span>{String(currentImpact + 1).padStart(2, '0')}</span>
        <i />
        <span>{String(10).padStart(2, '0')}</span>
      </div>
    </div>

    {[
      {
        title: 'Rozgaar Booth',
        category: 'LIVELIHOOD & EMPOWERMENT',
        description: 'Creating opportunities for people to build independent, dignified lives.',
        image: 'images/q1.jpeg',
        path: '/impact/rozgaar-booth',
      },
      {
        title: 'Baby Feeding Centre',
        category: 'MOTHER & CHILD CARE',
        description: 'Making public spaces more supportive for mothers and their little ones.',
        image: 'images/i6.jpg',
        path: '/impact/baby-feeding',
      },
      {
        title: 'Tricycle To Lifecycle',
        category: 'ACCESSIBILITY & INDEPENDENCE',
        description: 'Helping people move forward with greater freedom and independence.',
        image: 'images/b1.jpeg',
        path: '/impact/tricycle',
      },
      {
        title: 'Sewing Machine Distribution',
        category: 'SKILLS & SELF-EMPLOYMENT',
        description: 'Supporting livelihoods through practical tools and new opportunities.',
        image: 'images/i9.png',
        path: '/impact/sewing-machine',
      },
      {
        title: 'Flour Mill Distribution',
        category: 'LIVELIHOOD SUPPORT',
        description: 'Helping families take steps towards sustainable self-employment.',
        image: 'images/floormill.png',
        path: '/impact/flour-mill',
      },
      {
        title: 'Medical Support',
        category: 'HEALTHCARE & WELLNESS',
        description: 'Extending a helping hand to people facing medical challenges.',
        image: 'images/i5.jpg',
        path: '/impact/emergency-medical',
      },
      {
        title: 'Health To Hygiene',
        category: 'HEALTH & HYGIENE',
        description: 'Promoting better hygiene and healthier communities through meaningful action.',
        image: '/images/PO2.jpeg',
        path: '/impact/health-to-hygiene',
      },
      {
        title: 'Sanitary Pad Vending Machine',
        category: 'WOMEN’S HEALTH',
        description: 'Improving access to essential menstrual hygiene products.',
        image: 'images/i1.jpg',
        path: '/impact/sanitary-pad',
      },
      {
        title: 'Dialysis Centre',
        category: 'MEDICAL CARE',
        description: 'Supporting access to essential treatment for people in need.',
        image: '/images/imdv4.png',
        path: '/impact/dialysis-center',
      },
      {
        title: 'Bottle Crusher Machine',
        category: 'ENVIRONMENT & SUSTAINABILITY',
        description: 'Encouraging responsible recycling and cleaner public spaces.',
        image: 'images/i2.jpg',
        path: '/impact/bottle-crusher',
      },
    ].map((story, index, stories) => (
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
          <img src={story.image} alt={story.title} />

          <div className="impact-image-shade" />

          <span className="impact-image-index">
            STORY / {String(index + 1).padStart(2, '0')}
          </span>

          <span className="impact-image-open" aria-hidden="true">
            ↗
          </span>
        </Link>

        <div className="impact-feature-copy">
          <span className="impact-category">{story.category}</span>

          <h3>{story.title}</h3>

          <p>{story.description}</p>

          <Link to={story.path} className="impact-read-link">
            Explore this story <span aria-hidden="true">↗</span>
          </Link>

          <div className="impact-feature-bottom">
            <span>BEING SEVAK CHARITABLE TRUST</span>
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
                ←
              </button>

              <button
                type="button"
                aria-label="Next impact story"
                onClick={() =>
                  setCurrentImpact((currentImpact + 1) % stories.length)
                }
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}

    <div className="impact-story-picker" aria-label="Choose an impact story">
      {[
        { title: 'Rozgaar Booth', image: 'images/q1.jpeg' },
        { title: 'Baby Feeding Centre', image: 'images/i6.jpg' },
        { title: 'Tricycle To Lifecycle', image: 'images/b1.jpeg' },
        { title: 'Sewing Machine', image: 'images/i9.png' },
        { title: 'Flour Mill', image: 'images/floormill.png' },
        { title: 'Medical Support', image: 'images/i5.jpg' },
        { title: 'Health To Hygiene', image: '/images/PO2.jpeg' },
        { title: 'Sanitary Pad Vending', image: 'images/i1.jpg' },
        { title: 'Dialysis Centre', image: '/images/imdv4.png' },
        { title: 'Bottle Crusher', image: 'images/i2.jpg' },
      ].map((story, index) => (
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
            <img src={story.image} alt="" loading="lazy" />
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
          <div className="cause-card">
            <div className="cause-img cause-img-5"></div>
            <div className="cause-body">
              <h3>Mission Bezubaan</h3>
              <p>Animal feeding support, paw care services, and Pedigree distribution.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '78%' }}></div>
              </div>
              <div className="cause-meta"><span>78% Funded</span><span>₹2,34,000 raised</span></div>
              <Link to="/mission-bezubaan" className="cause-btn">Donate Now</Link>
            </div>
          </div>
          <div className="cause-card">
            <div className="cause-img cause-img-6"></div>
            <div className="cause-body">
              <h3>Project H2</h3>
              <p>Clean water and washroom facilities for schools.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '55%' }}></div>
              </div>
              <div className="cause-meta"><span>55% Funded</span><span>₹1,12,000 raised</span></div>
              <Link to="/mission-wellness" className="cause-btn">Donate Now</Link>
            </div>
          </div>
          <div className="cause-card">
            <div className="cause-img cause-img-7"></div>
            <div className="cause-body">
              <h3>Baby Feeding Booth</h3>
              <p>Safe and hygienic baby feeding booths for mothers and child care in government hospitals.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '91%' }}></div>
              </div>
              <div className="cause-meta"><span>91% Funded</span><span>₹3,08,000 raised</span></div>
              <Link to="/mission-aurat" className="cause-btn">Donate Now</Link>
            </div>
          </div>
          <div className="cause-card">
            <div className="cause-img cause-img-8"></div>
            <div className="cause-body">
              <h3>Sevak Niwas</h3>
              <p>provides housing, care and dignity to visually impaired individuals and families in need.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '63%' }}></div>
              </div>
              <div className="cause-meta"><span>63% Funded</span><span>₹1,74,000 raised</span></div>
              <Link to="/sevak-nivash" className="cause-btn">Donate Now</Link>
            </div>
          </div>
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
          <span className="celebrity-notes-eyebrow">
            <span className="celebrity-notes-eyebrow-dot" aria-hidden="true" />
            Words of Appreciation
          </span>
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
                  key={note.id}
                  src={note.image}
                  alt=""
                  loading="lazy"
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
            <span className="celebrity-stage-tag">In Their Words</span>

            <blockquote className="celebrity-stage-message" key={celebrityNotes[activeNote].id}>
              {celebrityNotes[activeNote].message}
            </blockquote>

            <ul className="celebrity-stage-meta">
              <li>
                <i className="fa-regular fa-heart" aria-hidden="true" />
                {celebrityNotes[activeNote].likes} likes
              </li>
              <li>
                <i className="fa-regular fa-comment" aria-hidden="true" />
                {celebrityNotes[activeNote].comments} comments
              </li>
            </ul>

            <div className="celebrity-stage-controls">
              <div className="celebrity-rail" role="tablist" aria-label="Choose a celebrity note">
                {celebrityNotes.map((note, i) => (
                  <button
                    key={note.id}
                    type="button"
                    role="tab"
                    aria-selected={i === activeNote}
                    aria-label={`Show note ${i + 1} of ${celebrityNotes.length}`}
                    className={`celebrity-rail-item${i === activeNote ? ' is-active' : ''}`}
                    onClick={() => setActiveNote(i)}
                  >
                    <img src={note.image} alt="" loading="lazy" />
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
              <span className="ms-eyebrow">
                <span className="ms-eyebrow-line" aria-hidden="true" />
                Urban Infrastructure Initiative
              </span>
              <h2 id="ms-title" className="ms-title">
                Transforming Metro Stations with Care &amp; Community
              </h2>
            </div>
            <p className="ms-lead">
              In partnership with metro authorities, Being Sevak Charitable Trust is dedicated to
              transforming metro stations into cleaner, safer, and more compassionate public spaces
              for every commuter.
            </p>
          </header>

          {/* PROCESS — the three steps as real HTML */}
          <ol className="ms-steps">
            {METRO_STEPS.map((s) => (
              <li className="ms-step" key={s.key}>
                <span className="ms-step-index" aria-hidden="true">{s.step}</span>
                <span className="ms-step-figure">
                  <img src={s.image} alt={s.alt} loading="lazy" decoding="async" />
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
              {METRO_INITIATIVES.map((item) => (
                <article className="ms-card" key={item.key}>
                  <span className="ms-card-figure">
                    <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                    <span className="ms-card-label">{item.title}</span>
                  </span>
                  <span className="ms-card-body">
                    <span className="ms-card-blurb">{item.blurb}</span>
                    <Link to={item.cta.to} className="ms-cta">
                      {item.cta.label}
                    </Link>
                  </span>
                </article>
              ))}
            </div>

            {/* NARRATIVE + STATS */}
            <div className="ms-content">
              <ul className="ms-stats">
                {METRO_STATS.map((stat) => (
                  <li className="ms-stat" key={stat.label}>
                    <span className="ms-stat-value">{stat.value}</span>
                    <span className="ms-stat-label">{stat.label}</span>
                  </li>
                ))}
              </ul>

              <ul className="ms-pillars">
                <li className="ms-pillar">
                  <span className="ms-pillar-icon" aria-hidden="true">
                    <i className="fas fa-broom" />
                  </span>
                  <span className="ms-pillar-body">
                    <strong className="ms-pillar-title">Cleaner Stations</strong>
                    <span className="ms-pillar-text">
                      Bottle crusher machines encourage responsible plastic disposal and turn waste
                      management into a community movement.
                    </span>
                  </span>
                </li>
                <li className="ms-pillar">
                  <span className="ms-pillar-icon" aria-hidden="true">
                    <i className="fas fa-hand-holding-heart" />
                  </span>
                  <span className="ms-pillar-body">
                    <strong className="ms-pillar-title">Women First</strong>
                    <span className="ms-pillar-text">
                      Digital sanitary pad vending machines give women commuters reliable access to
                      hygiene products, with dignity and confidence.
                    </span>
                  </span>
                </li>
                <li className="ms-pillar">
                  <span className="ms-pillar-icon" aria-hidden="true">
                    <i className="fas fa-city" />
                  </span>
                  <span className="ms-pillar-body">
                    <strong className="ms-pillar-title">People-Centric</strong>
                    <span className="ms-pillar-text">
                      Every initiative builds inclusive, people-first infrastructure that nurtures
                      social awareness and environmental responsibility.
                    </span>
                  </span>
                </li>
              </ul>

              <Link to="/mission-eco" className="ms-primary-cta">
                Support this initiative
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
            <img src="logo11.png" alt="Being Sevak Charitable Trust logo" />
          </div>
          <div className="promise-content">
            <h2>OUR PROMISE <span>TO YOU</span> :</h2>
            <p>
              Every donation you make helps us serve people with dignity,
              compassion, and transparency. Our mission is to bring hope,
              support, and positive change to communities in need through
              food distribution, healthcare, education, and humanitarian aid.
            </p>
            <p>
              We believe in creating impact with honesty and care. Together,
              we can build a better future and spread kindness to every life
              we touch.
            </p>
          </div>
        </div>
      </section>

      {/* OUR ACTIVITIES */}
      <section className="activities-section" aria-labelledby="activities-title">
        <header className="activities-head">
          <span className="activities-eyebrow">
            <span className="activities-eyebrow-dot" aria-hidden="true" />
            Our Impact in Action
          </span>
          <h2 id="activities-title">
            Our <span>Activities</span>
          </h2>
          <p>
            From daily meals and eye camps to skill support and clean-up drives &mdash;
            a glimpse of the work your kindness makes possible.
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
                {ACTIVITIES.map((activity) => (
                  <article className="activity-card" key={`${loop}-${activity.title}`}>
                    <img
                      src={activity.image}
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
          <span className="partners-eyebrow">
            <span className="partners-eyebrow-dot" aria-hidden="true" />
            Our Partners
          </span>
          <h2 id="partners-title">
            Our <span>Partners</span>
          </h2>
          <p>
            Organisations and institutions who stand with us in service &mdash;
            together, kindness reaches further.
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
                {PARTNER_LOGOS.map((src) => (
                  <div className="partner-chip" key={`${loop}-${src}`}>
                    <img src={`images/${src}`} alt="" loading="lazy" decoding="async" />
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
              <span className="imp-badge">
                <i className="fas fa-seedling" aria-hidden="true" />
                Since 2015 &middot; 11 Years of Impact
              </span>
              <h2 id="imp-title">11 Years of <span className="imp-title-accent">Impact</span></h2>
            </div>
            <p className="imp-sub">
              Since 2015, Being Sevak has been serving communities across India
            </p>
          </div>

          <ul className="imp-bento" role="list">
            {IMPACT_STATS.map((stat) => (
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
          <h2>What Our Donors Says</h2>
          <p>Voices of kindness that inspire our mission</p>
        </div>
        <div className="testimonial-track">
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>Supporting this NGO has been one of the most meaningful decisions of my life. Seeing smiles on children's faces and families getting support gives real happiness.</p>
            <div className="donor-info">
              <h4>Riya Sharma</h4>
              <span>Supportive Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>This organization is truly changing lives with honesty and dedication. Every donation reaches people who genuinely need help and care.</p>
            <div className="donor-info">
              <h4>Rahul Mehta</h4>
              <span>Monthly Contributor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>I feel proud to be connected with such a beautiful cause. The impact they create in education, food distribution, and healthcare is inspiring.</p>
            <div className="donor-info">
              <h4>Neha Patel</h4>
              <span>Kind Heart Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>Being part of this mission has been a blessing. The transparency and dedication of Being Sevak is remarkable.</p>
            <div className="donor-info">
              <h4>Amit Verma</h4>
              <span>Proud Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>I have seen the ground work they do. Every rupee is used wisely for those who truly need it.</p>
            <div className="donor-info">
              <h4>Priya Singh</h4>
              <span>Regular Contributor</span>
            </div>
          </div>
          {/* Duplicates for seamless loop */}
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>Supporting this NGO has been one of the most meaningful decisions of my life. Seeing smiles on children's faces and families getting support gives real happiness.</p>
            <div className="donor-info">
              <h4>Riya Sharma</h4>
              <span>Supportive Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>This organization is truly changing lives with honesty and dedication. Every donation reaches people who genuinely need help and care.</p>
            <div className="donor-info">
              <h4>Rahul Mehta</h4>
              <span>Monthly Contributor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>I feel proud to be connected with such a beautiful cause. The impact they create in education, food distribution, and healthcare is inspiring.</p>
            <div className="donor-info">
              <h4>Neha Patel</h4>
              <span>Kind Heart Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>Being part of this mission has been a blessing. The transparency and dedication of Being Sevak is remarkable.</p>
            <div className="donor-info">
              <h4>Amit Verma</h4>
              <span>Proud Donor</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote">❝</div>
            <p>I have seen the ground work they do. Every rupee is used wisely for those who truly need it.</p>
            <div className="donor-info">
              <h4>Priya Singh</h4>
              <span>Regular Contributor</span>
            </div>
          </div>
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
                key={m.id}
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
          <img src={monthData[currentMonthIdx].img} alt="Monthly Update" />
          <div className="month-modal-caption">{monthData[currentMonthIdx].label}</div>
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
            members={[
              { name: 'Digital Education Centre', bio: 'Bridging the digital divide with free computer literacy and online learning access.', tag: 'Education', mediaType: 'image', image: '/images/p12.jpg', bgColor: '#1A1A1A' },
              { name: 'Physiotherapy Centre', bio: 'Providing free physiotherapy and rehabilitation services for those in need.', tag: 'Health', mediaType: 'image', image: '/images/y1.jpeg', bgColor: '#0A192F' },
              { name: 'Blind Vivah', bio: 'Empowering visually impaired individuals through skill development and independent living.', tag: 'Empowerment', mediaType: 'image', image: '/images/Matrimonial.jpeg', bgColor: '#2C1D11' },
              { name: 'Rasoi Ghar', bio: 'Providing nutritious meals to underprivileged communities with dignity and care.', tag: 'Food', mediaType: 'image', image: '/images/r1.jpeg', bgColor: '#1A2E1A' },
              { name: 'Library Centre', bio: 'Establishing community libraries to promote reading and self-learning among underprivileged students.', tag: 'Education', mediaType: 'image', image: '/images/l2.jpeg', bgColor: '#1A1A2E' },
              { name: 'Women Empowerment & Self Employment Unit', bio: 'Providing skill training and livelihood opportunities for women to achieve financial independence.', tag: 'Empowerment', mediaType: 'image', image: '/images/t2.jpg', bgColor: '#2E1A1A' },
            ]}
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
              <h2>Stay <span className="accent">Connected</span></h2>
              <p>Get updates on our projects, campaigns and impact stories</p>
            </div>
            <div className="nl-form">
              <input type="email" placeholder="Enter your email address" className="nl-input" />
              <button className="nl-btn">SUBSCRIBE</button>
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
              <div className="b-mission-icon">{m.icon}</div>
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
