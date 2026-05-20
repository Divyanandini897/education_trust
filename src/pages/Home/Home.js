import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import {
  FaArrowRight, FaPlay, FaGraduationCap, FaHeart, FaUsers, FaGlobe,
  FaQuoteLeft, FaStar, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
  FaWhatsapp, FaChevronLeft, FaChevronRight
} from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Home.css';

/* ───── Hero Slides ───── */
const heroSlides = [
  {
    bg: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&q=80',
    badge_en: 'Empowering Through Education',
    badge_te: 'విద్య ద్వారా సాధికారత',
  },
  {
    bg: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80',
    badge_en: 'Transforming Rural Lives',
    badge_te: 'గ్రామీణ జీవితాలను మార్చడం',
  },
  {
    bg: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80',
    badge_en: 'Scholarships & Skill Development',
    badge_te: 'ఉపకార వేతనాలు & నైపుణ్య అభివృద్ధి',
  },
  {
    bg: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80',
    badge_en: 'Women Empowerment & Digital Literacy',
    badge_te: 'మహిళా సాధికారత & డిజిటల్ అక్షరాస్యత',
  },
];

/* ───── Stats ───── */
const statsData = [
  { icon: <FaGraduationCap />, count: 12500, suffix: '+', key: 'students', color: '#2d9e5f' },
  { icon: <FaHeart />, count: 3200, suffix: '+', key: 'scholarships', color: '#f59e0b' },
  { icon: <FaUsers />, count: 850, suffix: '+', key: 'volunteers', color: '#06b6d4' },
  { icon: <FaGlobe />, count: 200, suffix: '+', key: 'villages', color: '#8b5cf6' },
];

/* ───── Programs ───── */
const programsData = [
  { icon: '🎓', key: 'scholarship', color: '#1a6b3c', gradient: 'linear-gradient(135deg,#1a6b3c,#2d9e5f)' },
  { icon: '💻', key: 'digital', color: '#0e7490', gradient: 'linear-gradient(135deg,#0e7490,#06b6d4)' },
  { icon: '📚', key: 'coaching', color: '#7c3aed', gradient: 'linear-gradient(135deg,#7c3aed,#8b5cf6)' },
  { icon: '👩', key: 'women', color: '#be185d', gradient: 'linear-gradient(135deg,#be185d,#ec4899)' },
  { icon: '🌾', key: 'rural', color: '#b45309', gradient: 'linear-gradient(135deg,#b45309,#f59e0b)' },
  { icon: '🧠', key: 'career', color: '#0369a1', gradient: 'linear-gradient(135deg,#0369a1,#38bdf8)' },
];

/* ───── Testimonials ───── */
const testimonials = [
  {
    name_en: 'Priya Sharma', name_te: 'ప్రియ శర్మ',
    text_en: 'The scholarship from Vidya Jyoti changed my life completely. I am now pursuing my engineering degree thanks to their support.',
    text_te: 'విద్యా జ్యోతి నుండి ఉపకార వేతనం నా జీవితాన్ని పూర్తిగా మార్చింది. వారి మద్దతుతో నేను ఇప్పుడు నా ఇంజినీరింగ్ డిగ్రీ చదువుతున్నాను.',
    role_en: 'Engineering Student', role_te: 'ఇంజినీరింగ్ విద్యార్థి',
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80',
    stars: 5,
  },
  {
    name_en: 'Ravi Kumar', name_te: 'రవి కుమార్',
    text_en: 'Free coaching helped me crack the government exam. I am now a government employee and proud supporter of this trust.',
    text_te: 'ఉచిత కోచింగ్ నాకు ప్రభుత్వ పరీక్ష పాస్ కావడంలో సహాయపడింది. నేను ఇప్పుడు ప్రభుత్వ ఉద్యోగిని మరియు ఈ న్యాసానికి గర్విత మద్దతుదారుని.',
    role_en: 'Government Employee', role_te: 'ప్రభుత్వ ఉద్యోగి',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    stars: 5,
  },
  {
    name_en: 'Lakshmi Devi', name_te: 'లక్ష్మి దేవి',
    text_en: 'The women skill development program gave me the confidence to start my own tailoring business. Thank you Vidya Jyoti!',
    text_te: 'మహిళా నైపుణ్య అభివృద్ధి కార్యక్రమం నాకు నా స్వంత కుట్టు వ్యాపారం ప్రారంభించే విశ్వాసం ఇచ్చింది. ధన్యవాదాలు విద్యా జ్యోతి!',
    role_en: 'Entrepreneur', role_te: 'వ్యాపారవేత్త',
    img: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=200&q=80',
    stars: 5,
  },
];

