import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Clock, 
  User, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  X, 
  Sparkles,
  Calendar,
  Building,
  Activity as ActivityIcon
} from 'lucide-react';
import { activities } from '../data/activities';
import { ivDetails } from '../data/ivDetails';
import { handleImageError } from '../utils/imageHelper';
import './Activities.css';

export default function Activities() {
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };

    if (selectedActivity) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedActivity]);

  const openModal = (activity) => {
    setSelectedActivity(activity);
  };

  const closeModal = () => {
    setSelectedActivity(null);
  };

  return (
    <section id="activities" className="section activities-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Layers size={14} />
            <span>Curated Agenda</span>
          </div>
          <h2 className="section-title">
            5 Comprehensive <span className="gradient-text">Immersion Sessions</span>
          </h2>
          <p className="section-subtitle">
            From enterprise AI workflows and full-stack software architecture to resume building and interactive team games, explore the full schedule conducted at Roriri Software Solutions.
          </p>
        </div>

        {/* 3-Column Activities Grid */}
        <div className="activities-grid">
          {activities.map((item) => (
            <div key={item.id} className="activity-card glass-card">
              {/* Card Image Banner */}
              <div className="activity-img-wrapper">
                <img 
                  src={item.image} 
                  onError={(e) => handleImageError(e, item.fallbackImage)}
                  alt={item.title} 
                  className="activity-img" 
                  loading="lazy"
                />
                <span className={`activity-category-tag tag-${item.badgeColor}`}>
                  {item.category}
                </span>
                <span className="activity-number-pill">
                  {item.sessionNumber}
                </span>
              </div>

              {/* Card Body */}
              <div className="activity-body">
                <div className="activity-meta-row">
                  <div className="meta-time">
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                </div>

                <h3 className="activity-title">{item.title}</h3>
                <p className="activity-summary">{item.summary}</p>

                {/* Speaker Info */}
                <div className="activity-speaker">
                  <User size={15} className="speaker-icon" />
                  <span className="speaker-name">{item.speaker}</span>
                </div>

                {/* Key Takeaways Bullets */}
                <div className="activity-bullets">
                  {item.highlights.slice(0, 2).map((highlight, idx) => (
                    <div key={idx} className="bullet-point">
                      <CheckCircle2 size={15} className="bullet-icon" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Action Button */}
                <button 
                  type="button"
                  className="btn-activity-action"
                  onClick={() => openModal(item)}
                >
                  <span>Full Agenda & Modules</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal Mounted Directly via Portal to Document.Body */}
      {selectedActivity && createPortal(
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card animate-scale-up" onClick={(e) => e.stopPropagation()}>
            {/* Pinned Clean Top Header Bar */}
            <div className="modal-header-bar">
              <div className="modal-header-text">
                <span className="modal-badge">{selectedActivity.sessionNumber} • {selectedActivity.category}</span>
                <h3 className="modal-title">{selectedActivity.title}</h3>
              </div>
              <button className="modal-close-btn" onClick={closeModal} aria-label="Close modal (Esc)">
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Body Content */}
            <div className="modal-body-content">
              {/* Full High-Resolution Image Showcase (No text overlay or face masking) */}
              <div className="modal-showcase-img-wrap">
                <img 
                  src={selectedActivity.image} 
                  onError={(e) => handleImageError(e, selectedActivity.fallbackImage)}
                  alt={selectedActivity.title} 
                  className="modal-showcase-img" 
                />
              </div>

              <div className="modal-meta-grid">
                <div className="modal-meta-item">
                  <Clock size={16} className="text-accent" />
                  <div>
                    <strong>Scheduled Time</strong>
                    <span>{selectedActivity.time}</span>
                  </div>
                </div>
                <div className="modal-meta-item">
                  <User size={16} className="text-accent" />
                  <div>
                    <strong>Conducted By</strong>
                    <span>{selectedActivity.speaker}</span>
                  </div>
                </div>
                <div className="modal-meta-item">
                  <Building size={16} className="text-accent" />
                  <div>
                    <strong>Venue</strong>
                    <span>{ivDetails.hostCompany}, {ivDetails.city}</span>
                  </div>
                </div>
              </div>

              <div className="modal-desc-section">
                <h4 className="modal-section-heading">Detailed Session Overview</h4>
                <p className="modal-desc-p">{selectedActivity.summary}</p>
              </div>

              <div className="modal-highlights-section">
                <h4 className="modal-section-heading">Key Learning Outcomes & Discussion Points</h4>
                <ul className="modal-points-list">
                  {selectedActivity.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="modal-point-item">
                      <Sparkles size={16} className="point-sparkle" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-footer-action">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
