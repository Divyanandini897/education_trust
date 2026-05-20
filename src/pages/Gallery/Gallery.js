import React, { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaPlay } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../translations';
import './Gallery.css';

const allImages = [
  { src: 'https://images.unsplash.com/photo-1567057419565-4349c49d8a04?w=800&q=80', cat: 'workshops', thumb: 'https://images.unsplash.com/photo-1567057419565-4349c49d8a04?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', cat: 'students', thumb: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80', cat: 'events', thumb: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80', cat: 'activities', thumb: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80', cat: 'events', thumb: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80', cat: 'workshops', thumb: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', cat: 'activities', thumb: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80', cat: 'students', thumb: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=800&q=80', cat: 'events', thumb: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80', cat: 'workshops', thumb: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80', cat: 'students', thumb: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=70' },
  { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80', cat: 'activities', thumb: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=70' },
];

const videos = [
  { thumb: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=600&q=80', title_en: 'Annual Day Highlights 2023', title_te: 'వార్షిక దినోత్సవ విశేషాలు 2023', url: '#' },
  { thumb: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80', title_en: 'Scholarship Distribution Ceremony', title_te: 'ఉపకార వేతన పంపిణీ వేడుక', url: '#' },
  { thumb: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80', title_en: 'Women Empowerment Workshop', title_te: 'మహిళా సాధికారత వర్క్‌షాప్', url: '#' },
];

const Gallery = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8);

  const filters = [
    { key: 'all',       label: t.gallery.all },
    { key: 'events',    label: t.gallery.events },
    { key: 'students',  label: t.gallery.students },
    { key: 'workshops', label: t.gallery.workshops },
    { key: 'activities',label: t.gallery.activities },
  ];

  const filtered = activeFilter === 'all'
    ? allImages
    : allImages.filter(img => img.cat === activeFilter);

  const visible = filtered.slice(0, visibleCount);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prevImg = () => setLightbox(p => (p - 1 + filtered.length) % filtered.length);
  const nextImg = () => setLightbox(p => (p + 1) % filtered.length);

  return (
    <main className="gallery-page">
      {/* Page Hero */}
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=1600&q=80')" }}>
        <div className="container">
          <span className="section-tag">{t.gallery.title}</span>
          <h1 className="text-gradient">{t.gallery.title}</h1>
          <p>{t.gallery.subtitle}</p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding" style={{ background: 'var(--dark)' }}>
        <div className="container">
          {/* Filters */}
          <div className="gallery-filters">
            {filters.map(f => (
              <button
                key={f.key}
                className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
                onClick={() => { setActiveFilter(f.key); setVisibleCount(8); }}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {visible.map((img, i) => (
              <div key={i} className="gallery-item" onClick={() => openLightbox(i)}>
                <img src={img.thumb} alt={img.cat} loading="lazy" />
                <div className="gallery-item-overlay">
                  <div className="gallery-zoom">⊕</div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          {visibleCount < filtered.length && (
            <div className="text-center" style={{ marginTop: 40 }}>
              <button
                className="btn btn-outline"
                onClick={() => setVisibleCount(v => v + 4)}
              >
                {t.gallery.loadMore}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Video Gallery */}
      <section className="section-padding video-gallery-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-tag">{t.gallery.videos}</span>
            <h2 className="section-title">{t.gallery.videos}</h2>
          </div>
          <div className="video-grid">
            {videos.map((v, i) => (
              <div key={i} className="video-card glass-card">
                <div className="video-thumb">
                  <img src={v.thumb} alt={language === 'en' ? v.title_en : v.title_te} />
                  <div className="video-overlay">
                    <a href={v.url} className="play-btn" aria-label="Play video">
                      <FaPlay />
                    </a>
                  </div>
                </div>
                <div className="video-info">
                  <h4>{language === 'en' ? v.title_en : v.title_te}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lb-close" onClick={closeLightbox}><FaTimes /></button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); prevImg(); }}><FaChevronLeft /></button>
          <div className="lb-img-wrap" onClick={e => e.stopPropagation()}>
            <img src={filtered[lightbox].src} alt="Gallery" />
          </div>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); nextImg(); }}><FaChevronRight /></button>
          <div className="lb-counter">{lightbox + 1} / {filtered.length}</div>
        </div>
      )}
    </main>
  );
};

export default Gallery;
