import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaGraduationCap, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Footer.css';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const quickLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/programs', label: t.nav.programs },
    { path: '/gallery', label: t.nav.gallery },
    { path: '/volunteer', label: t.nav.volunteer },
    { path: '/news', label: t.nav.news },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon"><FaGraduationCap /></div>
              <div>
                <span className="footer-logo-name">Vidya Jyoti</span>
                <span className="footer-logo-sub">Education Trust</span>
              </div>
            </Link>
            <p className="footer-tagline">{t.footer.tagline}</p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="Facebook"><FaFacebook /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="YouTube"><FaYoutube /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">{t.footer.quickLinks}</h4>
            <ul className="footer-links">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    <span className="footer-link-arrow">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="footer-col">
            <h4 className="footer-heading">{t.nav.programs}</h4>
            <ul className="footer-links">
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.scholarship.title}</span></li>
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.digital.title}</span></li>
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.coaching.title}</span></li>
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.women.title}</span></li>
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.rural.title}</span></li>
              <li><span className="footer-link"><span className="footer-link-arrow">›</span> {t.programs.career.title}</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">{t.nav.contact}</h4>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>{t.contact.addressVal}</span>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href={`tel:${t.contact.phoneVal}`}>{t.contact.phoneVal}</a>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href={`mailto:${t.contact.emailVal}`}>{t.contact.emailVal}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>{t.footer.rights}</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">{t.footer.privacy}</Link>
            <span>|</span>
            <Link to="/terms">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
