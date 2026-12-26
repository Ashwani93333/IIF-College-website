import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { DEFAULT_FACULTY, toFacultyCard } from '../../utils/facultyUtils';

export default function FacultySection() {
  const { faculty } = useApp();
  const scrollRef = useRef(null);
  const groupRef = useRef(null);
  const loopRef = useRef(0);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showDuplicateGroup, setShowDuplicateGroup] = useState(false);

  // Live faculty directory managed from Admin -> Faculty CMS. The bundled
  // profiles are only a fallback for a completely empty database.
  const sourceFaculty = Array.isArray(faculty) && faculty.length > 0 ? faculty : DEFAULT_FACULTY;
  const facultyList = sourceFaculty.map(toFacultyCard);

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
  // The duplicate group is only rendered when the cards overflow the viewport;
  // otherwise every photo would appear twice side by side.
  useEffect(() => {
    const group = groupRef.current;
    const viewport = scrollRef.current;
    if (!group || !viewport) return undefined;
    const track = group.parentElement;

    const measure = () => {
      const gap = track
        ? parseFloat(getComputedStyle(track).columnGap) || 0
        : 0;
      loopRef.current = group.offsetWidth + gap;
      setShowDuplicateGroup(group.offsetWidth > viewport.clientWidth + 1);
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
    <section className="section faculty-auto-slider-section theme-plum-band" id="faculty">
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
          <div
            className="faculty-cards-sliding-track"
            style={showDuplicateGroup ? undefined : { margin: '0 auto' }}
          >
            <div className="faculty-slide-group" ref={groupRef}>
              {facultyList.map(renderCard)}
            </div>
            {/* The second group is only used to make large lists loop seamlessly;
                it stays hidden for short lists so no photo is shown twice. */}
            {showDuplicateGroup && (
              <div className="faculty-slide-group" aria-hidden="true">
                {facultyList.map(renderCard)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
