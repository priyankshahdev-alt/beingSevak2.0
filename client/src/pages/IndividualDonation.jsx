import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const UNIT_PRICE = { annapurna: 500, vidhya: 400, aurat: 300, atma: 600, bezubaan: 200 };

const missions = [
  { key: 'annapurna', icon: 'fa-wheat-awn', tag: 'Nutrition', name: 'Mission Annapurna', desc: 'Dry ration kits & mid-day meals for visually impaired & underprivileged individuals.' },
  { key: 'vidhya', icon: 'fa-book-open', tag: 'Education', name: 'Mission Vidhya', desc: 'Free digital education, writing pads & stationery kits for children who need them.' },
  { key: 'aurat', icon: 'fa-hand-holding-heart', tag: 'Dignity', name: 'Mission Aurat', desc: 'Sanitary pad & hygiene kit distribution for underprivileged women.' },
  { key: 'atma', icon: 'fa-briefcase', tag: 'Livelihood', name: 'Mission Atma Nirbhar', desc: 'Rozgaar booths, wheelchairs, tricycles, sewing machines & flour mills for self-reliance.' },
  { key: 'bezubaan', icon: 'fa-paw', tag: 'Compassion', name: 'Mission Bezubaan', desc: 'Animal feeding centres with biscuits, milk & pedigrees for stray animals.' },
];

const STEPS = [
  {
    icon: 'fa-hand-pointer',
    title: 'Pick a cause',
    desc: 'Choose one or more missions that speak to you. Every mission has a clear per-unit cost.',
  },
  {
    icon: 'fa-basket-shopping',
    title: 'Build your basket',
    desc: 'Adjust the quantity of each item. Your total updates instantly - no hidden charges.',
  },
  {
    icon: 'fa-shield-heart',
    title: 'Give securely',
    desc: 'Pay through Razorpay by card, UPI or Google Pay. Your details stay safe.',
  },
];

const TRUST = [
  { icon: 'fa-receipt', title: '80G tax benefit', desc: 'Your contribution may be eligible for tax exemption under Section 80G.' },
  { icon: 'fa-lock', title: 'Secure payments', desc: 'All payments are processed securely through Razorpay - we never store card details.' },
  { icon: 'fa-eye', title: 'Transparent giving', desc: 'Every mission has a defined unit cost, so you know exactly what your money supports.' },
];

