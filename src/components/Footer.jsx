import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronUp, 
  Globe,
  Share2,
  Send,
  ExternalLink
} from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import './Footer.css';

// Lightweight, crisp SVG icons for social channels
function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const elem = document.querySelector(href);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      {/* Top Footer Grid */}
      <div className="container footer-container">
        {/* Col 1: Brand & Purpose */}
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <div className="footer-brand-icon">
              {!logoError ? (
                <img 
                  src={ivDetails.logo} 
                  alt="IJCE x Roriri Logo"
                  className="brand-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <Building2 size={22} />
              )}
            </div>
            <div>
              <span className="footer-brand-title">IJCE × Roriri</span>
              <span className="footer-brand-sub">IV 2026 • Dept. of CSE</span>
            </div>
          </div>

          <p className="footer-brand-desc">
            An official institutional collaboration between <strong>{ivDetails.collegeName}</strong> (Department of Computer Science & Engineering) and <strong>{ivDetails.hostCompany}</strong>, Kalakad.
          </p>

          <div className="footer-social-links">
            <a 
              href={ivDetails.socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn" 
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>
            <a 
              href={ivDetails.socialLinks.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn" 
              aria-label="Instagram Profile"
            >
              <InstagramIcon size={18} />
            </a>
            <a 
              href={ivDetails.socialLinks.facebook} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn" 
              aria-label="Facebook Page"
            >
              <FacebookIcon size={18} />
            </a>
            <a 
              href={ivDetails.socialLinks.youtube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn" 
              aria-label="YouTube Channel"
            >
              <YoutubeIcon size={18} />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links-list">
            <li><a href="#hero" onClick={(e) => handleNavClick(e, '#hero')}>Home Overview</a></li>
            <li><a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About Industrial Visit</a></li>
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>5 Core Sessions</a></li>
            <li><a href="#statistics" onClick={(e) => handleNavClick(e, '#statistics')}>Participation Metrics</a></li>
            <li><a href="#gallery" onClick={(e) => handleNavClick(e, '#gallery')}>Event Gallery</a></li>
            <li><a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')}>Faculty & Student Feedback</a></li>
          </ul>
        </div>

        {/* Col 3: 5 Key Sessions */}
        <div className="footer-col">
          <h4 className="footer-heading">Key Modules</h4>
          <ul className="footer-links-list">
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>Corporate Induction</a></li>
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>AI & LLM In Practice</a></li>
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>Modern Full-Stack Dev</a></li>
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>Resume & Placement Prep</a></li>
            <li><a href="#activities" onClick={(e) => handleNavClick(e, '#activities')}>Team Building & Fun Games</a></li>
          </ul>
        </div>

        {/* Col 4: Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Locations & Contact</h4>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={16} className="contact-icon" />
              <span>{ivDetails.collegeName}, Tuticorin - 628851</span>
            </li>
            <li className="footer-contact-item">
              <Building2 size={16} className="contact-icon" />
              <span>{ivDetails.contactInfo.hostAddress}</span>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} className="contact-icon" />
              <a href={`mailto:${ivDetails.contactInfo.email}`} style={{ color: 'inherit' }}>
                {ivDetails.contactInfo.email}
              </a>
            </li>
            <li className="footer-contact-item">
              <Phone size={16} className="contact-icon" />
              <a href={`tel:${ivDetails.contactInfo.phone.replace(/[^0-9+]/g, '')}`} style={{ color: 'inherit' }}>
                {ivDetails.contactInfo.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Back-to-Top */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright-text">
            © 2026 <strong>{ivDetails.collegeName}</strong> & <strong>{ivDetails.hostCompany}</strong>. All Rights Reserved.
          </p>

          <p className="credit-text">
            Department of Computer Science & Engineering • Class of 2023–2027
          </p>

          <button 
            type="button" 
            className="back-to-top-btn" 
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Top</span>
            <ChevronUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
