import { useState } from 'react';
import InvolvedStrip from '../components/InvolvedStrip';
import '../styles/getInvolved.css';

const OPEN_ROLES = [
  { title: 'Program Manager', tag: 'Programs', icon: 'fa-diagram-project', desc: 'Coordinate programmes and teams across our on-ground initiatives.' },
  { title: 'Social Media Coordinator', tag: 'Communications', icon: 'fa-hashtag', desc: 'Share our stories and grow the community around the mission.' },
  { title: 'Field Volunteer', tag: 'Field', icon: 'fa-hand-holding-heart', desc: 'Be on the ground with our teams during distribution drives.' },
  { title: 'Fundraising Associate', tag: 'Fundraising', icon: 'fa-seedling', desc: 'Build partnerships and support the programmes that need it most.' },
  { title: 'Content Writer', tag: 'Content', icon: 'fa-pen-nib', desc: 'Turn everyday impact into words that move people to act.' },
];

const BENEFITS = [
  { icon: 'fa-award', title: 'Certificate', desc: 'Official recognition for your service' },
  { icon: 'fa-graduation-cap', title: 'Skill Development', desc: 'Learn and grow through real work' },
  { icon: 'fa-users', title: 'Network', desc: 'Connect with like-minded people' },
  { icon: 'fa-hand-holding-heart', title: 'Real Impact', desc: 'Directly contribute to social change' },
];

