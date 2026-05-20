import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Contact.css';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name:'', email:'', phone:'', message:'' });
  };

  const contactCards = [
    {
      icon: <FaMapMarkerAlt />, color: '#1a6b3c',
      label: t.contact.address, value: t.contact.addressVal, href: null,
    },
    {
      icon: <FaPhone />, color: '#0e7490',
      label: t.contact.phone, value: t.contact.phoneVal, href: `tel:${t.contact.phoneVal}`,
    },
    {
      icon: <FaEnvelope />, color: '#7c3aed',
      label: t.contact.email, value: t.contact.emailVal, href: `mailto:${t.contact.emailVal}`,
    },
    {
      icon: <FaWhatsapp />, color: '#25d366',
      label: 'WhatsApp', value: t.contact.phoneVal, href: 'https://wa.me/919876543210',
    },
  ];

  return (
    <main className="contact-page">
      {/* Page Hero */}
      <section className="page-hero contact-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.nav.contact}</span>
          <h1 className="text-gradient">{t.contact.title}</h1>
          <p>{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="contact-cards-section">
        <div className="container">
          <div className="contact-cards-grid">
            {contactCards.map((card, i) => (
              <div key={i} className="contact-info-card glass-card">
                <div className="cic-icon" style={{ background: card.color + '22', color: card.color }}>
                  {card.icon}
                </div>
                <div className="cic-content">
                  <span className="cic-label">{card.label}</span>
                  {card.href
                    ? <a href={card.href} className="cic-value">{card.value}</a>
                    : <p className="cic-value">{card.value}</p>
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding contact-main-section">
        <div className="container">
          <div className="contact-main-grid">

            {/* Form */}
            <div className="contact-form-wrap glass-card">
              <h3 className="contact-form-title">
                {language === 'en' ? 'Send Us a Message' : 'మాకు సందేశం పంపండి'}
              </h3>
              {submitted && <div className="success-msg">{t.contact.form.success}</div>}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>{t.contact.form.name}</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder={t.contact.form.name} required />
                  </div>
                  <div className="form-group">
                    <label>{t.contact.form.email}</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>{t.contact.form.phone}</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>{t.contact.form.message}</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder={t.contact.form.message} rows={5} required />
                </div>
                <button type="submit" className="btn btn-primary contact-submit-btn">
                  {t.contact.form.submit}
                </button>
              </form>
            </div>

            {/* Map + Social */}
            <div className="contact-right">
              <div className="contact-map">
                <iframe
                  title="Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.9040789395!2d78.24323427441406!3d17.412281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="contact-social glass-card">
                <h4>{language === 'en' ? 'Follow Us' : 'మమ్మల్ని అనుసరించండి'}</h4>
                <div className="contact-social-links">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="csocial-btn facebook">
                    <FaFacebook /> <span>Facebook</span>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="csocial-btn instagram">
                    <FaInstagram /> <span>Instagram</span>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="csocial-btn youtube">
                    <FaYoutube /> <span>YouTube</span>
                  </a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="csocial-btn whatsapp">
                    <FaWhatsapp /> <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
