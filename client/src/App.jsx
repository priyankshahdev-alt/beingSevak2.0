import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useLayoutEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { ContentProvider } from './content/ContentProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home from './pages/Home';
import AboutBSCT from './pages/AboutBSCT';
import Management from './pages/Management';
import MissionVision from './pages/MissionVision';
import TrustDocuments from './pages/TrustDocuments';
import WhereWeWork from './pages/WhereWeWork';
import Awards from './pages/Awards';
import CSR from './pages/CSR';
import Careers from './pages/Careers';
import ContactUs from './pages/ContactUs';
import Press from './pages/Press';
import Newspaper from './pages/Newspaper';
import Terms from './pages/Terms';
import Photos from './pages/Photos';
import Donation2 from './pages/Donation2';
import IndividualDonation from './pages/IndividualDonation';
import QuickDonate from './pages/QuickDonate';
import QuickDonateForm from './pages/QuickDonateForm';
import MissionAnnapurna from './pages/MissionAnnapurna';
import MissionVidhya from './pages/MissionVidhya';
import MissionAurat from './pages/MissionAurat';
import MissionBezubaan from './pages/MissionBezubaan';
import MissionAtmanirbhar from './pages/MissionAtmanirbhar';
import MissionWellness from './pages/MissionWellness';
import SevakSevaKendra from './pages/SevakSevaKendra';
import SevakNivash from './pages/SevakNivash';
import MissionEco from './pages/MissionEco';
import MissionBeach from './pages/MissionBeach';
import Anndaan from './pages/Anndaan';
import NGOCollaboration from './pages/NGOCollaboration';
import SchoolCollaboration from './pages/SchoolCollaboration';
import ImpactTricycle from './pages/ImpactTricycle';
import ImpactSewingMachine from './pages/ImpactSewingMachine';
import ImpactSanitaryPad from './pages/ImpactSanitaryPad';
import ImpactRozgaarBooth from './pages/ImpactRozgaarBooth';
import ImpactHealthToHygiene from './pages/ImpactHealthToHygiene';
import ImpactFlourMill from './pages/ImpactFlourMill';
import ImpactEmergencyMedical from './pages/ImpactEmergencyMedical';
import ImpactDialysisCentre from './pages/ImpactDialysisCentre';
import ImpactDialysisCenter from './pages/ImpactDialysisCenter';
import ImpactBottleCrusher from './pages/ImpactBottleCrusher';
import ImpactBabyFeeding from './pages/ImpactBabyFeeding';

// The admin is a separate, lazy-loaded bundle: the public site never pays for it.
const AdminApp = lazy(() => import('./admin/AdminApp'));

function ScrollToTop() {
  const { pathname, key } = useLocation();

  // Do not let the browser restore an old scroll position on navigation.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Jump to the top before the new page paints. Depending on `key` too means
  // clicking a link to the page you are already on (e.g. Contact Us in the
  // navbar) also takes you back to the top. The site sets
  // `scroll-behavior: smooth` globally, which would otherwise animate the jump
  // and let the new page render halfway down. Temporarily disabling it also
  // covers browsers without support for `behavior: 'instant'`.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    root.style.scrollBehavior = previous;
  }, [pathname, key]);

  return null;
}

function JustifyDescriptions() {
  const { pathname, key } = useLocation();

  useLayoutEffect(() => {
    // The admin has its own typography; never touch its paragraphs.
    if (pathname.startsWith('/admin')) return;

    const apply = () => {
      document.querySelectorAll('p').forEach((p) => {
        p.classList.remove('is-long-description');
        if (
          p.closest(
            '.footer, .navbar, .mobile-menu, .testimonial-card, .cause-card, .about-box, .value-card, .floating-card, .project-card, .activity-card, .gi-card, .mp-feature, .mp-card, .awd-card, .awd-honor, .awd-quote, .mgt-card, .press-card, .news-card, .card, .basket-panel, .month-modal, .impact-ticker, form'
          )
        ) {
          return;
        }
        if (p.textContent.trim().length >= 100) {
          p.classList.add('is-long-description');
        }
      });
    };

    apply();
    const timer = setTimeout(apply, 250);
    return () => clearTimeout(timer);
  }, [pathname, key]);

  return null;
}

function SiteFrame() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  return (
    <>
      {!isAdmin ? <Navbar /> : null}

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutBSCT />} />
          <Route path="/management" element={<Management />} />
          <Route path="/mission-vision" element={<MissionVision />} />
          <Route path="/trust-documents" element={<TrustDocuments />} />
          <Route path="/where-we-work" element={<WhereWeWork />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/csr" element={<CSR />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/press" element={<Press />} />
          <Route path="/newspaper" element={<Newspaper />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/donate" element={<Donation2 />} />
          <Route path="/individual-donation" element={<IndividualDonation />} />
          <Route path="/quick-donate" element={<QuickDonate />} />
          <Route path="/quick-donate-form" element={<QuickDonateForm />} />
          <Route path="/mission-annapurna" element={<MissionAnnapurna />} />
          <Route path="/mission-vidhya" element={<MissionVidhya />} />
          <Route path="/mission-aurat" element={<MissionAurat />} />
          <Route path="/mission-bezubaan" element={<MissionBezubaan />} />
          <Route path="/mission-atmanirbhar" element={<MissionAtmanirbhar />} />
          <Route path="/mission-wellness" element={<MissionWellness />} />
          <Route path="/sevak-seva-kendra" element={<SevakSevaKendra />} />
          <Route path="/sevak-nivash" element={<SevakNivash />} />
          <Route path="/mission-eco" element={<MissionEco />} />
          <Route path="/mission-beach" element={<MissionBeach />} />
          <Route path="/anndaan" element={<Anndaan />} />
          <Route path="/ngo-collaboration" element={<NGOCollaboration />} />
          <Route path="/school-collaboration" element={<SchoolCollaboration />} />
          <Route path="/impact/tricycle" element={<ImpactTricycle />} />
          <Route path="/impact/sewing-machine" element={<ImpactSewingMachine />} />
          <Route path="/impact/sanitary-pad" element={<ImpactSanitaryPad />} />
          <Route path="/impact/rozgaar-booth" element={<ImpactRozgaarBooth />} />
          <Route path="/impact/health-to-hygiene" element={<ImpactHealthToHygiene />} />
          <Route path="/impact/flour-mill" element={<ImpactFlourMill />} />
          <Route path="/impact/emergency-medical" element={<ImpactEmergencyMedical />} />
          <Route path="/impact/dialysis-centre" element={<ImpactDialysisCentre />} />
          <Route path="/impact/dialysis-center" element={<ImpactDialysisCenter />} />
          <Route path="/impact/bottle-crusher" element={<ImpactBottleCrusher />} />
          <Route path="/impact/baby-feeding" element={<ImpactBabyFeeding />} />
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>

      {!isAdmin ? <Footer /> : null}
      {!isAdmin ? <WhatsAppFloat /> : null}
    </>
  );
}

function App() {
  return (
    <Router>
      <ContentProvider>
        <ScrollToTop />
        <JustifyDescriptions />
        <SiteFrame />
      </ContentProvider>
    </Router>
  );
}

export default App;