const Careers = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [volNameErr, setVolNameErr] = useState('');
  const [volEmailErr, setVolEmailErr] = useState('');
  const [volPhoneErr, setVolPhoneErr] = useState('');

  const showError = (setter) => {
    setTimeout(() => setter(''), 2000);
  };

  const handleVolNameChange = (e) => {
    const val = e.target.value;
    if (/^[A-Za-z\s]*$/.test(val)) {
      setVolName(val);
      setVolNameErr('');
    } else {
      setVolNameErr('Invalid name');
      showError(setVolNameErr);
    }
  };

  const handleVolEmailChange = (e) => {
    const val = e.target.value;
    if (val && !/^[A-Za-z0-9@.]+$/.test(val)) {
      setVolEmailErr('Invalid email');
      showError(setVolEmailErr);
      return;
    }
    setVolEmail(val);
    setVolEmailErr('');
  };

  const handleVolPhoneChange = (e) => {
    const val = e.target.value;
    if (!/^[0-9]*$/.test(val)) {
      setVolPhoneErr('Only numeric characters accept');
      showError(setVolPhoneErr);
      return;
    }
    if (val.length > 10) {
      setVolPhoneErr('Only 10 digits allowed');
      showError(setVolPhoneErr);
      return;
    }
    setVolPhone(val);
    if (val.length === 10 && !/^[6-9]/.test(val)) {
      setVolPhoneErr('Mobile number must start with 6, 7, 8 or 9');
      showError(setVolPhoneErr);
    } else if (val.length > 0 && val.length < 10) {
      setVolPhoneErr('10 digit number accept only');
    } else {
      setVolPhoneErr('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(volPhone)) {
      setVolPhoneErr('Please enter a valid 10-digit mobile number');
      showError(setVolPhoneErr);
      return;
    }
    setShowSuccess(true);
    setVolName('');
    setVolEmail('');
    setVolPhone('');
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="gi-page gi-careers">
      <InvolvedStrip title="Careers & Volunteering" />

      <section className="gi-section gi-anchor" id="roles">
        <div className="gi-wrap">
          <div className="gi-section-top">
            <div className="gi-head">
              <span className="gi-kicker">Current Openings</span>
              <h2>Find your place on <span>the team</span></h2>
              <p>We are looking for people who are ready to roll up their sleeves and serve. Pick a role that fits your strengths.</p>
            </div>
            <a href="#apply" className="gi-link-arrow">
              Not seeing your role? Volunteer instead <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
          </div>

          <div className="gi-roles">
            {OPEN_ROLES.map((role) => (
              <a className="gi-role" href="#apply" key={role.title}>
                <div className="gi-role__top">
                  <i className={`fas ${role.icon}`} aria-hidden="true" />
                  <span className="gi-role__tag">{role.tag}</span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <span className="gi-role__link">
                  Apply now <i className="fas fa-arrow-right" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="gi-section gi-section--soft gi-anchor" id="apply">
        <div className="gi-wrap">
          <div className="gi-split">
            <div>
              <div className="gi-head">
                <span className="gi-kicker">Why Join Us</span>
                <h2>A team that serves <span>with heart</span></h2>
                <p>Being Sevak Charitable Trust offers a meaningful work environment where you can make a real difference. We value passion, integrity, and a commitment to serving communities.</p>
              </div>

              <div className="gi-value-list" style={{ marginTop: '26px' }}>
                <div className="gi-value">
                  <span className="gi-icon"><i className="fas fa-bullseye" aria-hidden="true" /></span>
                  <div>
                    <h4>Purpose first</h4>
                    <p>Every programme is built around dignity — for the people we serve and the people who serve.</p>
                  </div>
                </div>
                <div className="gi-value">
                  <span className="gi-icon gi-icon--green"><i className="fas fa-hands-holding-circle" aria-hidden="true" /></span>
                  <div>
                    <h4>Support at every step</h4>
                    <p>You will not be dropped into the deep end. Our teams plan, train, and work together.</p>
                  </div>
                </div>
              </div>

              <div className="gi-benefits">
                {BENEFITS.map((benefit) => (
                  <div className="gi-benefit" key={benefit.title}>
                    <i className={`fas ${benefit.icon}`} aria-hidden="true" />
                    <h4>{benefit.title}</h4>
                    <p>{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="gi-form-card">
              <h3>Volunteer Application</h3>
              <p>Fill out the form below and our team will get back to you.</p>

              <form id="volunteerForm" className="gi-form" onSubmit={handleSubmit}>
                <div className="gi-form-grid">
                  <div className="gi-field">
                    <label htmlFor="vol-name">Full Name <span>*</span></label>
                    <input id="vol-name" type="text" required placeholder="Your full name" value={volName} onChange={handleVolNameChange} />
                    {volNameErr && <span className="gi-field-error">{volNameErr}</span>}
                  </div>
                  <div className="gi-field">
                    <label htmlFor="vol-email">Email <span>*</span></label>
                    <input id="vol-email" type="email" required placeholder="Your email address" value={volEmail} onChange={handleVolEmailChange} />
                    {volEmailErr && <span className="gi-field-error">{volEmailErr}</span>}
                  </div>
                </div>

                <div className="gi-form-grid">
                  <div className="gi-field">
                    <label htmlFor="vol-phone">Phone <span>*</span></label>
                    <input id="vol-phone" type="tel" required placeholder="Your phone number" value={volPhone} onChange={handleVolPhoneChange} />
                    {volPhoneErr && <span className="gi-field-error">{volPhoneErr}</span>}
                  </div>
                  <div className="gi-field">
                    <label htmlFor="vol-city">City</label>
                    <input id="vol-city" type="text" placeholder="Your city" />
                  </div>
                </div>

                <div className="gi-field">
                  <label htmlFor="vol-interest">Area of Interest <span>*</span></label>
                  <select id="vol-interest" required defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option>Program Management</option>
                    <option>Field Volunteering</option>
                    <option>Fundraising</option>
                    <option>Content &amp; Social Media</option>
                    <option>Teaching &amp; Education</option>
                    <option>Healthcare Support</option>
                    <option>Administrative Support</option>
                  </select>
                </div>

                <div className="gi-field">
                  <label htmlFor="vol-availability">Availability</label>
                  <select id="vol-availability" defaultValue="Full Time">
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Weekends Only</option>
                    <option>Flexible</option>
                  </select>
                </div>

                <div className="gi-field">
                  <label htmlFor="vol-motivation">Why do you want to join us? <span>*</span></label>
                  <textarea id="vol-motivation" required placeholder="Tell us about your motivation and experience..." />
                </div>

                <button type="submit" className="gi-btn gi-btn--primary">
                  Submit application <i className="fas fa-paper-plane" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className={`gi-pop-overlay${showSuccess ? ' show' : ''}`} onClick={() => setShowSuccess(false)}>
        <div className="gi-pop" role="status" aria-live="polite" onClick={(e) => e.stopPropagation()}>
          <div className="gi-pop__icon"><i className="fas fa-check" aria-hidden="true" /></div>
          <h3>Form Submitted!</h3>
          <p>Thank you for your interest. Our team will get back to you soon.</p>
        </div>
      </div>
    </div>
  );
};

export default Careers;
