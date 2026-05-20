import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaArrowRight, FaTag } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './News.css';

const upcomingEvents = [
  {
    title_en: 'Annual Scholarship Distribution 2024',
    title_te: 'వార్షిక ఉపకార వేతన పంపిణీ 2024',
    date: '2024-03-15', time: '10:00 AM',
    location_en: 'Town Hall, Hyderabad', location_te: 'టౌన్ హాల్, హైదరాబాద్',
    cat_en: 'Scholarship', cat_te: 'ఉపకార వేతనం',
    img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80',
  },
  {
    title_en: 'Digital Literacy Workshop — Rural Schools',
    title_te: 'డిజిటల్ అక్షరాస్యత వర్క్‌షాప్ — గ్రామీణ పాఠశాలలు',
    date: '2024-03-22', time: '09:00 AM',
    location_en: 'Medak District', location_te: 'మెదక్ జిల్లా',
    cat_en: 'Workshop', cat_te: 'వర్క్‌షాప్',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80',
  },
  {
    title_en: 'Career Guidance Seminar for Students',
    title_te: 'విద్యార్థులకు కెరీర్ మార్గదర్శకత్వ సెమినార్',
    date: '2024-04-05', time: '11:00 AM',
    location_en: 'Osmania University, Hyderabad', location_te: 'ఉస్మానియా విశ్వవిద్యాలయం, హైదరాబాద్',
    cat_en: 'Seminar', cat_te: 'సెమినార్',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
  },
];

const newsItems = [
  {
    title_en: 'Vidya Jyoti Reaches 12,500 Students Across Telangana',
    title_te: 'విద్యా జ్యోతి తెలంగాణ అంతటా 12,500 విద్యార్థులను చేరుకుంది',
    date: '2024-02-10',
    excerpt_en: 'The trust has crossed a historic milestone, having now supported over 12,500 students with scholarships, coaching, and digital resources.',
    excerpt_te: 'న్యాసం ఒక చారిత్రక మైలురాయిని దాటింది, ఇప్పుడు ఉపకార వేతనాలు, కోచింగ్ మరియు డిజిటల్ వనరులతో 12,500 కంటే ఎక్కువ విద్యార్థులకు మద్దతు ఇచ్చింది.',
    img: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=600&q=80',
    cat_en: 'Milestone', cat_te: 'మైలురాయి',
  },
  {
    title_en: 'New Women Empowerment Centre Opens in Warangal',
    title_te: 'వరంగల్‌లో కొత్త మహిళా సాధికారత కేంద్రం తెరుచుకుంది',
    date: '2024-01-28',
    excerpt_en: 'A state-of-the-art skill development centre for women has been inaugurated in Warangal, offering tailoring, computer, and spoken English courses.',
    excerpt_te: 'వరంగల్‌లో మహిళలకు అత్యాధునిక నైపుణ్య అభివృద్ధి కేంద్రాన్ని ప్రారంభించారు, కుట్టు, కంప్యూటర్ మరియు స్పోకెన్ ఇంగ్లీష్ కోర్సులను అందిస్తోంది.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    cat_en: 'News', cat_te: 'వార్తలు',
  },
  {
    title_en: 'Free Coaching Programme Expands to 20 More Villages',
    title_te: 'ఉచిత కోచింగ్ కార్యక్రమం మరో 20 గ్రామాలకు విస్తరించింది',
    date: '2024-01-10',
    excerpt_en: 'Following the success of our rural coaching initiative, we are expanding our free coaching classes to 20 additional villages in Nalgonda district.',
    excerpt_te: 'మా గ్రామీణ కోచింగ్ కార్యక్రమం విజయవంతమైన తర్వాత, మేము నల్గొండ జిల్లాలో మరో 20 గ్రామాలకు మా ఉచిత కోచింగ్ తరగతులను విస్తరిస్తున్నాం.',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80',
    cat_en: 'Expansion', cat_te: 'విస్తరణ',
  },
  {
    title_en: 'Vidya Jyoti Wins State Education Excellence Award',
    title_te: 'విద్యా జ్యోతి రాష్ట్ర విద్యా శ్రేష్ఠత అవార్డు గెలుచుకుంది',
    date: '2023-12-20',
    excerpt_en: 'We are honoured to receive the State Education Excellence Award for outstanding contribution to rural education and women empowerment.',
    excerpt_te: 'గ్రామీణ విద్య మరియు మహిళా సాధికారతకు అత్యుత్తమ సహకారానికి రాష్ట్ర విద్యా శ్రేష్ఠత అవార్డు అందుకోవడం మాకు గర్వంగా ఉంది.',
    img: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80',
    cat_en: 'Award', cat_te: 'అవార్డు',
  },
];

