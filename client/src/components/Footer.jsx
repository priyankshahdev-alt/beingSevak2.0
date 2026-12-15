import { Link } from 'react-router-dom';

const ABOUT_LINKS = [
  { label: 'About BSCT', to: '/about' },
  { label: 'Management', to: '/management' },
  { label: 'Mission / Vision', to: '/mission-vision' },
  { label: 'Trust Documents', to: '/trust-documents' },
  { label: 'Where We Work', to: '/where-we-work' },
  { label: 'Awards / Achievements', to: '/awards' },
];

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1P33YzE6HM/?mibextid=wwXIfr',
    icon: 'fab fa-facebook-f',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/beingsevak?igsh=MTRjam5nNjU4a2w1Mw==',
    icon: 'fab fa-instagram',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@beingsevak?si=T_qcPUg699KmS8_2',
    icon: 'fab fa-youtube',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/www-linkedin-cominshwetashah2658ba102/',
    icon: 'fab fa-linkedin-in',
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-glow footer-glow-a" aria-hidden="true" />
      <div className="footer-glow footer-glow-b" aria-hidden="true" />

      <div className="footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Being Sevak Charitable Trust - home">
            <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246158/Beingsevak/images/logo11.webp" alt="" className="footer-logo-img" />
            <span className="footer-wordmark">
              <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/bs.webp" alt="Being Sevak Charitable Trust" />
            </span>
          </Link>

          <p className="footer-desc">
            Serving humanity with compassion, dignity, and hope. Empowering lives through food,
            education, healthcare, and community support.
          </p>

          <ul className="footer-social" aria-label="Social media">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <i className={social.icon} aria-hidden="true"></i>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* About links */}
        <nav className="footer-col footer-nav" aria-label="About Being Sevak">
          <h4>About Us</h4>
          <ul className="footer-link-list">
            {ABOUT_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="footer-col footer-contact">
          <h4>Get in Touch</h4>
          <ul className="footer-contact-list">
            <li>
              <a href="tel:+918879035035">
                <i className="fas fa-phone" aria-hidden="true"></i>
                <span>+91 88790 35035</span>
              </a>
            </li>
            <li>
              <a href="mailto:being.sevak@gmail.com">
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <span>being.sevak@gmail.com</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/918879035035" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                <span>WhatsApp</span>
              </a>
            </li>
            <li>
              <span className="footer-contact-static">
                <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                <span>Mumbai, India</span>
              </span>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-col footer-resources">
          <h4>Resources</h4>
          <a
            href="/brochure/BSCT E-Brochure.pdf"
            className="footer-brochure-button"
            download
            aria-label="Download Brochure"
          >
            <i className="fas fa-file-pdf" aria-hidden="true"></i>
            <span>Download Brochure</span>
            <i className="fas fa-arrow-right footer-brochure-arrow" aria-hidden="true"></i>
          </a>
          <div className="footer-qr">
            <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246254/Beingsevak/images/opt/Qrcode.webp" alt="QR code to donate to Being Sevak Charitable Trust" />
            <span>Scan to Donate</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {year} Being Sevak Charitable Trust. All rights reserved. Registered Charity No. E-31948</p>
        <div className="footer-links">
          <Link to="/contact">Contact Us</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
