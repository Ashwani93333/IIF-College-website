import React from 'react';
import { 
  MapPin, Phone, Mail, ExternalLink, Navigation, 
  Clock, ArrowUpRight 
} from 'lucide-react';

export default function CampusLocationSection() {
  const googleMapsUrl = "https://maps.app.goo.gl/Qf28ozWHGdLBrBzq7";
  const googleDirectionsUrl = "https://maps.app.goo.gl/Qf28ozWHGdLBrBzq7";

  return (
    <section className="section campus-location-unified-section theme-light-band" id="location">
      <div className="container">
        {/* Section Header (Centered Flanked Design matching benchmark) */}
        <div className="landing-section-header">
          <div className="landing-section-title-wrap">
            <h2 className="landing-section-title">Visit Our Greater Noida Campus</h2>
          </div>
          <p className="landing-section-subtitle">
            Conveniently situated in the educational hub of Knowledge Park III, Greater Noida
          </p>
        </div>

        {/* 2-Column Split: Left (Secretariat Desk Details) | Right (Interactive Google Map) */}
        <div className="location-split-grid">
          {/* Left Column: Admission Secretariat & Campus Desk Card */}
          <div className="secretariat-desk-card">
            <div>
              <h3 className="secretariat-card-title">Admission Secretariat &amp; Campus Desk</h3>
              <p className="secretariat-intro-text">
                Visit us for in-person counseling, guided campus tours, document verification, and admissions assistance.
              </p>
            </div>

            <div className="secretariat-contact-list">
              {/* Row 1: Campus Address */}
              <div className="contact-info-row">
                <div className="info-icon-pill">
                  <MapPin size={20} />
                </div>
                <div className="info-details-block">
                  <span className="info-sup-label">CAMPUS ADDRESS</span>
                  <p className="info-main-val">
                    Plot No. 45A, Knowledge Park III, Greater Noida, Delhi NCR – 201310, India
                  </p>
                </div>
              </div>

              {/* Row 2: Admission Helpline Numbers */}
              <div className="contact-info-row">
                <div className="info-icon-pill">
                  <Phone size={20} />
                </div>
                <div className="info-details-block">
                  <span className="info-sup-label">ADMISSION HELPLINE NUMBERS</span>
                  <p className="info-main-val">
                    <a href="tel:+919811971002">+91 98119 71002</a> / <a href="tel:+919811537057">+91 98115 37057</a> / 0120-2323683, 2323687
                  </p>
                </div>
              </div>

              {/* Row 3: Official Email Inquiries */}
              <div className="contact-info-row">
                <div className="info-icon-pill">
                  <Mail size={20} />
                </div>
                <div className="info-details-block">
                  <span className="info-sup-label">OFFICIAL EMAIL INQUIRIES</span>
                  <p className="info-main-val">
                    <a href="mailto:info@iifccms.edu.in">info@iifccms.edu.in</a> / <a href="mailto:admission@iifccms.edu.in">admission@iifccms.edu.in</a> / <a href="mailto:iifccms@gmail.com">iifccms@gmail.com</a>
                  </p>
                </div>
              </div>

              {/* Row 4: Visiting Hours & Days */}
              <div className="contact-info-row">
                <div className="info-icon-pill">
                  <Clock size={20} />
                </div>
                <div className="info-details-block">
                  <span className="info-sup-label">OFFICE VISITING HOURS</span>
                  <p className="info-main-val">
                    Monday through Saturday: 09:00 AM – 05:00 PM <span style={{ color: '#64748b', fontSize: '0.84rem' }}>(Sunday Closed)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Navigation Buttons */}
            <div className="secretariat-quick-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a 
                href={googleDirectionsUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secretariat-cta primary"
              >
                <Navigation size={15} />
                <span>Get Driving Directions</span>
              </a>
              <a 
                href={googleMapsUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secretariat-cta"
                style={{ background: '#ffffff', color: '#472510', border: '1.5px solid #472510' }}
              >
                <ExternalLink size={15} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Single Clean Google Maps Interactive View (no overlapping duplicate card) */}
          <div className="campus-map-card">
            <iframe 
              className="google-map-iframe"
              src="https://maps.google.com/maps?q=IIF+College+of+Commerce+and+Mgmt+Studies+(IIFCCMS),+Plot+no.+45A,+Knowledge+Park+III,+Greater+Noida,+Uttar+Pradesh+201310&t=&z=16&ie=UTF8&iwloc=A&output=embed"
              title="IIF College of Commerce and Mgmt Studies (IIFCCMS) Campus Location Map"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
