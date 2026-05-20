import React, { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Programs.css';

const allPrograms = [
  { icon: '🎓', key: 'scholarship', color: '#1a6b3c', gradient: 'linear-gradient(135deg,#1a6b3c,#2d9e5f)', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80' },
  { icon: '💻', key: 'digital',     color: '#0e7490', gradient: 'linear-gradient(135deg,#0e7490,#06b6d4)', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80' },
  { icon: '📚', key: 'coaching',    color: '#7c3aed', gradient: 'linear-gradient(135deg,#7c3aed,#8b5cf6)', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80' },
  { icon: '👩', key: 'women',       color: '#be185d', gradient: 'linear-gradient(135deg,#be185d,#ec4899)', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80' },
  { icon: '🌾', key: 'rural',       color: '#b45309', gradient: 'linear-gradient(135deg,#b45309,#f59e0b)', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80' },
  { icon: '🧠', key: 'career',      color: '#0369a1', gradient: 'linear-gradient(135deg,#0369a1,#38bdf8)', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80' },
  { icon: '👨‍🏫', key: 'teacher',   color: '#15803d', gradient: 'linear-gradient(135deg,#15803d,#4ade80)', img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80' },
  { icon: '🧒', key: 'child',       color: '#c2410c', gradient: 'linear-gradient(135deg,#c2410c,#fb923c)', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80' },
];

const Programs = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [selected, setSelected] = useState(null);

  return (
    <main className="programs-page">
      {/* Page Hero */}
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.nav.programs}</span>
          <h1 className="text-gradient">{t.programs.title}</h1>
          <p>{t.programs.subtitle}</p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding" style={{ background: 'var(--dark)' }}>
        <div className="container">
          <div className="prog-grid">
            {allPrograms.map((prog, i) => (
              <div
                key={i}
                className={`prog-card glass-card ${selected === i ? 'expanded' : ''}`}
                onClick={() => setSelected(selected === i ? null : i)}
              >
                <div className="prog-img-wrap">
                  <img src={prog.img} alt={t.programs[prog.key]?.title} />
                  <div className="prog-img-overlay" style={{ background: prog.gradient + 'cc' }} />
                  <div className="prog-icon-badge" style={{ background: prog.gradient }}>
                    {prog.icon}
                  </div>
                </div>
                <div className="prog-body">
                  <h3 className="prog-title">{t.programs[prog.key]?.title}</h3>
                  <p className="prog-desc">{t.programs[prog.key]?.desc}</p>
                  <div className={`prog-detail ${selected === i ? 'show' : ''}`}>
                    <div className="prog-features">
                      <div className="prog-feature">✅ {language === 'en' ? 'Regular Sessions' : 'క్రమం తప్పకుండా సెషన్లు'}</div>
                      <div className="prog-feature">✅ {language === 'en' ? 'Expert Mentors' : 'నిపుణ మెంటర్లు'}</div>
                      <div className="prog-feature">✅ {language === 'en' ? 'Certification' : 'సర్టిఫికేషన్'}</div>
                      <div className="prog-feature">✅ {language === 'en' ? 'Free of Cost' : 'ఉచితంగా'}</div>
                    </div>
                  </div>
                  <button className="prog-btn" style={{ color: prog.color }}>
                    {t.programs.learnMore} <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding process-section">
        <div className="process-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'How It Works' : 'ఇది ఎలా పని చేస్తుంది'}</span>
            <h2 className="section-title">{language === 'en' ? 'Our Process' : 'మా ప్రక్రియ'}</h2>
          </div>
          <div className="process-steps">
            {[
              { num:'01', en:'Apply Online', te:'ఆన్‌లైన్‌లో దరఖాస్తు చేయండి', icon:'📝' },
              { num:'02', en:'Verification', te:'ధృవీకరణ', icon:'🔍' },
              { num:'03', en:'Selection', te:'ఎంపిక', icon:'✅' },
              { num:'04', en:'Support Begins', te:'మద్దతు ప్రారంభమవుతుంది', icon:'🎉' },
            ].map((step, i) => (
              <div key={i} className="process-step glass-card">
                <div className="step-num">{step.num}</div>
                <div className="step-icon">{step.icon}</div>
                <h4>{language === 'en' ? step.en : step.te}</h4>
                {i < 3 && <div className="step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Programs;
