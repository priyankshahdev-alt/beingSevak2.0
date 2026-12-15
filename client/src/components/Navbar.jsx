import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const location = useLocation();
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const closeMenuBtnRef = useRef(null);
  const mobileOpenRef = useRef(false);
  const lastScrollY = useRef(0);
  const isAnnapurna = location.pathname.includes('annapurna');

  const closeAll = () => {
    setDesktopDropdown(null);
    setOpenDropdown(null);
    setMobileOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    closeAll();
    setHideHeader(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide the header while scrolling down, reveal it as soon as the user scrolls up.
  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
    if (mobileOpen) setHideHeader(false);
  }, [mobileOpen]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - lastScrollY.current;

      if (mobileOpenRef.current || y <= 80) {
        setHideHeader(false);
      } else if (delta > 8) {
        setHideHeader(true);
      } else if (delta < -8) {
        setHideHeader(false);
      }

      lastScrollY.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    lastScrollY.current = Math.max(0, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('.nav-item.dropdown, .mobile-menu, .hamburger')) {
        setDesktopDropdown(null);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  // GSAP-driven mobile menu animation originating from the hamburger button
  useEffect(() => {
    const menu = mobileMenuRef.current;
    const btn = hamburgerRef.current;
    if (!menu || !btn) return;
    if (mobileOpen) {
      menu.style.display = 'flex';
      const btnRect = btn.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const cx = btnRect.left + btnRect.width / 2 - menuRect.left;
      const cy = btnRect.top + btnRect.height / 2 - menuRect.top;
      const radius = Math.hypot(Math.max(cx, menuRect.width - cx), Math.max(cy, menuRect.height - cy));
      gsap.fromTo(menu,
        { clipPath: `circle(0px at ${cx}px ${cy}px)`, opacity: 0 },
        { clipPath: `circle(${radius}px at ${cx}px ${cy}px)`, opacity: 1, duration: 0.5, ease: 'power3.out' }
      );
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => closeMenuBtnRef.current?.focus(), 60);
    } else {
      if (menu.style.display === 'none') return;
      const btnRect = btn.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const cx = btnRect.left + btnRect.width / 2 - menuRect.left;
      const cy = btnRect.top + btnRect.height / 2 - menuRect.top;
      gsap.to(menu, {
        clipPath: `circle(0px at ${cx}px ${cy}px)`, opacity: 0, duration: 0.4, ease: 'power3.in',
        onComplete: () => { if (mobileMenuRef.current) mobileMenuRef.current.style.display = 'none'; }
      });
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        document.body.style.overflow = '';
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = '';
    hamburgerRef.current?.focus();
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };
  const closeDesktopDropdown = () => { setDesktopDropdown(null); };

  return (
    <>
      <header className={`navbar${hideHeader ? ' navbar-hidden' : ''}`} style={{ background: isAnnapurna ? 'linear-gradient(to right, #009BD4 0%, #0285C3 25%, #046FB1 50%, #074D97 75%, #083D8B 100%)' : undefined, boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.3)' : '0 2px 12px rgba(0,0,0,0.3)' }}>
        <div className="navbar-inner">
          <button
            ref={hamburgerRef}
            className="hamburger"
            onClick={toggleMobile}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobileMenu"
          >
            <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
          <Link to="/" className="nav-logo">
            <div className="logo-circle">
              <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp" alt="Being Sevak Charitable Trust logo" style={{width:'100%',height:'100%',objectFit:'contain'}} />
            </div>
            <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/bs.webp" alt="Being Sevak Charitable Trust" className="BS-text-logo" />
          </Link>

          <div className="nav-quick">
            <div className="zakat-circle-wrap">
              <div className="zakat-pulse-ring"></div>
              <div className="zakat-pulse-ring ring2"></div>
              <Link to="/anndaan">
                <button className="zakat-circle-btn">
                  <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246247/Beingsevak/images/opt/nav-seva.webp" alt="Anndaan" />
                </button>
              </Link>
              <span className="zakat-label">Ann&#x0926;&#x093E;&#x0928;</span>
            </div>
          </div>

          <div className="nav-quick">
            <div className="zakat-circle-wrap">
              <div className="zakat-pulse-ring"></div>
              <div className="zakat-pulse-ring ring2"></div>
              <Link to="/sevak-nivash">
                <button className="zakat-circle-btn">
                  <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246247/Beingsevak/images/opt/nav-seva.webp" alt="Sevak Nivas" />
                </button>
              </Link>
              <span className="zakat-label">Sevak&#x0928;&#x093F;&#x0935;&#x093E;&#x0938;</span>
            </div>
          </div>

          <nav className="nav-links">
            <div className={`nav-item dropdown ${desktopDropdown === 'about' ? 'open' : ''}`}
              onMouseEnter={() => setDesktopDropdown('about')}
              onMouseLeave={closeDesktopDropdown}>
              <a href="#" onClick={e => { e.preventDefault(); setDesktopDropdown(desktopDropdown === 'about' ? null : 'about'); }}>About us <i className="fas fa-chevron-down"></i></a>
              <div className="dropdown-menu">
                <Link to="/about" onClick={closeAll}>About BSCT</Link>
                <Link to="/management" onClick={closeAll}>Management</Link>
                <Link to="/trust-documents" onClick={closeAll}>Trust Documents</Link>
                <Link to="/where-we-work" onClick={closeAll}>Where We Work</Link>
              </div>
            </div>
            <div className={`nav-item dropdown ${desktopDropdown === 'what' ? 'open' : ''}`}
              onMouseEnter={() => setDesktopDropdown('what')}
              onMouseLeave={closeDesktopDropdown}>
              <a href="#" onClick={e => { e.preventDefault(); setDesktopDropdown(desktopDropdown === 'what' ? null : 'what'); }}>What we do <i className="fas fa-chevron-down"></i></a>
              <div className="dropdown-menu">
                <Link to="/mission-annapurna" onClick={closeAll}>Mission Annapurna</Link>
                <Link to="/mission-vidhya" onClick={closeAll}>Mission Vidhya</Link>
                <Link to="/mission-aurat" onClick={closeAll}>Mission Aurat</Link>
                <Link to="/mission-bezubaan" onClick={closeAll}>Mission Bezubaan</Link>
                <Link to="/mission-atmanirbhar" onClick={closeAll}>Mission Atmanirbhar</Link>
                <Link to="/mission-wellness" onClick={closeAll}>Mission Arogya</Link>
                <Link to="/sevak-seva-kendra" onClick={closeAll}>Sevak Seva Kendra</Link>
                {/* <Link to="/mission-beach" onClick={closeAll}>Mission Beach Sevak</Link> */}
                <Link to="/mission-eco" onClick={closeAll}>Mission Eco-Warriors</Link>
              </div>
            </div>
            <div className={`nav-item dropdown ${desktopDropdown === 'news' ? 'open' : ''}`}
              onMouseEnter={() => setDesktopDropdown('news')}
              onMouseLeave={closeDesktopDropdown}>
              <a href="#" onClick={e => { e.preventDefault(); setDesktopDropdown(desktopDropdown === 'news' ? null : 'news'); }}>News & stories<i className="fas fa-chevron-down"></i></a>
              <div className="dropdown-menu">
                <Link to="/awards" onClick={closeAll}>Awards/Achievements</Link>
                <Link to="/press" onClick={closeAll}>Press Release</Link>
                <Link to="/newspaper" onClick={closeAll}>In News Paper</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/contact">Contact us</Link>
            </div>
            <div className={`nav-item dropdown ${desktopDropdown === 'involved' ? 'open' : ''}`}
              onMouseEnter={() => setDesktopDropdown('involved')}
              onMouseLeave={closeDesktopDropdown}>
              <a href="#" onClick={e => { e.preventDefault(); setDesktopDropdown(desktopDropdown === 'involved' ? null : 'involved'); }}>Get involved<i className="fas fa-chevron-down"></i></a>
              <div className="dropdown-menu">
                <Link to="/individual-donation" onClick={closeAll}>Individual Donation</Link>
                <Link to="/careers" onClick={closeAll}>Volunteers(SEVAK BANO)</Link>
                <Link to="/csr" onClick={closeAll}>CSR</Link>
                <Link to="/school-collaboration" onClick={closeAll}>School/Institute Collaboration</Link>
                <Link to="/ngo-collaboration" onClick={closeAll}>NGO Collaboration</Link>
              </div>
            </div>
          </nav>

          <div className="nav-right">
            <div className="yt-avatar">
              <a href="https://www.youtube.com/@BeingSevak" target="_blank" rel="noopener noreferrer">
                <div className="yt-icon">
                  <i className="fab fa-youtube"></i>
                </div>
              </a>
            </div>
            <Link to="/donate" className="donate-btn">Donate</Link>
          </div>

          <Link to="/donate" className="mob-donate-btn">Donate</Link>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className={`mobile-menu ${mobileOpen ? 'open' : ''}`}
        id="mobileMenu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        style={{ display: 'none' }}
      >
        <div className="mobile-menu-head">
          <Link to="/" className="mobile-menu-logo" onClick={closeAll} aria-label="Being Sevak Charitable Trust - home">
            <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/bs.webp" alt="Being Sevak Charitable Trust" />
          </Link>
          <button ref={closeMenuBtnRef} className="close-menu" onClick={closeMobile} aria-label="Close menu">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <nav className="mobile-nav">
          <div className={`mnav-item has-sub ${openDropdown === 'about' ? 'open' : ''}`}>
            <a href="#" className="mnav-link" onClick={e => { e.preventDefault(); toggleDropdown('about'); }}>About us <i className="fas fa-chevron-down"></i></a>
            <div className="mnav-sub">
              <Link to="/about" onClick={closeAll}>About BSCT</Link>
              <Link to="/management" onClick={closeAll}>Management</Link>
              <Link to="/trust-documents" onClick={closeAll}>Trust Documents</Link>
              <Link to="/where-we-work" onClick={closeAll}>Where We Work</Link>
            </div>
          </div>
          <div className={`mnav-item has-sub ${openDropdown === 'what' ? 'open' : ''}`}>
            <a href="#" className="mnav-link" onClick={e => { e.preventDefault(); toggleDropdown('what'); }}>What we do <i className="fas fa-chevron-down"></i></a>
            <div className="mnav-sub">
              <Link to="/mission-annapurna" onClick={closeAll}>Mission Annapurna</Link>
              <Link to="/mission-vidhya" onClick={closeAll}>Mission Vidhya</Link>
              <Link to="/mission-aurat" onClick={closeAll}>Mission Aurat</Link>
              <Link to="/mission-bezubaan" onClick={closeAll}>Mission Bezubaan</Link>
              <Link to="/mission-atmanirbhar" onClick={closeAll}>Mission Atmanirbhar</Link>
              <Link to="/mission-wellness" onClick={closeAll}>Mission Arogya</Link>
              <Link to="/sevak-seva-kendra" onClick={closeAll}>Sevak Seva Kendra</Link>
              {/* <Link to="/mission-beach" onClick={closeAll}>Mission Beach Sevak</Link> */}
              <Link to="/mission-eco" onClick={closeAll}>Mission Eco-Warriors</Link>
            </div>
          </div>
          <div className={`mnav-item has-sub ${openDropdown === 'news' ? 'open' : ''}`}>
            <a href="#" className="mnav-link" onClick={e => { e.preventDefault(); toggleDropdown('news'); }}>News & stories <i className="fas fa-chevron-down"></i></a>
            <div className="mnav-sub">
              <Link to="/awards" onClick={closeAll}>Awards/Achievements</Link>
              <Link to="/press" onClick={closeAll}>Press Release</Link>
              <Link to="/newspaper" onClick={closeAll}>In News Paper</Link>
            </div>
          </div>
          <div className="mnav-item">
            <Link to="/contact" className="mnav-link">Contact us</Link>
          </div>
          <div className={`mnav-item has-sub ${openDropdown === 'involved' ? 'open' : ''}`}>
            <a href="#" className="mnav-link" onClick={e => { e.preventDefault(); toggleDropdown('involved'); }}>Get involved <i className="fas fa-chevron-down"></i></a>
            <div className="mnav-sub">
              <Link to="/individual-donation" onClick={closeAll}>Individual Donation</Link>
              <Link to="/careers" onClick={closeAll}>Volunteers(SEVAK BANO)</Link>
              <Link to="/csr" onClick={closeAll}>CSR</Link>
              <Link to="/school-collaboration" onClick={closeAll}>School/Institute Collaboration</Link>
              <Link to="/ngo-collaboration" onClick={closeAll}>NGO Collaboration</Link>
            </div>
          </div>
        </nav>

        <div className="mobile-menu-foot">
          <div className="mobile-quick" aria-label="Quick links">
            <Link to="/anndaan" onClick={closeAll}>Annadaan</Link>
            <Link to="/sevak-nivash" onClick={closeAll}>Sevak Niwas</Link>
          </div>
          <Link to="/donate" className="mobile-donate-btn" onClick={closeAll}>Donate</Link>
        </div>
      </div>
    </>
  );
}
