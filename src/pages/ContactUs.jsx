import { useEffect, useState } from 'react';
import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const OFFICES = [
  {
    name: 'Center Office',
    address:
      'Gokuldas Khimji Bunglow, 1st Floor, V.L. Road, Opp. Lata Hotel, Jethava Nagar, Kandivali (West), Mumbai, Maharashtra - 400067.',
  },
  {
    name: 'Mumbai Office',
    address:
      'New Delite CHS Ltd, A Wing, 4th Floor, Office No 401, Chandavarkar Road, Borivali West, Mumbai, Maharashtra, 400092.',
  },
  {
    name: 'Gujarat Office',
    address:
      'Bharat Min, Next to Maruti Mobile Home Guard Chowk, Home Guard Chowk Road, Dwarka, Gujarat, Pin-361335.',
  },
  {
    name: 'Tamil Nadu Office',
    address:
      'No:85, Tansi, opposite G.S.T Road, Marai Malai Nagar, Chengalpattu, Tamil Nadu, Pin-603209.',
  },
  {
    name: 'West Bengal Office',
    address:
      'Vill+po-Harishpur, P.S-Basirhat, Dist-North 24 Parganas, West Bengal, Pin-743412.',
  },
  {
    name: 'Uttar Pradesh Office',
    address:
      'Shop no 2, Sundar Complex, Sundar City, Chandrawal Bijnor Road, Near CRPF camp Sarojni Nagar, Lucknow UP, Pin-226002.',
  },
];

const BANKS = [
  {
    bank: 'Axis Bank',
    branch: 'Kandivali (West), Mumbai',
    account: '920010066029137',
    ifsc: 'UTIB0000201',
  },
  {
    bank: 'Saraswat Bank',
    branch: 'Kandivali (West), Mumbai',
    account: '130200100119387',
    ifsc: 'SRCB0000130',
  },
];

