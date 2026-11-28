import React from 'react';
import { ArrowRight, Sparkles, Send, Calendar } from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import './CTA.css';

export default function CTA() {
  const scrollToContact = (e) => {
    e.preventDefault();
    const elem = document.getElementById('contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToActivities = (e) => {
    e.preventDefault();
    const elem = document.getElementById('activities');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner-card">
          {/* Ambient Glow Orbs */}
          <div className="cta-glow-orb cta-glow-left" />
          <div className="cta-glow-orb cta-glow-right" />

          <div className="cta-content">
            <div className="cta-badge">
              <Sparkles size={14} />
              <span>Industry × Academia Synergy</span>
            </div>

            <h2 className="cta-heading">
              Let's Create Something <br />
              <span className="gradient-text">Meaningful Together.</span>
            </h2>

            <p className="cta-text">
              Discover opportunities to connect, collaborate, and grow. Whether you are interested in future industrial visits, joint research initiatives, or campus placement drives, our engineering department is ready to partner.
            </p>

            <div className="cta-actions">
              <a 
                href="#contact" 
                className="btn btn-primary cta-btn-main" 
                onClick={scrollToContact}
              >
                <span>Connect with Coordinators</span>
                <Send size={16} />
              </a>

              <a 
                href="#activities" 
                className="btn btn-secondary cta-btn-sub" 
                onClick={scrollToActivities}
              >
                <span>Review 5 Sessions</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
