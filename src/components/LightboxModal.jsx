import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { handleImageError } from '../utils/imageHelper';
import './LightboxModal.css';

export default function LightboxModal({ items, activeIndex, onClose, onPrev, onNext }) {
  const currentItem = items[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  if (!currentItem) return null;

  return createPortal(
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-modal animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className="lightbox-top-bar">
          <div className="lightbox-counter">
            <span className="current-index">{activeIndex + 1}</span>
            <span className="divider">/</span>
            <span className="total-count">{items.length}</span>
          </div>

          <div className="lightbox-item-tag">{currentItem.tag || currentItem.category}</div>

          <button className="lightbox-close-btn" onClick={onClose} aria-label="Close Lightbox (Esc)">
            <X size={20} />
          </button>
        </div>

        {/* Main Image Viewport */}
        <div className="lightbox-viewport">
          <button 
            className="lightbox-nav-btn nav-prev" 
            onClick={onPrev}
            aria-label="Previous Image (Left Arrow)"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="lightbox-image-container">
            <img 
              src={currentItem.image} 
              onError={(e) => handleImageError(e, currentItem.fallbackImage)}
              alt={currentItem.title} 
              className="lightbox-main-image" 
            />
          </div>

          <button 
            className="lightbox-nav-btn nav-next" 
            onClick={onNext}
            aria-label="Next Image (Right Arrow)"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Bottom Caption Bar */}
        <div className="lightbox-caption-bar">
          <h3 className="caption-title">{currentItem.title}</h3>
          <p className="caption-description">{currentItem.description}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
