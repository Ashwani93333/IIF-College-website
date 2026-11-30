import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedSection: Wraps any section with a smooth, soft reveal animation
 * (soft upward drift + fade-in with cubic-bezier smoothing as shown in benchmark video)
 *
 * Props:
 * - children: JSX content
 * - className: optional additional CSS classes
 * - delay: optional delay in ms (e.g., 0, 100, 200)
 */
export default function AnimatedSection({ children, className = '', delay = 0, style = {} }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Once revealed, unobserve to keep it permanently visible & performant
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      {
        threshold: 0.12, // triggers softly when 12% is scrolled into view
        rootMargin: '0px 0px -40px 0px' // triggers just as section enters lower screen
      }
    );

    const currentElem = domRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) observer.unobserve(currentElem);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`landing-soft-reveal-wrapper ${isVisible ? 'is-revealed' : ''} ${className}`}
      style={{
        transitionDelay: delay ? `${delay}ms` : '0ms',
        ...style
      }}
    >
      {children}
    </div>
  );
}