const News = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [tab, setTab] = useState('news');

  return (
    <main className="news-page">
      {/* Page Hero */}
      <section className="page-hero news-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.nav.news}</span>
          <h1 className="text-gradient">{t.news.title}</h1>
          <p>{t.news.subtitle}</p>
        </div>
      </section>

      {/* Tabs */}
      <section className="news-tabs-section">
        <div className="container">
          <div className="news-tabs">
            <button className={`news-tab-btn ${tab === 'news' ? 'active' : ''}`} onClick={() => setTab('news')}>
              {t.news.latest}
            </button>
            <button className={`news-tab-btn ${tab === 'events' ? 'active' : ''}`} onClick={() => setTab('events')}>
              {t.news.upcoming}
            </button>
          </div>
        </div>
      </section>

      {/* News Articles */}
      {tab === 'news' && (
        <section className="section-padding" style={{ background: 'var(--dark)' }}>
          <div className="container">
            <div className="news-grid">
              {newsItems.map((item, i) => (
                <div key={i} className={`news-card glass-card ${i === 0 ? 'featured' : ''}`}>
                  <div className="news-img">
                    <img src={item.img} alt={language === 'en' ? item.title_en : item.title_te} />
                    <span className="news-cat">{language === 'en' ? item.cat_en : item.cat_te}</span>
                  </div>
                  <div className="news-body">
                    <div className="news-meta">
                      <FaCalendarAlt />
                      <span>{new Date(item.date).toLocaleDateString(language === 'en' ? 'en-IN' : 'te-IN', { year:'numeric', month:'long', day:'numeric' })}</span>
                    </div>
                    <h3 className="news-title">{language === 'en' ? item.title_en : item.title_te}</h3>
                    <p className="news-excerpt">{language === 'en' ? item.excerpt_en : item.excerpt_te}</p>
                    <button className="news-read-more">
                      {t.news.readMore} <FaArrowRight />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      {tab === 'events' && (
        <section className="section-padding" style={{ background: 'var(--dark)' }}>
          <div className="container">
            <div className="events-list">
              {upcomingEvents.map((ev, i) => (
                <div key={i} className="event-card glass-card">
                  <div className="event-img">
                    <img src={ev.img} alt={language === 'en' ? ev.title_en : ev.title_te} />
                  </div>
                  <div className="event-body">
                    <div className="event-cat">
                      <FaTag />
                      <span>{language === 'en' ? ev.cat_en : ev.cat_te}</span>
                    </div>
                    <h3 className="event-title">{language === 'en' ? ev.title_en : ev.title_te}</h3>
                    <div className="event-meta">
                      <span><FaCalendarAlt /> {new Date(ev.date).toLocaleDateString(language === 'en' ? 'en-IN' : 'te-IN', { year:'numeric', month:'long', day:'numeric' })}</span>
                      <span><FaClock /> {ev.time}</span>
                      <span><FaMapMarkerAlt /> {language === 'en' ? ev.location_en : ev.location_te}</span>
                    </div>
                    <button className="btn btn-outline event-register-btn">
                      {language === 'en' ? 'Register Now' : 'ఇప్పుడు నమోదు చేసుకోండి'} <FaArrowRight />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default News;
