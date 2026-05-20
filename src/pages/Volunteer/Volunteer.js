import React, { useState } from 'react';
import { FaHandsHelping, FaChalkboardTeacher, FaCalendarAlt, FaShareAlt, FaBriefcase } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Volunteer.css';

const volunteerTypes = [
  { icon: <FaChalkboardTeacher />, key: 'teaching',  color: '#1a6b3c', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80' },
  { icon: <FaCalendarAlt />,       key: 'events',    color: '#0e7490', img: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=500&q=80' },
  { icon: <FaShareAlt />,          key: 'social',    color: '#7c3aed', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80' },
  { icon: <FaBriefcase />,         key: 'mentoring', color: '#b45309', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80' },
];

const whyPoints = ['why1','why2','why3','why4'];

const Volunteer = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [form, setForm] = useState({ name:'', phone:'', email:'', skills:'', availability:'', interest:'' });
  const [submitted, setSubmitted] = useState(false);
  const [activeType, setActiveType] = useState(0);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name:'', phone:'', email:'', skills:'', availability:'', interest:'' });
  };

  return (
    <main className="volunteer-page">
      {/* Page Hero */}
      <section className="page-hero vol-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.nav.volunteer}</span>
          <h1 className="text-gradient">{t.volunteer.title}</h1>
          <p>{t.volunteer.subtitle}</p>
        </div>
      </section>

      {/* Volunteer Types */}
      <section className="section-padding vol-types-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'Roles' : 'పాత్రలు'}</span>
            <h2 className="section-title">{language === 'en' ? 'Ways to Volunteer' : 'స్వయంసేవకంగా పాల్గొనే మార్గాలు'}</h2>
          </div>
          <div className="vol-types-grid">
            {volunteerTypes.map((type, i) => (
              <div
                key={i}
                className={`vol-type-card glass-card ${activeType === i ? 'active' : ''}`}
                onClick={() => setActiveType(i)}
              >
                <div className="vol-type-img">
                  <img src={type.img} alt={t.volunteer.types[type.key]} />
                  <div className="vol-type-overlay" style={{ background: type.color + 'cc' }} />
                </div>
                <div className="vol-type-body">
                  <div className="vol-type-icon" style={{ background: type.color + '22', color: type.color }}>
                    {type.icon}
                  </div>
                  <h4>{t.volunteer.types[type.key]}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Volunteer + Form */}
      <section className="section-padding vol-main-section">
        <div className="vol-main-bg" />
        <div className="container">
          <div className="vol-main-grid">
            {/* Why Volunteer */}
            <div className="vol-why">
              <span className="section-tag">{language === 'en' ? 'Benefits' : 'ప్రయోజనాలు'}</span>
              <h2 className="section-title">{t.volunteer.whyTitle}</h2>
              <div className="why-list">
                {whyPoints.map((key, i) => (
                  <div key={i} className="why-item">
                    <div className="why-num">{String(i+1).padStart(2,'0')}</div>
                    <p>{t.volunteer[key]}</p>
                  </div>
                ))}
              </div>
              <div className="vol-impact-card glass-card">
                <FaHandsHelping className="impact-icon" />
                <div>
                  <h4>{language === 'en' ? '850+ Active Volunteers' : '850+ చురుకైన స్వయంసేవకులు'}</h4>
                  <p>{language === 'en' ? 'Join our growing family of change-makers' : 'మా పెరుగుతున్న మార్పు-తయారీదారుల కుటుంబంలో చేరండి'}</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="vol-form-wrap glass-card">
              <h3 className="vol-form-title">{t.volunteer.title}</h3>
              {submitted && <div className="success-msg">{t.volunteer.form.success}</div>}
              <form onSubmit={handleSubmit} className="vol-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>{t.volunteer.form.name}</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder={t.volunteer.form.name} required />
                  </div>
                  <div className="form-group">
                    <label>{t.volunteer.form.phone}</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>{t.volunteer.form.email}</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label>{t.volunteer.form.skills}</label>
                  <input name="skills" value={form.skills} onChange={handleChange} placeholder={language === 'en' ? 'e.g. Teaching, Design, Communication' : 'ఉదా: బోధన, డిజైన్, కమ్యూనికేషన్'} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>{t.volunteer.form.availability}</label>
                    <select name="availability" value={form.availability} onChange={handleChange} required>
                      <option value="">{language === 'en' ? 'Select...' : 'ఎంచుకోండి...'}</option>
                      <option value="weekdays">{language === 'en' ? 'Weekdays' : 'వారపు రోజులు'}</option>
                      <option value="weekends">{language === 'en' ? 'Weekends' : 'వారాంతాలు'}</option>
                      <option value="both">{language === 'en' ? 'Both' : 'రెండూ'}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>{t.volunteer.form.interest}</label>
                    <select name="interest" value={form.interest} onChange={handleChange} required>
                      <option value="">{language === 'en' ? 'Select...' : 'ఎంచుకోండి...'}</option>
                      {Object.entries(t.volunteer.types).map(([k,v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary vol-submit-btn">
                  {t.volunteer.form.submit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Volunteer;
