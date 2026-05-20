import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaGraduationCap } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const t = translations[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const links = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/programs', label: t.nav.programs },
    { path: '/gallery', label: t.nav.gallery },
    { path: '/volunteer', label: t.nav.volunteer },
    { path: '/news', label: t.nav.news },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <FaGraduationCap />
          </div>
          <div className="brand-text">
            <span className="brand-name">Vidya Jyoti</span>
            <span className="brand-sub">Education Trust</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {/* Language Toggle inside mobile menu too */}
          <li className="mobile-lang">
            <div className="lang-toggle">
              <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => toggleLanguage('en')}
              >EN</button>
              <button
                className={`lang-btn ${language === 'te' ? 'active' : ''}`}
                onClick={() => toggleLanguage('te')}
              >తె</button>
            </div>
          </li>
        </ul>

        {/* Right Actions */}
        <div className="nav-actions">
          <div className="lang-toggle desktop-lang">
            <button
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => toggleLanguage('en')}
            >EN</button>
            <button
              className={`lang-btn ${language === 'te' ? 'active' : ''}`}
              onClick={() => toggleLanguage('te')}
            >తె</button>
          </div>
          <Link to="/contact" className="btn btn-primary nav-cta">
            {language === 'en' ? 'Donate Now' : 'దానం చేయండి'}
          </Link>
          <button
            className="hamburger"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && <div className="nav-overlay" onClick={() => setIsOpen(false)} />}
    </nav>
  );
};

export default Navbar;
