import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  facChairman,
  facManjuAgarwal,
  facRkAgarwal,
  facDeepakBansal,
  facPadmaMishra,
  facUmangGupta,
  facGouthamSandilya
} from '../../assets/assetImages';

export default function FacultySection() {
  const scrollRef = useRef(null);
  const groupRef = useRef(null);
  const loopRef = useRef(0);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Core Faculty Members with authentic photos from web photographs
  const defaultFacultyList = [
    {
      id: 1,
      name: "Dr. J. D. Agarwal",
      designation: "Founder Chairman & Chief Mentor",
      department: "Executive Academic Council",
      credential: "Ph.D. Economics • Eminent Economist",
      photoUrl: facChairman
    },
    {
      id: 2,
      name: "Prof. (Dr.) Manju Agarwal",
      designation: "Professor of Economics & Senior Mentor",
      department: "Department of Commerce",
      credential: "Ph.D. (DSE), ITP (London Business School)",
      photoUrl: facManjuAgarwal
    },
    {
      id: 3,
      name: "Prof. R. K. Agarwal",
      designation: "Professor of Accounting & Taxation",
      department: "Department of Commerce",
      credential: "M.Com. (DU), CA (FCA), FCS",
      photoUrl: facRkAgarwal
    },
    {
      id: 4,
      name: "Prof. Deepak Bansal",
      designation: "Assistant Professor - IT & Analytics",
      department: "Department of Commerce",
      credential: "M.Sc. CS, M.Com., ADSM (NIIT)",
      photoUrl: facDeepakBansal
    },
    {
      id: 5,
      name: "Mr. Padma Kanta Mishra",
      designation: "Faculty in Accounting & Finance",
      department: "Department of Commerce",
      credential: "I.C.W.A (Inter), M.Phil., UGC-NET",
      photoUrl: facPadmaMishra
    },
    {
      id: 6,
      name: "Dr. Umang Gupta",
      designation: "Faculty in General Management",
      department: "Department of Management",
      credential: "Ph.D. (IIT Roorkee), MBA, UGC-NET JRF",
      photoUrl: facUmangGupta
    },
    {
      id: 7,
      name: "Mr. Goutham Sandilya",
      designation: "Faculty in Finance & Valuation",
      department: "Department of Management",
      credential: "Fellow (IIT Roorkee Scholar), PGDM",
      photoUrl: facGouthamSandilya
    }
  ];

  // Authentic faculty portraits are imported from
  // assets/web photographs/faculty photos so the landing page never falls back
  // to stale or external image URLs.
  const facultyList = defaultFacultyList;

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

  const renderCard = (item) => (
    <article
      key={item.id}
      className="faculty-auto-card"
      title={`${item.name} - ${item.designation}`}
    >
      <div className="faculty-card-photo-box">
        <img
          src={item.photoUrl}
          alt={item.name}
          className="faculty-card-photo-img"
          loading="lazy"
        />
      </div>

      <div className="faculty-card-info">
        <span className="faculty-card-category">{item.department}</span>
        <h3 className="faculty-card-name">{item.name}</h3>
        <p className="faculty-card-role">{item.designation}</p>
      </div>

      <div className="faculty-card-badge-row">
        <span className="faculty-card-cred-badge">{item.credential}</span>
      </div>
    </article>
  );

  return (
    <section className="section faculty-auto-slider-section" id="faculty" style={{ background: '#eaffef' }}>
      <div className="container">
        {/* Top Header (Centered Flanked Design matching benchmark) */}
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">Faculty Mentorship &amp; Leadership</h2>
          </div>
          <p className="landing-section-subtitle">
            Distinguished academicians and industry veterans shaping future leaders &bull;{' '}
            <Link to="/faculty" style={{ color: 'var(--primary-navy-dark)', textDecoration: 'underline', fontWeight: 700 }}>
              View All Faculty Directory &rarr;
            </Link>
          </p>
        </div>

        {/* Auto-sliding Track Container */}
        <div
          className="faculty-carousel-viewport"
          ref={scrollRef}
          role="region"
          aria-label="Faculty members carousel"
          tabIndex={0}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="faculty-cards-sliding-track">
            {/* Two identical groups create a seamless infinite loop */}
            <div className="faculty-slide-group" ref={groupRef}>
              {facultyList.map(renderCard)}
            </div>
            <div className="faculty-slide-group" aria-hidden="true">
              {facultyList.map(renderCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
