import React from 'react';
import { FaAward, FaCheckCircle, FaQuoteLeft } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './About.css';

const teamMembers = [
  { name_en: 'Sri. Ramachandra Rao', name_te: 'శ్రీ. రామచంద్ర రావు', role_en: 'Founder & Chairman', role_te: 'స్థాపకుడు & అధ్యక్షుడు', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80' },
  { name_en: 'Dr. Saraswathi Devi', name_te: 'డా. సరస్వతి దేవి', role_en: 'Secretary', role_te: 'కార్యదర్శి', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80' },
  { name_en: 'Sri. Venkat Reddy', name_te: 'శ్రీ. వెంకట్ రెడ్డి', role_en: 'Treasurer', role_te: 'కోశాధికారి', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
  { name_en: 'Mrs. Anitha Kumari', name_te: 'శ్రీమతి. అనిత కుమారి', role_en: 'Program Director', role_te: 'కార్యక్రమ సంచాలకురాలు', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80' },
];

const achievements = [
  { year: '2012', title_en: 'State Education Award', title_te: 'రాష్ట్ర విద్యా అవార్డు', icon: '🏆' },
  { year: '2015', title_en: 'Best NGO — Telangana', title_te: 'అత్యుత్తమ స్వచ్ఛంద సంస్థ — తెలంగాణ', icon: '🥇' },
  { year: '2018', title_en: 'Digital India Recognition', title_te: 'డిజిటల్ ఇండియా గుర్తింపు', icon: '💻' },
  { year: '2021', title_en: 'Women Empowerment Award', title_te: 'మహిళా సాధికారత అవార్డు', icon: '👩‍🎓' },
  { year: '2023', title_en: '10,000 Scholars Milestone', title_te: '10,000 స్కాలర్స్ మైలురాయి', icon: '🎓' },
];

const objectivesList = ['obj1','obj2','obj3','obj4'];

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="about-page">
      {/* Page Hero */}
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.about.title}</span>
          <h1 className="text-gradient">{t.about.title}</h1>
          <p>{t.about.shortTitle}</p>
        </div>
      </section>

      {/* History */}
      <section className="section-padding" style={{ background: 'var(--dark)' }}>
        <div className="container">
          <div className="about-history-grid">
            <div className="about-history-img">
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&q=80" alt="Trust history" />
              <div className="history-year-badge">Est. 2010</div>
            </div>
            <div className="about-history-content">
              <span className="section-tag">{t.about.history}</span>
              <h2 className="section-title">{t.about.history}</h2>
              <div className="divider" style={{ margin: '0 0 24px' }} />
              <p className="about-desc">{t.about.historyText}</p>
              <div className="history-timeline">
                {[{y:'2010',e:'Foundation established'},{y:'2013',e:'First scholarship batch'},{y:'2016',e:'Digital literacy wing launched'},{y:'2019',e:'Women empowerment programme'},{y:'2023',e:'10,000+ students reached'}].map((item,i)=>(
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-year">{item.y}</div>
                    <div className="timeline-event">{item.e}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding vm-section">
        <div className="vm-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'Our Purpose' : 'మా ఉద్దేశ్యం'}</span>
            <h2 className="section-title">{language === 'en' ? 'Vision & Mission' : 'దృష్టి & లక్ష్యం'}</h2>
          </div>
          <div className="vm-grid">
            <div className="vm-card glass-card">
              <div className="vm-icon">👁</div>
              <h3>{t.about.vision}</h3>
              <p>{t.about.visionText}</p>
            </div>
            <div className="vm-card glass-card highlight">
              <div className="vm-icon">🎯</div>
              <h3>{t.about.mission}</h3>
              <p>{t.about.missionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="section-padding founder-section">
        <div className="container">
          <div className="founder-grid">
            <div className="founder-image">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80" alt="Founder" />
              <div className="founder-name-card">
                <h4>{t.about.founderName}</h4>
                <span>{t.about.founderRole}</span>
              </div>
            </div>
            <div className="founder-content">
              <span className="section-tag">{t.about.founderTitle}</span>
              <h2 className="section-title">{t.about.founderTitle}</h2>
              <FaQuoteLeft className="founder-quote-icon" />
              <p className="founder-message">{t.about.founderMessage}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="section-padding objectives-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{t.about.objectives}</span>
            <h2 className="section-title">{t.about.objectives}</h2>
          </div>
          <div className="objectives-grid">
            {objectivesList.map((key, i) => (
              <div key={i} className="objective-card glass-card">
                <FaCheckCircle className="obj-check" />
                <p>{t.about[key]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding team-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{t.about.team}</span>
            <h2 className="section-title">{t.about.team}</h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((m, i) => (
              <div key={i} className="team-card glass-card">
                <div className="team-img-wrap">
                  <img src={m.img} alt={language === 'en' ? m.name_en : m.name_te} />
                  <div className="team-shine" />
                </div>
                <h4>{language === 'en' ? m.name_en : m.name_te}</h4>
                <span>{language === 'en' ? m.role_en : m.role_te}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding achievements-section">
        <div className="achievements-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{t.about.achievements}</span>
            <h2 className="section-title">{t.about.achievements}</h2>
          </div>
          <div className="achievements-list">
            {achievements.map((a, i) => (
              <div key={i} className="achievement-item glass-card">
                <div className="ach-icon">{a.icon}</div>
                <div className="ach-year">{a.year}</div>
                <div className="ach-title">{language === 'en' ? a.title_en : a.title_te}</div>
                <FaAward className="ach-badge" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
