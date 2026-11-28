import React, { useState, useEffect } from 'react';
import { Menu, X, Building2, Sparkles, PhoneCall } from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [logoError, setLogoError] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'About IV', href: '#about', id: 'about' },
    { label: 'Activities', href: '#activities', id: 'activities' },
    { label: 'Statistics', href: '#statistics', id: 'statistics' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section tracking for active indicator
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-wrapper ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo & Tag */}
        <a href="#hero" className="navbar-brand" onClick={(e) => handleNavClick(e, '#hero')}>
          <div className="brand-icon">
            {!logoError ? (
              <img 
                src={ivDetails.logo} 
                alt="IJCE x Roriri Logo"
                className="brand-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <Building2 size={20} className="brand-svg" />
            )}
          </div>
          <div className="brand-text">
            <span className="brand-title">IJCE <span className="brand-divider">×</span> Roriri</span>
            <span className="brand-subtitle">IV 2026 • Dept. of CSE</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="navbar-nav desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id} className="nav-item">
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                  {activeSection === link.id && <span className="active-dot" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Header Action Button */}
        <div className="navbar-actions desktop-actions">
          <a
            href="#contact"
            className="btn-outline-cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            <PhoneCall size={15} />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'drawer-open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={`mobile-${link.id}`} className="mobile-nav-item">
                <a
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  <span>{link.label}</span>
                  {activeSection === link.id && <Sparkles size={16} className="text-accent" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn-primary w-full"
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              Get In Touch
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
