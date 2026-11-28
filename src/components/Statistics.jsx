import React, { useState, useEffect, useRef } from 'react';
import { Users, Layers, Award, Clock, TrendingUp } from 'lucide-react';
import { statistics } from '../data/statistics';
import './Statistics.css';

function CounterNumber({ targetValue, duration = 1800, shouldStart }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime = null;
    let frameId;

    const updateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Smooth easeOutQuad function
      const easeOut = 1 - (1 - progress) * (1 - progress);
      setCurrent(Math.floor(easeOut * targetValue));

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCounter);
      } else {
        setCurrent(targetValue);
      }
    };

    frameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(frameId);
  }, [shouldStart, targetValue, duration]);

  return <span>{current}</span>;
}

export default function Statistics() {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  const statIcons = {
    Users: <Users size={28} className="stat-icon-svg" />,
    Layers: <Layers size={28} className="stat-icon-svg" />,
    Award: <Award size={28} className="stat-icon-svg" />,
    Clock: <Clock size={28} className="stat-icon-svg" />
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="statistics" ref={sectionRef} className="section stats-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <TrendingUp size={14} />
            <span>Impact by Numbers</span>
          </div>
          <h2 className="section-title">
            Key Metrics of the <span className="gradient-text">Industrial Immersion</span>
          </h2>
          <p className="section-subtitle">
            Measuring the participation, specialized modules, and practical hours delivered during our visit to Roriri Software Solutions.
          </p>
        </div>

        {/* 4-Column Statistics Grid */}
        <div className="stats-grid">
          {statistics.map((item) => (
            <div key={item.id} className="stat-card glass-card">
              <div className="stat-card-glow" />
              
              <div className="stat-icon-wrapper">
                {statIcons[item.icon] || <Award size={28} />}
              </div>

              <div className="stat-value-container">
                <span className="stat-number">
                  <CounterNumber targetValue={item.value} shouldStart={isInView} />
                </span>
                <span className="stat-suffix">{item.suffix}</span>
              </div>

              <h3 className="stat-label">{item.label}</h3>
              <p className="stat-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
