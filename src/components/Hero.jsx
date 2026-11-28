import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Laptop, 
  Award,
  ChevronRight,
  GraduationCap,
  Gamepad2
} from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import { handleImageError } from '../utils/imageHelper';
import './Hero.css';

export default function Hero() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background Glowing Orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="container hero-wrapper">
        {/* Centered Top Quote Badge Pill */}
        <div className="hero-top-badge-row">
          <div className="hero-badge animate-fade-in">
            <span className="badge-text">
              &ldquo;{ivDetails.heroBadgeQuote}&rdquo;
            </span>
          </div>
        </div>

        <div className="hero-container">
          <div className="hero-content">

          {/* Main Headline */}
          <h1 className="hero-headline">
            Inspiring Ideas. <br />
            <span className="gradient-text">Creating Connections.</span> <br />
            Building Futures.
          </h1>

          {/* Subheading Narrative */}
          <p className="hero-description">
            Experience the collaborative journey of <strong>{ivDetails.studentCount} final-year Computer Science & Engineering</strong> scholars and <strong>{ivDetails.facultyCount} faculty coordinators</strong> from <strong>{ivDetails.collegeName}</strong> exploring enterprise AI, software engineering, and corporate culture at <strong>{ivDetails.hostCompany}</strong>, {ivDetails.city}.
          </p>

          {/* Key Event Quick Meta Pills */}
          <div className="hero-meta-grid">
            <div className="meta-pill">
              <MapPin size={16} className="meta-icon" />
              <span>{ivDetails.venue}</span>
            </div>
            <div className="meta-pill">
              <Calendar size={16} className="meta-icon" />
              <span>{ivDetails.dateFormatted} ({ivDetails.day})</span>
            </div>
            <div className="meta-pill">
              <Users size={16} className="meta-icon" />
              <span>{ivDetails.cohortYear} • {ivDetails.studentCount} Students + {ivDetails.facultyCount} Staffs</span>
            </div>
          </div>

          {/* Dual Action Buttons */}
          <div className="hero-actions">
            <a
              href="#activities"
              className="btn btn-primary"
              onClick={(e) => scrollToSection(e, 'activities')}
            >
              <span>Explore 5 Sessions</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#testimonials"
              className="btn btn-secondary"
              onClick={(e) => scrollToSection(e, 'testimonials')}
            >
              <span>View Faculty Testimony</span>
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Fast Highlights Bar */}
          <div className="hero-trust-bar">
            <div className="trust-item">
              <CheckCircle2 size={16} className="trust-check" />
              <span>{ivDetails.studentCount} Students & {ivDetails.facultyCount} Faculty</span>
            </div>
            <div className="trust-item">
              <CheckCircle2 size={16} className="trust-check" />
              <span>Live AI Architecture</span>
            </div>
            <div className="trust-item">
              <CheckCircle2 size={16} className="trust-check" />
              <span>Team Fun Games</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Area with Floating Badges */}
        <div className="hero-visual">
          <div className="visual-card-wrapper">
            {/* Main Showcase Image Card */}
            <div className="visual-main-card">
              <div className="card-image-container">
                {/* Upload your photo at: public/images/hero/hero-students.jpg (.jpeg / .png / .webp) */}
                <img
                  src="/images/hero/hero-students.jpeg"
                  onError={(e) => handleImageError(e, "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80")}
                  alt="Infant Jesus College of Engineering Students Delegation"
                  className="hero-main-img"
                  loading="eager"
                />
                <div className="card-gradient-overlay" />
                <div className="card-inner-info">
                  <span className="card-inner-tag">Host Partner</span>
                  <h3 className="card-inner-title">{ivDetails.hostCompany}</h3>
                  <p className="card-inner-sub">{ivDetails.hostTagline}</p>
                </div>
              </div>
            </div>

            {/* Floating Live Badge 1 (Top Left) */}
            <div className="floating-card float-top-left animate-float">
              <div className="float-icon-wrap bg-blue">
                <GraduationCap size={18} />
              </div>
              <div className="float-text-wrap">
                <span className="float-label">Delegation</span>
                <strong className="float-value">{ivDetails.studentCount} Students • {ivDetails.facultyCount} Staffs</strong>
              </div>
            </div>

            {/* Floating Live Badge 2 (Bottom Right) */}
            <div className="floating-card float-bottom-right animate-float-reverse">
              <div className="float-icon-wrap bg-cyan">
                <Award size={18} />
              </div>
              <div className="float-text-wrap">
                <span className="float-label">Event Program</span>
                <strong className="float-value">5 Sessions + Fun Games</strong>
              </div>
            </div>

            {/* Ambient Background Glow */}
            <div className="visual-glow-ring" />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
