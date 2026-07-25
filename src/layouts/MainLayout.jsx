import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/BackToTop/BackToTop';
import ScrollProgress from '../components/ScrollProgress/ScrollProgress';
import CookieConsent from '../components/CookieConsent/CookieConsent';
import useScrollToTop from '../hooks/useScrollToTop';

export default function MainLayout() {
  useScrollToTop();

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <CookieConsent />
    </div>
  );
}
