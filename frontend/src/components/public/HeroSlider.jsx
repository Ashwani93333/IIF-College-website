import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  ChevronLeft, ChevronRight, Bell
} from 'lucide-react';

import { 
  banner1, banner2, banner3, banner4, bannerPresidentVisit 
} from '../../assets/assetImages';

export default function HeroSlider() {
  const { settings, heroSlides } = useApp();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(null);

  const defaultSlides = [
    {
      id: 1,
      bgImage: banner1,
      tag: "CAMPUS OVERVIEW",
      caption: "IIFCCMS • Greater Noida (College Code: 472/454)"
    },
    {
      id: 2,
      bgImage: banner2,
      tag: "SMART INFRASTRUCTURE",
      caption: "Expansive 6.47-Acre Lush Green Campus & Modern Academic Blocks"
    },
    {
      id: 3,
      bgImage: banner3,
      tag: "ACADEMIC OFFERINGS",
      caption: "Undergraduate Degree Programs • B.Com | B.B.A | B.A (NEP 2020)"
    },
    {
      id: 4,
      bgImage: banner4,
      tag: "CAREER LAUNCHPAD",
      caption: "Corporate Resource Centre & Marquee Industry Recruitment Partnerships"
    },
    {
      id: 5,
      bgImage: bannerPresidentVisit,
      tag: "GLOBAL ENGAGEMENT",
      caption: "Distinguished Academic Leadership with President of India – China Visit"
    }
  ];

  const slides = (heroSlides && heroSlides.filter(s => s.isActive !== false).length > 0)
    ? heroSlides.filter(s => s.isActive !== false)
    : defaultSlides;

  // Auto-scroll slides every 3 seconds continuously (even when mouse cursor is on photos)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div 
      className="hero-fullscreen-slider clear-view"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      id="hero"
    >
      {/* Slides Container - Full-bleed Photos with Minimal Left-Side Captions */}
      <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {slides.map((slide) => (
          <div 
            key={slide.id} 
            className="slider-slide clear-photo-slide" 
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          >
            <div className="hero-slide-shade" />
            <div className="hero-slide-content">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                {slide.tag && <span className="hero-slide-tag">{slide.tag}</span>}
                <span
                  className="hero-slide-tag"
                  style={{
                    background: '#592106',
                    color: '#fde047',
                    border: '1px solid rgba(253, 224, 71, 0.45)'
                  }}
                >
                  COLLEGE CODE: 472/454
                </span>
              </div>
              {slide.title ? (
                <>
                  <h2 className="hero-slide-caption">
                    {slide.title}
                  </h2>
                  {(slide.description || slide.caption) && (
                    <p className="hero-slide-description">
                      {(slide.description || slide.caption).replace(/College Code:\s*472(?!\/454)/gi, 'College Code: 472/454')}
                    </p>
                  )}
                </>
              ) : (
                (slide.description || slide.caption) && (
                  <p className="hero-slide-caption">
                    {(slide.description || slide.caption).replace(/College Code:\s*472(?!\/454)/gi, 'College Code: 472/454')}
                  </p>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        className="slider-nav-arrow prev" 
        onClick={handlePrev}
        aria-label="Previous Slide"
      >
        <ChevronLeft size={26} />
      </button>
      <button 
        className="slider-nav-arrow next" 
        onClick={handleNext}
        aria-label="Next Slide"
      >
        <ChevronRight size={26} />
      </button>

      {/* Running Latest Alert Marquee Bar Docked at Footer of Banner Photos */}
      <div className="announcement-marquee-wrapper slider-marquee-docked">
        <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="marquee-badge">
            <Bell size={13} style={{ display: 'inline', marginRight: '4px' }} />
            LATEST ALERTS
          </div>
          <div className="marquee-scroller">
            <span className="marquee-text">{settings.announcementTicker}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