/* ───── Gallery Preview ───── */
const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1567057419565-4349c49d8a04?w=600&q=80', cat_en: 'Workshop', cat_te: 'వర్క్‌షాప్' },
  { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80', cat_en: 'Students', cat_te: 'విద్యార్థులు' },
  { src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80', cat_en: 'Event', cat_te: 'కార్యక్రమం' },
  { src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80', cat_en: 'Activity', cat_te: 'కార్యకలాపం' },
  { src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80', cat_en: 'Seminar', cat_te: 'సెమినార్' },
  { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', cat_en: 'Teaching', cat_te: 'బోధన' },
];

/* ───── Counter Hook ───── */
function useCounter(target, isVisible) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, isVisible]);
  return count;
}

/* ───── Stat Item ───── */
function StatItem({ stat, t, isVisible }) {
  const count = useCounter(stat.count, isVisible);
  return (
    <div className="stat-item">
      <div className="stat-icon" style={{ background: `${stat.color}22`, color: stat.color }}>{stat.icon}</div>
      <div className="stat-number" style={{ color: stat.color }}>
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="stat-label">{t.stats[stat.key]}</div>
    </div>
  );
}

/* ───── HOME PAGE ───── */
const Home = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);
  const sliderRef = useRef(null);

  // Auto-play hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Stats intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const gallerySettings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 540, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <main className="home">

      {/* ───── HERO SECTION ───── */}
      <section className="hero">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.bg})` }}
          />
        ))}
        <div className="hero-overlay" />

        {/* Floating particles */}
        <div className="hero-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="hero-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="container hero-content">
          <div className="hero-badge animate-fadeInUp">
            <span className="badge-dot" />
            {language === 'en' ? heroSlides[currentSlide].badge_en : heroSlides[currentSlide].badge_te}
          </div>
          <h1 className="hero-welcome animate-fadeInUp delay-100">{t.hero.welcome}</h1>
          <p className="hero-subtitle animate-fadeInUp delay-200">{t.hero.subtitle}</p>
          <blockquote className="hero-quote animate-fadeInUp delay-300">
            <FaQuoteLeft className="quote-icon" />
            {t.hero.quote}
          </blockquote>
          <div className="hero-ctas animate-fadeInUp delay-400">
            <Link to="/contact" className="btn btn-primary hero-btn">
              {t.hero.cta1} <FaArrowRight />
            </Link>
            <Link to="/volunteer" className="btn btn-secondary hero-btn">
              {t.hero.cta2}
            </Link>
          </div>

          {/* Slide indicators */}
          <div className="hero-dots">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Prev/Next */}
        <button className="hero-nav prev" onClick={() => setCurrentSlide(p => (p - 1 + heroSlides.length) % heroSlides.length)}>
          <FaChevronLeft />
        </button>
        <button className="hero-nav next" onClick={() => setCurrentSlide(p => (p + 1) % heroSlides.length)}>
          <FaChevronRight />
        </button>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        </div>
      </section>

      {/* ───── ABOUT INTRO ───── */}
      <section className="about-intro section-padding">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image animate-fadeInLeft">
              <img
                src="https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=700&q=80"
                alt="Students learning"
              />
              <div className="about-intro-badge">
                <span className="badge-number">15+</span>
                <span className="badge-text">{language === 'en' ? 'Years of Impact' : 'సంవత్సరాల ప్రభావం'}</span>
              </div>
            </div>
            <div className="about-intro-content animate-fadeInRight">
              <span className="section-tag">{t.about.shortTitle}</span>
              <h2 className="section-title">{t.about.title}</h2>
              <div className="divider" style={{ margin: '0 0 20px' }} />
              <p className="about-intro-text">{t.about.who}</p>
              <div className="about-intro-points">
                <div className="about-point">
                  <div className="point-icon">👁</div>
                  <div>
                    <h4>{t.about.vision}</h4>
                    <p>{t.about.visionText}</p>
                  </div>
                </div>
                <div className="about-point">
                  <div className="point-icon">🎯</div>
                  <div>
                    <h4>{t.about.mission}</h4>
                    <p>{t.about.missionText}</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="btn btn-outline">
                {language === 'en' ? 'Learn More About Us' : 'మా గురించి మరింత తెలుసుకోండి'} <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 50 }}>
            <span className="section-tag">{language === 'en' ? 'Our Impact' : 'మా ప్రభావం'}</span>
            <h2 className="section-title">{t.stats.title}</h2>
          </div>
          <div className="stats-grid">
            {statsData.map((stat, i) => (
              <StatItem key={i} stat={stat} t={t} isVisible={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── PROGRAMS ───── */}
      <section className="programs-section section-padding">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'What We Do' : 'మేం ఏం చేస్తాం'}</span>
            <h2 className="section-title">{t.programs.title}</h2>
            <p className="section-subtitle">{t.programs.subtitle}</p>
          </div>
          <div className="programs-grid">
            {programsData.map((prog, i) => (
              <div key={i} className="program-card glass-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="program-icon-wrap" style={{ background: prog.gradient }}>
                  <span className="program-icon">{prog.icon}</span>
                </div>
                <h3 className="program-title">{t.programs[prog.key].title}</h3>
                <p className="program-desc">{t.programs[prog.key].desc}</p>
                <Link to="/programs" className="program-link">
                  {t.programs.learnMore} <FaArrowRight />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 40 }}>
            <Link to="/programs" className="btn btn-primary">
              {language === 'en' ? 'View All Programs' : 'అన్ని కార్యక్రమాలు చూడండి'} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIALS ───── */}
      <section className="testimonials-section section-padding">
        <div className="testimonials-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'Testimonials' : 'సాక్ష్యాలు'}</span>
            <h2 className="section-title">{t.testimonials.title}</h2>
            <p className="section-subtitle">{t.testimonials.subtitle}</p>
          </div>
          <Slider {...sliderSettings} ref={sliderRef}>
            {testimonials.map((item, i) => (
              <div key={i} className="testimonial-slide">
                <div className="testimonial-card glass-card">
                  <div className="testimonial-stars">
                    {[...Array(item.stars)].map((_, s) => <FaStar key={s} />)}
                  </div>
                  <FaQuoteLeft className="testimonial-quote-icon" />
                  <p className="testimonial-text">
                    {language === 'en' ? item.text_en : item.text_te}
                  </p>
                  <div className="testimonial-author">
                    <img src={item.img} alt={language === 'en' ? item.name_en : item.name_te} className="testimonial-avatar" />
                    <div>
                      <h4>{language === 'en' ? item.name_en : item.name_te}</h4>
                      <span>{language === 'en' ? item.role_en : item.role_te}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* ───── GALLERY PREVIEW ───── */}
      <section className="gallery-preview section-padding">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{language === 'en' ? 'Our Gallery' : 'మా గ్యాలరీ'}</span>
            <h2 className="section-title">{t.gallery.title}</h2>
            <p className="section-subtitle">{t.gallery.subtitle}</p>
          </div>
          <Slider {...gallerySettings}>
            {galleryImages.map((img, i) => (
              <div key={i} className="gallery-slide">
                <div className="gallery-card">
                  <img src={img.src} alt={language === 'en' ? img.cat_en : img.cat_te} />
                  <div className="gallery-overlay">
                    <span className="gallery-cat">{language === 'en' ? img.cat_en : img.cat_te}</span>
                    <FaPlay className="gallery-play" />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
          <div className="text-center" style={{ marginTop: 40 }}>
            <Link to="/gallery" className="btn btn-outline">
              {language === 'en' ? 'View Full Gallery' : 'పూర్తి గ్యాలరీ చూడండి'} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ───── CONTACT PREVIEW ───── */}
      <section className="contact-preview section-padding">
        <div className="container">
          <div className="contact-preview-grid">
            <div className="contact-preview-content">
              <span className="section-tag">{language === 'en' ? 'Get In Touch' : 'సంప్రదించండి'}</span>
              <h2 className="section-title">{t.contact.title}</h2>
              <div className="contact-preview-items">
                <div className="contact-preview-item">
                  <div className="cp-icon"><FaMapMarkerAlt /></div>
                  <div>
                    <h4>{t.contact.address}</h4>
                    <p>{t.contact.addressVal}</p>
                  </div>
                </div>
                <div className="contact-preview-item">
                  <div className="cp-icon"><FaPhoneAlt /></div>
                  <div>
                    <h4>{t.contact.phone}</h4>
                    <p><a href={`tel:${t.contact.phoneVal}`}>{t.contact.phoneVal}</a></p>
                  </div>
                </div>
                <div className="contact-preview-item">
                  <div className="cp-icon"><FaEnvelope /></div>
                  <div>
                    <h4>{t.contact.email}</h4>
                    <p><a href={`mailto:${t.contact.emailVal}`}>{t.contact.emailVal}</a></p>
                  </div>
                </div>
              </div>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary whatsapp-btn"
              >
                <FaWhatsapp /> {t.contact.whatsapp}
              </a>
            </div>
            <div className="contact-preview-map">
              <iframe
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.9040789395!2d78.24323427441406!3d17.412281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───── CTA BANNER ───── */}
      <section className="cta-banner">
        <div className="cta-bg" />
        <div className="container cta-content">
          <h2>{language === 'en' ? 'Join Us in Making a Difference' : 'మార్పు తీసుకురావడంలో మాతో చేరండి'}</h2>
          <p>{language === 'en'
            ? 'Every contribution, big or small, helps a student achieve their dream.'
            : 'ప్రతి సహకారం, పెద్దదైనా చిన్నదైనా, ఒక విద్యార్థి తన కలను సాధించడంలో సహాయపడుతుంది.'}</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary">{t.hero.cta1}</Link>
            <Link to="/volunteer" className="btn btn-secondary">{t.hero.cta2}</Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;