const SOCIALS = [
  { label: 'Facebook', icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/share/1P33YzE6HM/?mibextid=wwXIfr' },
  { label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/beingsevak?igsh=MTRjam5nNjU4a2w1Mw==' },
  { label: 'YouTube', icon: 'fab fa-youtube', href: 'https://youtube.com/@beingsevak?si=T_qcPUg699KmS8_2' },
  { label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/company/www-linkedin-cominshetashah2658ba102/' },
];

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [firstNameErr, setFirstNameErr] = useState('');
  const [lastNameErr, setLastNameErr] = useState('');
  const [phoneErr, setPhoneErr] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [messageErr, setMessageErr] = useState('');

  const showError = (setter) => {
    setTimeout(() => setter(''), 2000);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const els = Array.from(document.querySelectorAll('.ct-reveal'));
    els.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(26px)';
      el.style.transition = `opacity .6s cubic-bezier(.22, 1, .36, 1) ${i * 55}ms, transform .6s cubic-bezier(.22, 1, .36, 1) ${i * 55}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setFirstNameErr('');
    setLastNameErr('');
    setPhoneErr('');
    setEmailErr('');
    setMessageErr('');
    setFormSubmitted(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name || e.target.id]: e.target.value });
  };

  const handleFirstNameChange = (e) => {
    const val = e.target.value;
    if (/^[A-Za-z\s]*$/.test(val)) {
      setFormData({ ...formData, firstName: val });
      setFirstNameErr('');
    } else {
      setFirstNameErr('Invalid name');
      showError(setFirstNameErr);
    }
  };

  const handleLastNameChange = (e) => {
    const val = e.target.value;
    if (/^[A-Za-z\s]*$/.test(val)) {
      setFormData({ ...formData, lastName: val });
      setLastNameErr('');
    } else {
      setLastNameErr('Invalid name');
      showError(setLastNameErr);
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    if (val && !/^[A-Za-z0-9@.]+$/.test(val)) {
      setEmailErr('Invalid email');
      showError(setEmailErr);
      return;
    }
    setFormData({ ...formData, email: val });
    setEmailErr('');
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    if (!/^[0-9]*$/.test(val)) {
      setPhoneErr('Invalid');
      showError(setPhoneErr);
      return;
    }
    if (val.length > 10) {
      setPhoneErr('Phone number must contain 10 digits.');
      showError(setPhoneErr);
      return;
    }
    setFormData({ ...formData, phone: val });
    if (val.length === 10 && !/^[6-9]/.test(val)) {
      setPhoneErr('Mobile number must start with 6, 7, 8 or 9');
      showError(setPhoneErr);
    } else if (val.length > 0 && val.length < 10) {
      setPhoneErr('Phone number must contain 10 digits.');
    } else {
      setPhoneErr('');
    }
  };

  const handleMessageChange = (e) => {
    const val = e.target.value;
    if (val.length <= 100) {
      setFormData({ ...formData, message: val });
      setMessageErr('');
    } else {
      setMessageErr('Only 100 characters accept');
      showError(setMessageErr);
    }
  };

  return (
    <div className="ct-page">
      <style>{`
        .ct-page {
          --ct-navy: #03163e;
          --ct-navy-2: #0a3562;
          --ct-cyan: #00a3da;
          --ct-cyan-deep: #0285c3;
          --ct-ink: #12233a;
          --ct-muted: #5b6b7b;
          --ct-line: #e2edf5;
          --ct-soft: #f4f9fc;
          --ct-green: #1f9d5a;
          font-family: 'Open Sans', 'Segoe UI', sans-serif;
          color: var(--ct-ink);
          background:
            radial-gradient(820px 380px at 8% -6%, rgba(0, 163, 218, 0.10), transparent 62%),
            radial-gradient(700px 380px at 96% 2%, rgba(212, 175, 55, 0.08), transparent 58%),
            #fff;
          overflow-x: clip;
        }
        .ct-page *,
        .ct-page *::before,
        .ct-page *::after { box-sizing: border-box; }
        .ct-page h1,
        .ct-page h2,
        .ct-page h3,
        .ct-page h4,
        .ct-page p { margin: 0; }
        .ct-page p { text-align: left; }
        .ct-page a { text-decoration: none; }
        .ct-page ul { margin: 0; padding: 0; list-style: none; }

        .ct-wrap { width: min(1180px, 91%); margin: 0 auto; }

        /* ---------------- Intro ---------------- */
        .ct-intro { padding: clamp(44px, 6vw, 74px) 0 0; text-align: center; }

        .ct-kicker {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 15px;
          border-radius: 999px;
          background: rgba(0, 163, 218, 0.09);
          border: 1px solid rgba(0, 163, 218, 0.18);
          color: var(--ct-cyan-deep);
          font-family: 'Montserrat', sans-serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .ct-kicker::before {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--ct-cyan);
          box-shadow: 0 0 0 4px rgba(0, 163, 218, 0.16);
        }

        .ct-intro h2 {
          margin: 18px auto 0;
          max-width: 780px;
          font-family: 'Montserrat', sans-serif;
          font-weight: 800;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.15;
          letter-spacing: -0.015em;
          color: var(--ct-navy);
        }
        .ct-intro h2 span { color: var(--ct-cyan); }

        .ct-intro-text {
          margin: 16px auto 0;
          max-width: 640px;
          font-size: clamp(14.5px, 1.5vw, 16px);
          line-height: 1.75;
          color: var(--ct-muted);
        }

        .ct-quick {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }
        .ct-quick a,
        .ct-quick span {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          border-radius: 999px;
          background: #fff;
          border: 1px solid var(--ct-line);
          box-shadow: 0 10px 28px -22px rgba(3, 22, 62, 0.5);
          color: var(--ct-ink);
          font-size: 13.5px;
          font-weight: 600;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
        }
        .ct-quick a:hover,
        .ct-quick span:hover {
          transform: translateY(-2px);
          border-color: rgba(0, 163, 218, 0.45);
          color: var(--ct-cyan-deep);
          box-shadow: 0 16px 32px -20px rgba(0, 163, 218, 0.55);
        }
        .ct-quick i { color: var(--ct-cyan); font-size: 14px; }

        /* ---------------- Main grid ---------------- */
        .ct-main { padding: clamp(34px, 5vw, 56px) 0 clamp(54px, 7vw, 82px); }

        .ct-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          gap: clamp(20px, 3vw, 30px);
          align-items: start;
        }

        .ct-card {
          background: #fff;
          border: 1px solid var(--ct-line);
          border-radius: 26px;
          box-shadow: 0 26px 60px -42px rgba(3, 22, 62, 0.45);
        }

        .ct-form-card { padding: clamp(24px, 3.2vw, 40px); }

        .ct-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(0, 163, 218, 0.08);
          color: var(--ct-cyan-deep);
          font-family: 'Montserrat', sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .ct-tag i { font-size: 11px; }

        .ct-card-head h3 {
          margin-top: 12px;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(22px, 2.4vw, 28px);
          font-weight: 800;
          line-height: 1.2;
          color: var(--ct-navy);
        }
        .ct-card-head p {
          margin-top: 8px;
          color: var(--ct-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        /* ---------------- Form ---------------- */
        .ct-form { display: grid; gap: 16px; margin-top: 26px; }

        .ct-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .ct-field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
        .ct-field label {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--ct-navy);
        }
        .ct-field label span { color: #e21f3f; }

        .ct-field input,
        .ct-field select,
        .ct-field textarea {
          width: 100%;
          padding: 13px 15px;
          border: 1.5px solid var(--ct-line);
          border-radius: 14px;
          background: #f9fcfe;
          color: var(--ct-ink);
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .ct-field textarea { min-height: 132px; resize: vertical; line-height: 1.65; }
        .ct-field input::placeholder,
        .ct-field textarea::placeholder { color: #9aabb9; }

        .ct-field input:focus,
        .ct-field select:focus,
        .ct-field textarea:focus {
          border-color: var(--ct-cyan);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(0, 163, 218, 0.12);
        }

        .ct-hint-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .ct-count { margin-left: auto; color: #8fa1b0; font-size: 11.5px; }
        .ct-err { color: #e21f3f; font-size: 12px; font-weight: 600; }

        .ct-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          margin-top: 4px;
          padding: 15px 22px;
          border: 0;
          border-radius: 999px;
          background: linear-gradient(135deg, #00b4ef 0%, var(--ct-cyan) 45%, var(--ct-cyan-deep) 100%);
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.03em;
          cursor: pointer;
          box-shadow: 0 18px 34px -18px rgba(0, 163, 218, 0.8);
          transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
        }
        .ct-submit:hover {
          transform: translateY(-2px);
          filter: brightness(1.03);
          box-shadow: 0 24px 40px -18px rgba(0, 163, 218, 0.9);
        }
        .ct-submit:active { transform: translateY(0); }

        .ct-success {
          margin-top: 26px;
          padding: 36px 24px;
          border: 1px solid #cbefd8;
          border-radius: 20px;
          background: #f3fcf6;
          text-align: center;
        }
        .ct-success-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          margin: 0 auto 16px;
          border-radius: 50%;
          background: #dff7e8;
          color: var(--ct-green);
          font-size: 22px;
        }
        .ct-success h4 {
          font-family: 'Montserrat', sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: #14683c;
        }
        .ct-success p {
          margin-top: 8px;
          color: #3d6b53;
          font-size: 13.5px;
          line-height: 1.7;
          text-align: center;
        }
        .ct-success button {
          margin-top: 20px;
          padding: 11px 22px;
          border: 1px solid #b9e6c9;
          border-radius: 999px;
          background: #fff;
          color: #14683c;
          font-family: 'Montserrat', sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .ct-success button:hover { background: #e9faf0; transform: translateY(-1px); }

        /* ---------------- Side panel ---------------- */
        .ct-side { display: grid; gap: 18px; }

        .ct-panel {
          position: relative;
          overflow: hidden;
          padding: clamp(26px, 3vw, 34px);
          border-radius: 26px;
          color: #fff;
          background:
            radial-gradient(380px 220px at 100% 0%, rgba(0, 163, 218, 0.55), transparent 70%),
            linear-gradient(160deg, #0a3562 0%, #03163e 78%);
          box-shadow: 0 30px 60px -38px rgba(3, 22, 62, 0.85);
        }
        .ct-panel::after {
          content: '';
          position: absolute;
          right: -60px;
          bottom: -80px;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.10);
          box-shadow: 0 0 0 34px rgba(255, 255, 255, 0.04);
          pointer-events: none;
        }
        .ct-panel .ct-kicker {
          background: rgba(255, 255, 255, 0.10);
          border-color: rgba(255, 255, 255, 0.18);
          color: #bfe9fb;
        }
        .ct-panel .ct-kicker::before {
          background: #4dd6ff;
          box-shadow: 0 0 0 4px rgba(77, 214, 255, 0.18);
        }
        .ct-panel h3 {
          position: relative;
          margin-top: 16px;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(21px, 2.2vw, 26px);
          font-weight: 800;
          line-height: 1.25;
        }
        .ct-panel > p {
          position: relative;
          margin-top: 10px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 13.5px;
          line-height: 1.7;
        }

        .ct-rows { position: relative; display: grid; gap: 15px; margin-top: 24px; }
        .ct-contact-row { display: flex; align-items: flex-start; gap: 13px; }
        .ct-contact-row .ct-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.10);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #7fe1ff;
          font-size: 15px;
        }
        .ct-contact-row > div { min-width: 0; }
        .ct-contact-row span {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.11em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
        }
        .ct-contact-row a,
        .ct-contact-row strong {
          display: inline-block;
          margin-top: 3px;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }
        .ct-contact-row a:hover { color: #7fe1ff; }

        .ct-socials {
          position: relative;
          display: flex;
          gap: 9px;
          margin-top: 26px;
          padding-top: 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }
        .ct-socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.09);
          border: 1px solid rgba(255, 255, 255, 0.13);
          color: #fff;
          font-size: 14px;
          transition: transform 0.3s ease, background 0.3s ease;
        }
        .ct-socials a:hover { transform: translateY(-3px); background: var(--ct-cyan); border-color: var(--ct-cyan); }

        .ct-assure {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 22px 24px;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(0, 163, 218, 0.08), rgba(0, 163, 218, 0.02));
          border: 1px solid rgba(0, 163, 218, 0.18);
        }
        .ct-assure .ct-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #fff;
          color: var(--ct-cyan);
          font-size: 15px;
          box-shadow: 0 12px 24px -16px rgba(3, 22, 62, 0.5);
        }
        .ct-assure h4 {
          font-family: 'Montserrat', sans-serif;
          font-size: 14.5px;
          font-weight: 700;
          color: var(--ct-navy);
        }
        .ct-assure p { margin-top: 4px; font-size: 12.8px; line-height: 1.65; color: var(--ct-muted); }

        /* ---------------- Section heading ---------------- */
        .ct-sec-head { max-width: 640px; margin: 0 auto; text-align: center; }
        .ct-sec-head h2 {
          margin-top: 14px;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800;
          line-height: 1.2;
          color: var(--ct-navy);
        }
        .ct-sec-head p {
          margin-top: 10px;
          color: var(--ct-muted);
          font-size: 14.5px;
          line-height: 1.7;
          text-align: center;
        }

        /* ---------------- Offices ---------------- */
        .ct-offices {
          padding: clamp(52px, 7vw, 84px) 0;
          background: linear-gradient(180deg, #f4f9fc 0%, #eef7fc 100%);
          border-top: 1px solid #e6f1f8;
          border-bottom: 1px solid #e6f1f8;
        }
        .ct-office-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 34px;
        }
        .ct-office {
          padding: 24px 22px;
          border-radius: 20px;
          background: #fff;
          border: 1px solid #e3eef6;
          box-shadow: 0 16px 36px -32px rgba(3, 22, 62, 0.5);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .ct-office:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 163, 218, 0.4);
          box-shadow: 0 26px 44px -30px rgba(3, 22, 62, 0.45);
        }
        .ct-office .ct-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(0, 163, 218, 0.1);
          color: var(--ct-cyan-deep);
          font-size: 16px;
        }
        .ct-office h3 {
          margin-top: 14px;
          font-family: 'Montserrat', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--ct-navy);
        }
        .ct-office p { margin-top: 6px; font-size: 12.8px; line-height: 1.65; color: var(--ct-muted); }

        /* ---------------- Bank details ---------------- */
        .ct-bank { padding: clamp(50px, 6vw, 78px) 0 0; }
        .ct-bank-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 30px; }
        .ct-bank-card {
          padding: 26px;
          border-radius: 20px;
          background: #fff;
          border: 1px solid var(--ct-line);
          box-shadow: 0 20px 40px -36px rgba(3, 22, 62, 0.5);
        }
        .ct-bank-card header { display: flex; align-items: center; gap: 13px; }
        .ct-bank-card .ct-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.12);
          color: #a9861d;
          font-size: 16px;
        }
        .ct-bank-card h3 {
          font-family: 'Montserrat', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--ct-navy);
        }
        .ct-bank-card header p { margin-top: 2px; font-size: 12px; color: var(--ct-muted); }
        .ct-bank-card dl { display: grid; gap: 10px; margin: 18px 0 0; }
        .ct-bank-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 14px;
          padding-bottom: 10px;
          border-bottom: 1px dashed #e8f1f7;
          font-size: 13px;
        }
        .ct-bank-row:last-child { padding-bottom: 0; border-bottom: 0; }
        .ct-bank-row dt { color: #8799a8; font-weight: 600; }
        .ct-bank-row dd {
          margin: 0;
          color: var(--ct-ink);
          font-family: ui-monospace, 'SFMono-Regular', Consolas, monospace;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-align: right;
          overflow-wrap: anywhere;
        }

        /* ---------------- Map ---------------- */
        .ct-map-sec { padding: clamp(50px, 6vw, 80px) 0; }
        .ct-map-card {
          position: relative;
          margin-top: 30px;
          border-radius: 26px;
          overflow: hidden;
          border: 1px solid var(--ct-line);
          background: #eaf2f8;
          box-shadow: 0 30px 60px -45px rgba(3, 22, 62, 0.55);
        }
        .ct-map-card iframe {
          display: block;
          width: 100%;
          height: clamp(300px, 38vw, 430px);
          border: 0;
          filter: saturate(0.92);
        }
        .ct-map-badge {
          position: absolute;
          left: 20px;
          bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(8px);
          box-shadow: 0 14px 30px -18px rgba(3, 22, 62, 0.6);
          color: var(--ct-muted);
          font-size: 12px;
          line-height: 1.4;
        }
        .ct-map-badge .ct-ic {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(0, 163, 218, 0.12);
          color: var(--ct-cyan-deep);
          font-size: 14px;
        }
        .ct-map-badge strong { display: block; color: var(--ct-navy); font-family: 'Montserrat', sans-serif; font-size: 12.5px; }

        /* ---------------- Responsive ---------------- */
        @media (max-width: 980px) {
          .ct-grid { grid-template-columns: 1fr; }
          .ct-offices .ct-office-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 720px) {
          .ct-row { grid-template-columns: 1fr; }
          .ct-bank-grid { grid-template-columns: 1fr; }
          .ct-quick { gap: 9px; }
          .ct-quick a, .ct-quick span { width: 100%; justify-content: center; }
          .ct-map-badge { left: 12px; bottom: 12px; right: 12px; }
        }
        @media (max-width: 560px) {
          .ct-offices .ct-office-grid { grid-template-columns: 1fr; }
          .ct-form-card { padding: 22px 18px; }
          .ct-panel { padding: 24px 20px; }
          .ct-bank-card { padding: 22px 20px; }
          .ct-assure { padding: 20px; }
          .ct-intro { padding-top: 38px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ct-page *,
          .ct-page *::before,
          .ct-page *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }
        }
      `}</style>

      <InvolvedStrip title="Get in Touch" />

      <section className="ct-intro">
        <div className="ct-wrap">
          <span className="ct-kicker">We're here to help</span>
          <h2>
            Let's build something <span>good</span>, together.
          </h2>
          <p className="ct-intro-text">
            Questions, ideas, volunteering or partnerships — reach out and our team will get back
            to you within one working day.
          </p>

          <div className="ct-quick">
            <a href="tel:+918879035035">
              <i className="fas fa-phone-alt" aria-hidden="true" /> +91 8879035035
            </a>
            <a href="mailto:being.sevak@gmail.com">
              <i className="fas fa-envelope" aria-hidden="true" /> being.sevak@gmail.com
            </a>
            <span>
              <i className="fas fa-clock" aria-hidden="true" /> Mon – Sat · 10:00 AM – 6:30 PM
            </span>
          </div>
        </div>
      </section>

      <section className="ct-main">
        <div className="ct-wrap">
          <div className="ct-grid">
            <div className="ct-card ct-form-card ct-reveal">
              <div className="ct-card-head">
                <span className="ct-tag">
                  <i className="fas fa-paper-plane" aria-hidden="true" /> Message us
                </span>
                <h3>Send us a message</h3>
                <p>Fill in the form below and our team will get back to you within 24 hours.</p>
              </div>

              {!formSubmitted ? (
                <form className="ct-form" onSubmit={handleSubmit}>
                  <div className="ct-row">
                    <div className="ct-field">
                      <label htmlFor="cf_name">
                        First name <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="cf_name"
                        name="firstName"
                        placeholder="Your first name"
                        value={formData.firstName}
                        onChange={handleFirstNameChange}
                        autoComplete="given-name"
                        required
                      />
                      {firstNameErr && <span className="ct-err">{firstNameErr}</span>}
                    </div>
                    <div className="ct-field">
                      <label htmlFor="cf_lname">Last name</label>
                      <input
                        type="text"
                        id="cf_lname"
                        name="lastName"
                        placeholder="Your last name"
                        value={formData.lastName}
                        onChange={handleLastNameChange}
                        autoComplete="family-name"
                      />
                      {lastNameErr && <span className="ct-err">{lastNameErr}</span>}
                    </div>
                  </div>

                  <div className="ct-row">
                    <div className="ct-field">
                      <label htmlFor="cf_email">
                        Email <span>*</span>
                      </label>
                      <input
                        type="email"
                        id="cf_email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleEmailChange}
                        autoComplete="email"
                        required
                      />
                      {emailErr && <span className="ct-err">{emailErr}</span>}
                    </div>
                    <div className="ct-field">
                      <label htmlFor="cf_phone">
                        Phone <span>*</span>
                      </label>
                      <input
                        type="tel"
                        id="cf_phone"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        autoComplete="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                      />
                      {phoneErr && <span className="ct-err">{phoneErr}</span>}
                    </div>
                  </div>

                  <div className="ct-field">
                    <label htmlFor="cf_subject">
                      Subject <span>*</span>
                    </label>
                    <select
                      id="cf_subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="Volunteer">Volunteer Enquiry</option>
                      <option value="Donation">Donation Related</option>
                      <option value="Collaboration">Collaboration / Partnership</option>
                      <option value="Feedback">Feedback / Suggestion</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="ct-field">
                    <label htmlFor="cf_message">
                      Message <span>*</span>
                    </label>
                    <textarea
                      id="cf_message"
                      name="message"
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={handleMessageChange}
                      maxLength={100}
                      required
                    />
                    <div className="ct-hint-row">
                      <span className="ct-err">{messageErr}</span>
                      <span className="ct-count">{formData.message.length}/100</span>
                    </div>
                  </div>

                  <button type="submit" className="ct-submit">
                    <i className="fas fa-paper-plane" aria-hidden="true" /> Send message
                  </button>
                </form>
              ) : (
                <div className="ct-success" role="status" aria-live="polite">
                  <span className="ct-success-ic">
                    <i className="fas fa-check" aria-hidden="true" />
                  </span>
                  <h4>Message sent</h4>
                  <p>
                    Thank you{formData.firstName ? `, ${formData.firstName}` : ''}. We've received
                    your message and will get back to you within 24 hours.
                  </p>
                  <button type="button" onClick={handleReset}>
                    Send another message
                  </button>
                </div>
              )}
            </div>

            <aside className="ct-side">
              <div className="ct-panel ct-reveal">
                <span className="ct-kicker">Direct line</span>
                <h3>Talk to a real person</h3>
                <p>Questions about our work, volunteering or partnerships? We're happy to help.</p>

                <div className="ct-rows">
                  <div className="ct-contact-row">
                    <span className="ct-ic">
                      <i className="fas fa-phone-alt" aria-hidden="true" />
                    </span>
                    <div>
                      <span>Call us</span>
                      <a href="tel:+918879035035">+91 8879035035</a>
                    </div>
                  </div>
                  <div className="ct-contact-row">
                    <span className="ct-ic">
                      <i className="fas fa-envelope" aria-hidden="true" />
                    </span>
                    <div>
                      <span>Email us</span>
                      <a href="mailto:being.sevak@gmail.com">being.sevak@gmail.com</a>
                    </div>
                  </div>
                  <div className="ct-contact-row">
                    <span className="ct-ic">
                      <i className="fas fa-map-marker-alt" aria-hidden="true" />
                    </span>
                    <div>
                      <span>Head office</span>
                      <strong>Kandivali West, Mumbai</strong>
                    </div>
                  </div>
                </div>

                <div className="ct-socials">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <i className={social.icon} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="ct-assure ct-reveal">
                <span className="ct-ic">
                  <i className="fas fa-clock" aria-hidden="true" />
                </span>
                <div>
                  <h4>Quick response, real answers</h4>
                  <p>
                    We reply to every message within one working day, Monday to Saturday,
                    10:00 AM – 6:30 PM.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="ct-offices">
        <div className="ct-wrap">
          <div className="ct-sec-head ct-reveal">
            <span className="ct-kicker">Across India</span>
            <h2>Our offices</h2>
            <p>Six teams, one mission — find the office closest to you.</p>
          </div>

          <div className="ct-office-grid">
            {OFFICES.map((office) => (
              <article className="ct-office ct-reveal" key={office.name}>
                <span className="ct-ic">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" />
                </span>
                <h3>{office.name}</h3>
                <p>{office.address}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-bank">
        <div className="ct-wrap">
          <div className="ct-sec-head ct-reveal">
            <span className="ct-kicker">Support our work</span>
            <h2>Donation bank details</h2>
            <p>
              Prefer a direct transfer? Use the account details below — every contribution goes
              towards our on-ground programmes.
            </p>
          </div>

          <div className="ct-bank-grid">
            {BANKS.map((bank) => (
              <article className="ct-bank-card ct-reveal" key={bank.bank}>
                <header>
                  <span className="ct-ic">
                    <i className="fas fa-university" aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{bank.bank}</h3>
                    <p>{bank.branch}</p>
                  </div>
                </header>
                <dl>
                  <div className="ct-bank-row">
                    <dt>Account no.</dt>
                    <dd>{bank.account}</dd>
                  </div>
                  <div className="ct-bank-row">
                    <dt>IFSC</dt>
                    <dd>{bank.ifsc}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-map-sec">
        <div className="ct-wrap">
          <div className="ct-sec-head ct-reveal">
            <span className="ct-kicker">Visit us</span>
            <h2>Find us in Mumbai</h2>
            <p>Drop by our head office in Kandivali West — we'd love to meet you.</p>
          </div>

          <div className="ct-map-card ct-reveal">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609981036!2d72.74109991096822!3d19.082197838769528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5c0d2c4a1c8b8b0b!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2s!4v1"
              allowFullScreen
              loading="lazy"
              title="Google Maps — Mumbai head office"
            />
            <div className="ct-map-badge">
              <span className="ct-ic">
                <i className="fas fa-location-dot" aria-hidden="true" />
              </span>
              <div>
                <strong>Head office</strong>
                Kandivali West, Mumbai
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
