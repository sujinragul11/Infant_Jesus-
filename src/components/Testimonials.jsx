import React, { useState, useEffect } from 'react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Play, 
  X, 
  GraduationCap, 
  Video,
  Sparkles,
  Award
} from 'lucide-react';
import { facultyVideoTestimonial, staffTestimonials } from '../data/testimonials';
import './Testimonials.css';

export default function Testimonials() {
  const [facultyIndex, setFacultyIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setFacultyIndex((prev) => (prev + 1) % staffTestimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setFacultyIndex((prev) => (prev > 0 ? prev - 1 : staffTestimonials.length - 1));
  };

  const handleNext = () => {
    setFacultyIndex((prev) => (prev + 1) % staffTestimonials.length);
  };

  const activeItem = staffTestimonials[facultyIndex];

  const openVideoModal = () => {
    setIsVideoModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <MessageSquare size={14} />
            <span>Faculty & Student Feedback</span>
          </div>
          <h2 className="section-title">
            Reflections from Accompanying <br />
            <span className="gradient-text">Faculty Staff Mentors</span>
          </h2>
          <p className="section-subtitle">
            Authentic reflections and video review from the 7 accompanying faculty coordinators and delegates on the technical depth and hospitality at Roriri Software Solutions.
          </p>
        </div>

        {/* 1. Featured Video Testimony Spotlight Card */}
        <div className="video-testimony-card glass-card">
          <div className="video-testimony-grid">
            {/* Left: Video Preview & Play Trigger */}
            <div className="video-thumbnail-wrap" onClick={openVideoModal}>
              <video 
                src={`${facultyVideoTestimonial.videoUrl}#t=0.5`}
                poster={facultyVideoTestimonial.thumbnail || facultyVideoTestimonial.fallbackThumbnail}
                preload="metadata"
                playsInline
                muted
                className="video-thumb-img video-element-thumb"
              />
              <div className="video-thumb-overlay" />
              
              <button className="video-play-btn" aria-label="Play Video Testimony">
                <Play size={28} className="play-icon-svg" />
              </button>

              <div className="video-meta-badge">
                <Video size={14} />
                <span>Video Testimony • {facultyVideoTestimonial.duration}</span>
              </div>
            </div>

            {/* Right: Spotlight Info & Quote */}
            <div className="video-spotlight-content">
              <div className="spotlight-tag">
                <Sparkles size={14} />
                <span>Featured Video Testimonial</span>
              </div>

              <h3 className="spotlight-heading">{facultyVideoTestimonial.title}</h3>
              
              <blockquote className="spotlight-quote">
                "{facultyVideoTestimonial.quote}"
              </blockquote>

              <div className="spotlight-author">
                <div className="spotlight-author-info">
                  <h4 className="spotlight-name">{facultyVideoTestimonial.facultyName}</h4>
                  <span className="spotlight-role">
                    {facultyVideoTestimonial.role} • <strong>{facultyVideoTestimonial.department}</strong>
                  </span>
                  <span className="spotlight-college">{facultyVideoTestimonial.institution}</span>
                </div>

                <button className="btn btn-primary btn-watch-video" onClick={openVideoModal}>
                  <Play size={16} />
                  <span>Watch Video Review</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Faculty Testimonials Slider Carousel (All 7 Staff Members) */}
        <div 
          className="testimonials-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="testimonial-card glass-card animate-fade-in" key={activeItem.id}>
            <div className="testimonial-quote-icon-wrap">
              <Quote size={32} className="quote-icon" />
            </div>

            {/* Star Rating */}
            <div className="rating-stars" aria-label={`Rating: ${activeItem.rating} out of 5 stars`}>
              {[...Array(activeItem.rating)].map((_, i) => (
                <Star key={i} size={18} className="star-filled" />
              ))}
            </div>

            {/* Quote Body */}
            <blockquote className="testimonial-quote-text">
              "{activeItem.quote}"
            </blockquote>

            {/* Author Profile (Clean Academic Faculty Icon Badge - No Stock Photo) */}
            <div className="testimonial-author-meta">
              <div className="faculty-avatar-badge">
                <GraduationCap size={24} className="faculty-badge-icon" />
              </div>

              <div className="author-info">
                <h3 className="author-name">{activeItem.name}</h3>
                <span className="author-role">
                  {activeItem.role} • <strong>{activeItem.department}</strong>
                </span>
                <span className="author-institution">{activeItem.institution}</span>
              </div>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="carousel-controls">
            <button 
              className="carousel-arrow-btn" 
              onClick={handlePrev}
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Dot Indicators */}
            <div className="carousel-dots">
              {staffTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`dot-btn ${facultyIndex === idx ? 'active' : ''}`}
                  onClick={() => setFacultyIndex(idx)}
                  aria-label={`Go to staff review ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              className="carousel-arrow-btn" 
              onClick={handleNext}
              aria-label="Next Testimonial"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Video Playback Modal Popup */}
      {isVideoModalOpen && (
        <div className="video-modal-backdrop" onClick={closeVideoModal}>
          <div className="video-modal-container animate-scale-up" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-header">
              <div>
                <h4 className="video-modal-title">{facultyVideoTestimonial.title}</h4>
                <span className="video-modal-sub">
                  {facultyVideoTestimonial.facultyName} ({facultyVideoTestimonial.department}) • {facultyVideoTestimonial.institution}
                </span>
              </div>
              <button className="video-modal-close" onClick={closeVideoModal} aria-label="Close Video">
                <X size={20} />
              </button>
            </div>

            <div className="video-player-frame-wrap">
              <video controls autoPlay className="video-direct-player">
                <source src={facultyVideoTestimonial.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
