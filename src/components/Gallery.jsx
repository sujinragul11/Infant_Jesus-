import React, { useState } from 'react';
import { Camera, Maximize2, Sparkles, Image as ImageIcon } from 'lucide-react';
import { galleryItems } from '../data/gallery';
import { handleImageError } from '../utils/imageHelper';
import LightboxModal from './LightboxModal';
import './Gallery.css';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : galleryItems.length - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev < galleryItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Camera size={14} />
            <span>Visual Showcase</span>
          </div>
          <h2 className="section-title">
            Moments & Memories from the <br />
            <span className="gradient-text">Industrial Visit 2026</span>
          </h2>
          <p className="section-subtitle">
            Explore key moments across technical sessions, corporate induction, interactive lab demonstrations, and the energetic afternoon fun games.
          </p>
        </div>

        {/* 8-Photo Responsive Grid */}
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id} 
              className="gallery-item-card glass-card"
              onClick={() => openLightbox(index)}
            >
              <div className="gallery-img-wrap">
                <img 
                  src={item.image} 
                  onError={(e) => handleImageError(e, "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80")}
                  alt={item.title} 
                  className="gallery-img" 
                  loading="lazy" 
                />
                
                {/* Hover Overlay */}
                <div className="gallery-overlay">
                  <div className="overlay-badge">
                    <span>{item.tag}</span>
                  </div>
                  
                  <div className="overlay-content">
                    <h3 className="overlay-title">{item.title}</h3>
                    <p className="overlay-desc">{item.description}</p>
                  </div>

                  <div className="overlay-zoom-icon">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          items={galleryItems}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
