import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { FaWhatsapp, FaFont, FaAdjust } from 'react-icons/fa';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Programs from './pages/Programs/Programs';
import Gallery from './pages/Gallery/Gallery';
import Volunteer from './pages/Volunteer/Volunteer';
import Contact from './pages/Contact/Contact';
import News from './pages/News/News';
import './App.css';

/* Scroll to top on route change */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

/* Accessibility Bar */
const AccessibilityBar = () => {
  const toggleLargeText = () => document.body.classList.toggle('large-text');
  const toggleHighContrast = () => document.body.classList.toggle('high-contrast');
  return (
    <div className="accessibility-bar">
      <button className="access-btn" onClick={toggleLargeText} title="Toggle large text">
        <FaFont />
      </button>
      <button className="access-btn" onClick={toggleHighContrast} title="Toggle high contrast">
        <FaAdjust />
      </button>
    </div>
  );
};

/* Body class sync for telugu font */
const BodyClassSync = () => {
  const { language } = useLanguage();
  useEffect(() => {
    if (language === 'te') {
      document.body.classList.add('telugu-mode');
    } else {
      document.body.classList.remove('telugu-mode');
    }
  }, [language]);
  return null;
};

const AppContent = () => {
  return (
    <Router>
      <ScrollToTop />
      <BodyClassSync />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news" element={<News />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={32} color="white" />
      </a>

      {/* Accessibility Bar */}
      <AccessibilityBar />
    </Router>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
