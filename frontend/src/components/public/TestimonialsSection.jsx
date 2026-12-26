import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  student1, student3, student5, student7,
  student10, student12, student15
} from '../../assets/assetImages';
import { useApp } from '../../context/AppContext';

// Original editorial testimonials, used only as a fallback when the backend
// has no published testimonials yet. Everything editable from the admin panel
// is served from the database and overrides these entries at runtime.
const DEFAULT_TESTIMONIALS = [
  {
    id: 'default-1',
    category: "Student",
    name: "Yashi",
    designation: "B.Com Honors Scholar",
    tag: "Student • Academic Excellence",
    photo: student1,
    quote: "The personalized mentorship, smart finance labs, and dedicated faculty have exceeded all my academic expectations."
  },
  {
    id: 'default-2',
    category: "Alumni",
    name: "Hemant Katyal",
    designation: "Founder Dhangaurd, Dubai",
    tag: "Alumni • FinTech Entrepreneur",
    photo: student3,
    quote: "IIFCCMS provides an exceptional learning ecosystem that instills corporate leadership and global financial acumen."
  },
  {
    id: 'default-3',
    category: "Dignitary",
    name: "D. Sankaran",
    designation: "Head HR – Grindwell Norton (Saint-Gobain)",
    tag: "Corporate Recruiter Partner",
    photo: student5,
    quote: "We deeply appreciate the high caliber, disciplined professional conduct, and analytical rigor of IIFCCMS scholars."
  },
  {
    id: 'default-4',
    category: "Employer",
    name: "Reshmi Menon",
    designation: "Early Talent Lead – Palo Alto",
    tag: "Corporate Talent Lead",
    photo: student7,
    quote: "Students are trained in the latest accounting and management methodologies, making them immediate industry contributors."
  },
  {
    id: 'default-5',
    category: "Alumni",
    name: "Nitin Sharma",
    designation: "Sr. Director & Solutions Architect, USA",
    tag: "Alumni • Tech & Strategy",
    photo: student10,
    quote: "I attribute much of my international career trajectory to the sound fundamentals and research-oriented pedagogy here."
  },
  {
    id: 'default-6',
    category: "Dignitary",
    name: "Padmashri Late Dr. Pritam Singh",
    designation: "Former Dean of IIM Bangalore",
    tag: "Distinguished Academician",
    photo: student12,
    quote: "An esteemed institution that sculpts future financial leaders, ethical managers, and visionary corporate contributors."
  },
  {
    id: 'default-7',
    category: "Employer",
    name: "Shipra Pandit",
    designation: "Director - HR at JUSPAY",
    tag: "FinTech Industry Leader",
    photo: student15,
    quote: "Recruiting from IIFCCMS has always been rewarding due to their solid domain knowledge, integrity, and disciplined conduct."
  }
];

const FALLBACK_PHOTOS = [student1, student3, student5, student7, student10, student12, student15];

export default function TestimonialsSection() {
  const { testimonials: apiTestimonials } = useApp();
  const scrollRef = useRef(null);
  const groupRef = useRef(null);
  const loopRef = useRef(0);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Published testimonials come from the admin-managed database records.
  // When none are available yet (e.g. fresh install), keep the original
  // editorial cards as a graceful fallback.
  const testimonials = useMemo(() => {
    const active = Array.isArray(apiTestimonials)
      ? apiTestimonials.filter(t => t.isActive !== false)
      : [];
    const source = active.length ? active : DEFAULT_TESTIMONIALS;

    return source.map((item, index) => ({
      id: item.id ?? `testimonial-${index}`,
      category: item.category || item.roleOrCategory || 'Student',
      name: item.name || item.studentName || 'Student',
      designation: item.designation || item.companyOrDesignation || item.programme || '',
      photo: item.photo || item.photoUrl || FALLBACK_PHOTOS[index % FALLBACK_PHOTOS.length],
      quote: item.quote || item.quoteText || ''
    }));
  }, [apiTestimonials]);

  // Honour the user's reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduceMotion(mq.matches);
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else mq.addListener(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply);
      else mq.removeListener(apply);
    };
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  // Measure one full set (group width + inter-group gap) once and on resize
  // so the seamless loop point stays exact without per-frame layout reads.
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return undefined;
    const track = group.parentElement;

    const measure = () => {
      const gap = track
        ? parseFloat(getComputedStyle(track).columnGap) || 0
        : 0;
      loopRef.current = group.offsetWidth + gap;
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(group);
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Continuous, slow right-to-left movement with a seamless loop.
  // Uses native horizontal scroll so touch devices can swipe naturally.
  useEffect(() => {
    const viewport = scrollRef.current;
    if (!viewport || reduceMotion) return undefined;

    let rafId;
    let last = performance.now();
    const speed = 30; // px per second — slow, editorial pace

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!pausedRef.current) {
        viewport.scrollLeft += speed * dt;
        const loop = loopRef.current;
        if (loop > 0 && viewport.scrollLeft >= loop) {
          viewport.scrollLeft -= loop;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion]);

  if (!testimonials.length) return null;

  const renderCard = (item) => (
    <article
      key={item.id}
      className="testimonial-auto-card"
      title={`${item.name} - ${item.designation}`}
    >
      <div className="testimonial-card-photo-box">
        <img
          src={item.photo}
          alt={item.name}
          className="testimonial-card-photo-img"
          loading="lazy"
        />
      </div>

      <div className="testimonial-card-info">
        <span className="testimonial-card-category">{item.category}</span>
        <h3 className="testimonial-card-name">{item.name}</h3>
        <p className="testimonial-card-role">{item.designation}</p>
      </div>

      <div className="testimonial-card-quote-box">
        <p className="testimonial-quote-text">"{item.quote}"</p>
      </div>
    </article>
  );

  return (
    <section className="section testimonials-auto-slider-section theme-plum-band" id="testimonials">
      <div className="container">
        {/* Section Heading (Centered Flanked Design matching benchmark) */}
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">Testimonials &amp; Student Voices</h2>
          </div>
          <p className="landing-section-subtitle">
            Inspiring journeys and authentic experiences from our scholars and alumni
          </p>
        </div>

        {/* Auto-sliding Carousel Viewport */}
        <div
          className="testimonials-carousel-viewport"
          ref={scrollRef}
          role="region"
          aria-label="Testimonials carousel"
          tabIndex={0}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="testimonials-cards-sliding-track">
            {/* Two identical groups create a seamless infinite loop */}
            <div className="testimonial-slide-group" ref={groupRef}>
              {testimonials.map(renderCard)}
            </div>
            <div className="testimonial-slide-group" aria-hidden="true">
              {testimonials.map(renderCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
