import React from 'react';
import Navbar from '../components/public/Navbar';
import HeroSlider from '../components/public/HeroSlider';
import CoursesSection from '../components/public/CoursesSection';
import WhyChooseSection from '../components/public/WhyChooseSection';
import FacultySection from '../components/public/FacultySection';
import CampusTourSection from '../components/public/CampusTourSection';
import HighlightsSection from '../components/public/HighlightsSection';
import CombinedNoticesCcsuSection from '../components/public/CombinedNoticesCcsuSection';
import TestimonialsSection from '../components/public/TestimonialsSection';
import LandingPlacementSection from '../components/public/LandingPlacementSection';
import CampusLocationSection from '../components/public/CampusLocationSection';
import Footer from '../components/public/Footer';
import AnimatedSection from '../components/public/AnimatedSection';

export default function HomePage() {
  return (
    <div className="public-portal-root">
      {/* 1. Header & Navigation (Fixed/Sticky) */}
      <Navbar />

      {/* 2. Hero Visual Slider (Immediate visible viewport with entrance effect) */}
      <AnimatedSection delay={50}>
        <HeroSlider />
      </AnimatedSection>

      {/* 3. Academic Programs & Courses Offering (B.Com, BBA, B.A.) */}
      <AnimatedSection>
        <CoursesSection />
      </AnimatedSection>

      {/* 4. WHY IIFCCMS ? (A Community of Possibilities) */}
      <AnimatedSection>
        <WhyChooseSection />
      </AnimatedSection>

      {/* 5. FACULTY MENTORSHIP & LEADERSHIP */}
      <AnimatedSection>
        <FacultySection />
      </AnimatedSection>

      {/* 6. Campus Tour & World-Class Infrastructure */}
      <AnimatedSection>
        <CampusTourSection />
      </AnimatedSection>

      {/* 7. Campus Highlights (Continuous Photo Slider Matrix) */}
      <AnimatedSection>
        <HighlightsSection />
      </AnimatedSection>

      {/* 8. Official Notice Board & CCSU Weblinks */}
      <AnimatedSection>
        <CombinedNoticesCcsuSection />
      </AnimatedSection>

      {/* 9. TESTIMONIALS */}
      <AnimatedSection>
        <TestimonialsSection />
      </AnimatedSection>

      {/* 10. PLACEMENTS (Career Assistance & Recruiters) */}
      <AnimatedSection>
        <LandingPlacementSection />
      </AnimatedSection>

      {/* 11. Campus Location (Visit Our Greater Noida Campus) */}
      <AnimatedSection>
        <CampusLocationSection />
      </AnimatedSection>

      {/* 12. Clean Footer */}
      <AnimatedSection>
        <Footer />
      </AnimatedSection>
    </div>
  );
}