export default function IndividualDonation() {
  const [basketOpen, setBasketOpen] = useState(false);
  const [cartQty, setCartQty] = useState({ annapurna: 0, vidhya: 0, aurat: 0, atma: 0, bezubaan: 0 });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [showEmptyMsg, setShowEmptyMsg] = useState(false);
  const [phoneErr, setPhoneErr] = useState('');
  const panelRef = useRef(null);

  const addMission = (key) => {
    setCartQty(prev => ({ ...prev, [key]: 1 }));
  };

  const removeMission = (key) => {
    setCartQty(prev => ({ ...prev, [key]: 0 }));
  };

  const changeQty = (key, delta) => {
    setCartQty(prev => ({ ...prev, [key]: Math.max(1, prev[key] + delta) }));
  };

  const total = Object.keys(cartQty).reduce((s, k) => s + cartQty[k] * UNIT_PRICE[k], 0);
  const itemCount = Object.values(cartQty).reduce((sum, qty) => sum + qty, 0);

  const cartSummary = () => Object.entries(cartQty)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => key + 'x' + qty)
    .join(', ');

  useEffect(() => {
    if (!basketOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => {
      panelRef.current?.querySelector('.basket-close')?.focus();
    }, 60);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setBasketOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [basketOpen]);

  const proceedDonate = () => {
    if (total === 0) {
      setShowEmptyMsg(true);
      setTimeout(() => setShowEmptyMsg(false), 3000);
      return;
    }
    if (!name) { alert('Please enter your name.'); return; }
    if (!email) { alert('Please enter your email.'); return; }
    if (!phone || phone.length !== 10) { alert('Please enter a valid 10-digit phone number.'); return; }
    const items = cartSummary();
    const rzp = new window.Razorpay({
      key: 'rzp_live_StUN8QoR2STezo',
      amount: total * 100,
      currency: 'INR',
      name: 'Being Sevak Charitable Trust',
      description: 'Donation - ' + items,
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp',
      handler: function (response) {
        window.location.href = 'payment/success.html?payment_id=' + response.razorpay_payment_id + '&amount=' + total + '&name=' + encodeURIComponent(name);
      },
      prefill: { name, email, contact: '+91' + phone },
      notes: { missions: items },
      theme: { color: '#315371' }
    });
    rzp.on('payment.failed', function (response) {
      window.location.href = 'payment/failure.html?error=' + encodeURIComponent(response.error.description);
    });
    rzp.open();
  };

  const handleGooglePay = () => {
    if (total === 0) {
      setShowEmptyMsg(true);
      setTimeout(() => setShowEmptyMsg(false), 3000);
      return;
    }
    if (!name) { alert('Please enter your name.'); return; }
    if (!email) { alert('Please enter your email.'); return; }
    if (!phone || phone.length !== 10) { alert('Please enter a valid 10-digit phone number.'); return; }
    const items = cartSummary();
    const rzp = new window.Razorpay({
      key: 'rzp_live_StUN8QoR2STezo',
      amount: total * 100,
      currency: 'INR',
      name: 'Being Sevak Charitable Trust',
      description: 'Donation - ' + items,
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp',
      handler: function (response) {
        window.location.href = 'payment/success.html?payment_id=' + response.razorpay_payment_id + '&amount=' + total + '&name=' + encodeURIComponent(name);
      },
      prefill: { name, email, contact: '+91' + phone },
      notes: { missions: items },
      theme: { color: '#315371' },
      config: { display: { blocks: { upi: { instruments: [{ method: 'upi' }] } }, preferences: { show_default_blocks: true } } }
    });
    rzp.on('payment.failed', function (response) {
      window.location.href = 'payment/failure.html?error=' + encodeURIComponent(response.error.description);
    });
    rzp.open();
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    if (!/^[0-9]*$/.test(val)) {
      setPhoneErr('Only numeric characters accept');
      setTimeout(() => setPhoneErr(''), 2000);
      return;
    }
    if (val.length > 10) {
      setPhoneErr('Only 10 digits allowed');
      setTimeout(() => setPhoneErr(''), 2000);
      return;
    }
    setPhone(val);
    if (val.length === 10 && !/^[6-9]/.test(val)) {
      setPhoneErr('Mobile number must start with 6, 7, 8 or 9');
      setTimeout(() => setPhoneErr(''), 2000);
    } else {
      setPhoneErr('');
    }
  };

  return (
    <div className="gi-page gi-donate">
      <InvolvedStrip title="Individual Donation" />

      <section className="gi-section gi-anchor" id="missions">
        <div className="gi-wrap">
          <div className="gi-section-top">
            <div className="gi-head">
              <h2>Five missions. <span>One big heart.</span></h2>
              <p>Pick a mission and add it to your basket. You can give to more than one cause in a single checkout.</p>
            </div>
            <a href="#how" className="gi-link-arrow">
              How your donation works <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
          </div>

          <div className="gi-missions">
            {missions.map((mission) => {
              const qty = cartQty[mission.key];
              return (
                <article className={`gi-mission${qty > 0 ? ' is-added' : ''}`} key={mission.key}>
                  <div className="gi-mission__icon" aria-hidden="true">
                  <i className={`fas ${mission.icon}`} />
                </div>
                  <h3>{mission.name}</h3>
                  <p>{mission.desc}</p>
                  <div className="gi-mission__foot">
                    <div className="gi-price">
                      <strong>&#8377;{UNIT_PRICE[mission.key].toLocaleString('en-IN')}</strong>
                      <span>{mission.tag}</span>
                    </div>
                    {qty > 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="gi-stepper">
                          <button type="button" onClick={() => changeQty(mission.key, -1)} aria-label={`Decrease ${mission.name} quantity`}>
                            <i className="fas fa-minus" aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{qty}</span>
                          <button type="button" onClick={() => changeQty(mission.key, 1)} aria-label={`Increase ${mission.name} quantity`}>
                            <i className="fas fa-plus" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="gi-mission-remove"
                          onClick={() => removeMission(mission.key)}
                          aria-label={`Remove ${mission.name} from basket`}
                        >
                          <i className="fas fa-xmark" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <button type="button" className="gi-add" onClick={() => addMission(mission.key)} aria-label={`Add ${mission.name} to basket`}>
                        Add <i className="fas fa-plus" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="gi-basket-bar">
            <div className="gi-basket-bar__info">
              <i className="fas fa-basket-shopping" aria-hidden="true" />
              <div>
                <strong>
                  {itemCount === 0 ? 'Your basket is empty' : `${itemCount} item${itemCount > 1 ? 's' : ''} · ₹${total.toLocaleString('en-IN')}`}
                </strong>
                <span>{itemCount === 0 ? 'Add a mission above to get started.' : 'Review your basket and complete your donation.'}</span>
              </div>
            </div>
            <div className="gi-basket-bar__actions">
              <a href="#missions" className="gi-btn gi-btn--outline gi-btn--sm">Keep browsing</a>
              <button type="button" className="gi-btn gi-btn--primary gi-btn--sm" onClick={() => setBasketOpen(true)}>
                Review basket <i className="fas fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="gi-section gi-section--soft gi-anchor" id="how">
        <div className="gi-wrap">
          <div className="gi-head gi-head--center">
            <h2>Three steps to <span>real impact</span></h2>
            <p>Simple, transparent, and secure - from the moment you choose a cause to the moment it reaches someone.</p>
          </div>

          <div className="gi-steps" style={{ marginTop: 'clamp(30px, 4vw, 44px)' }}>
            {STEPS.map((step, index) => (
              <article className="gi-step" key={step.title}>
                <span className="gi-step__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="gi-icon"><i className={`fas ${step.icon}`} aria-hidden="true" /></span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="gi-trust" style={{ marginTop: '18px' }}>
            {TRUST.map((item) => (
              <div className="gi-card" key={item.title}>
                <span className="gi-icon"><i className={`fas ${item.icon}`} aria-hidden="true" /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gi-section" style={{ paddingTop: 0 }}>
        <div className="gi-wrap">
          <div className="gi-cta">
            <div className="gi-cta__row">
              <div>
                <h2 style={{ marginTop: '14px' }}>Every kind of kindness <span>counts</span></h2>
                <p>Prefer a one-time gift without choosing a mission? Use Quick Donate, or reach out and our team will guide you.</p>
                <div className="gi-cta__actions">
                  <Link to="/quick-donate" className="gi-btn gi-btn--primary">
                    Quick donate <i className="fas fa-heart" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="gi-btn gi-btn--ghost">
                    Talk to our team <i className="fas fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="gi-contact-list">
                <a href="mailto:being.sevak@gmail.com">
                  <i className="fas fa-envelope" aria-hidden="true" /> being.sevak@gmail.com
                </a>
                <a href="tel:+918879035035">
                  <i className="fas fa-phone" aria-hidden="true" /> +91 8879035035
                </a>
                <span>
                  <i className="fas fa-circle-info" aria-hidden="true" /> Donations are processed via Razorpay
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Basket overlay */}
      {basketOpen && <div className="basket-overlay" onClick={() => setBasketOpen(false)} aria-hidden="true" />}

      {/* Basket panel */}
      <div
        className={`basket-panel${basketOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your donation basket"
        inert={!basketOpen}
        ref={panelRef}
      >
        <div className="basket-header">
          <h2 className="basket-title">
            Your Donation Basket
            <span>Review &amp; complete your gift</span>
          </h2>
          <button type="button" className="basket-close" onClick={() => setBasketOpen(false)} aria-label="Close donation basket">
            <i className="fas fa-times" aria-hidden="true" />
          </button>
        </div>

        <div className="basket-scroll">
          {missions.map(m => (
            <div key={m.key} className={`mission-card${cartQty[m.key] > 0 ? ' in-cart' : ''}`}>
              <div className="mission-icon" aria-hidden="true">{m.icon}</div>
              <div className="mission-info">
                <div className="mission-name">{m.name}</div>
                <div className="mission-desc">{m.desc}</div>
              </div>
              <div className="mission-right">
                <div className="mission-price">{cartQty[m.key] > 0 ? `\u20B9${(cartQty[m.key] * UNIT_PRICE[m.key]).toLocaleString('en-IN')}` : '\u20B90'}</div>
                <div className="mission-qty-row">
                  <button type="button" className="qty-btn" onClick={() => changeQty(m.key, -1)} aria-label={`Decrease ${m.name} quantity`}>
                    <i className="fas fa-minus" aria-hidden="true" />
                  </button>
                  <span className="qty-val">{cartQty[m.key]}</span>
                  <button type="button" className="qty-btn" onClick={() => changeQty(m.key, 1)} aria-label={`Increase ${m.name} quantity`}>
                    <i className="fas fa-plus" aria-hidden="true" />
                  </button>
                </div>
                <button type="button" className="add-btn" onClick={() => addMission(m.key)} aria-label={`Add ${m.name} to basket`}>Add</button>
                <button type="button" className="remove-btn" onClick={() => removeMission(m.key)}>
                  <i className="fas fa-times" aria-hidden="true" /> Remove
                </button>
              </div>
            </div>
          ))}

          <div className="basket-divider" />

          <div className="basket-personal">
            <h3 className="basket-section-title">Your Details</h3>
            <input type="text" className="basket-input" placeholder="Enter your name" aria-label="Your name" value={name} onChange={e => setName(e.target.value)} />
            <div className="basket-phone-row">
              <span className="phone-flag">&#127470;&#127475; +91</span>
              <input type="tel" className="basket-input phone-inp" placeholder="Phone number" aria-label="Phone number" value={phone} onChange={handlePhoneChange} />
            </div>
            {phoneErr && <span className="basket-field-err">{phoneErr}</span>}
            <input type="email" className="basket-input" placeholder="Enter your email" aria-label="Email address" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="basket-checkboxes">
            <label className="basket-check"><input type="checkbox" /> Send me impact updates via email</label>
            <label className="basket-check"><input type="checkbox" /> Send me WhatsApp/SMS updates</label>
            <label className="basket-check">
              <input type="checkbox" /> I have read and understood the{' '}
              <Link to="/terms" style={{ color: '#00a3da', textDecoration: 'underline' }}>donation policy</Link>
            </label>
          </div>

          <div className="basket-footer">
            <div className="basket-total-row">
              <span className="basket-total-label">Total</span>
              <span className="basket-total-amt">{'\u20B9'}{total.toLocaleString('en-IN')} INR</span>
            </div>
            <button type="button" className="gpay-btn" onClick={() => handleGooglePay()}>Google Pay</button>
            <button type="button" className="basket-donate-btn" onClick={() => proceedDonate()}>
              <i className="fas fa-heart" aria-hidden="true" /> Donate Now
            </button>
            <p className={`basket-empty-msg${showEmptyMsg ? ' show' : ''}`}>Please add at least one mission to donate.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
