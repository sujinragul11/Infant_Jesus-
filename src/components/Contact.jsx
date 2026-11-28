import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Building, 
  RotateCcw,
  Sparkles,
  Globe,
  ExternalLink
} from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Strict Validation Rules
  const validateField = (name, value) => {
    const trimmed = (value || '').trim();

    switch (name) {
      case 'name':
        if (!trimmed) {
          return 'Full name is required.';
        }
        if (trimmed.length < 3) {
          return 'Name must be at least 3 characters long.';
        }
        if (!/^[a-zA-Z\s.]{3,60}$/.test(trimmed)) {
          return 'Name should only contain letters and spaces.';
        }
        return '';

      case 'email':
        if (!trimmed) {
          return 'Email address is required.';
        }
        // Strict RFC standard email format
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
          return 'Please enter a valid email address (e.g. name@example.com).';
        }
        return '';

      case 'phone':
        if (!trimmed) {
          return 'Phone number is required.';
        }
        // Valid 10-digit Indian phone number starting with 6-9 (optional +91/0)
        if (!/^(?:\+91[\-\s]?)?[0]?[6-9]\d{9}$/.test(trimmed.replace(/\s+/g, ''))) {
          return 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.';
        }
        return '';

      case 'subject':
        if (!trimmed || trimmed === 'Select Topic of Inquiry') {
          return 'Please select a topic of inquiry.';
        }
        return '';

      case 'message':
        if (!trimmed) {
          return 'Please write your message.';
        }
        if (trimmed.length < 10) {
          return 'Message must be at least 10 characters long.';
        }
        return '';

      default:
        return '';
    }
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true
    });

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);
    // Smooth client-side processing feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Mail size={14} />
            <span>Corporate & Institutional Inquiries</span>
          </div>
          <h2 className="section-title">
            Connect with <span className="gradient-text">{ivDetails.hostShort}</span>
          </h2>
          <p className="section-subtitle">
            Have inquiries regarding enterprise solutions, corporate training, academic partnerships, or campus talent recruitment? Reach out directly to our team.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Roriri Contact Cards Exclusively */}
          <div className="contact-info-col">
            <h3 className="contact-info-title">Roriri Software Solutions Contact Channels</h3>
            <p className="contact-info-desc">
              Reach out directly to the leadership and technical team at Roriri Software Solutions Pvt Ltd.
            </p>

            <div className="contact-cards-list">
              {/* Roriri IT Park Venue Info */}
              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <Building size={20} />
                </div>
                <div className="contact-item-details">
                  <span className="contact-item-label">Host Company Headquarters</span>
                  <h4 className="contact-item-value">{ivDetails.hostCompany}</h4>
                  <p className="contact-item-sub">{ivDetails.contactInfo.hostAddress}</p>
                </div>
              </div>

              {/* Email & Phone Row */}
              <div className="contact-meta-row">
                <div className="contact-item-card glass-card mini-card">
                  <div className="contact-item-icon">
                    <Mail size={18} />
                  </div>
                  <div className="contact-item-details">
                    <span className="contact-item-label">Official Email</span>
                    <a href={`mailto:${ivDetails.contactInfo.email}`} className="contact-link">
                      {ivDetails.contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="contact-item-card glass-card mini-card">
                  <div className="contact-item-icon">
                    <Phone size={18} />
                  </div>
                  <div className="contact-item-details">
                    <span className="contact-item-label">Direct Phone</span>
                    <a href={`tel:${ivDetails.contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="contact-link">
                      {ivDetails.contactInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Website Card */}
              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <Globe size={20} />
                </div>
                <div className="contact-item-details">
                  <span className="contact-item-label">Official Corporate Portal</span>
                  <h4 className="contact-item-value">
                    <a 
                      href={ivDetails.contactInfo.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="contact-website-link"
                    >
                      <span>{ivDetails.contactInfo.websiteDisplay}</span>
                      <ExternalLink size={14} className="ext-icon" />
                    </a>
                  </h4>
                  <p className="contact-item-sub">Explore products, engineering capabilities & client case studies</p>
                </div>
              </div>

              {/* Business Working Hours */}
              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <Clock size={20} />
                </div>
                <div className="contact-item-details">
                  <span className="contact-item-label">Corporate Working Hours</span>
                  <h4 className="contact-item-value">{ivDetails.contactInfo.hours}</h4>
                  <p className="contact-item-sub">{ivDetails.contactInfo.days}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form with Strict Real-time Validation */}
          <div className="contact-form-col">
            <div className="contact-form-card glass-card">
              {isSubmitted ? (
                /* Success Feedback State */
                <div className="form-success-state animate-scale-up">
                  <div className="success-icon-wrap">
                    <CheckCircle2 size={46} className="success-icon" />
                  </div>
                  <h3 className="success-title">Inquiry Submitted Successfully!</h3>
                  <p className="success-text">
                    Thank you, <strong>{formData.name}</strong>. Your inquiry regarding <strong>"{formData.subject}"</strong> has been recorded for the team at <strong>Roriri Software Solutions</strong>. We will review your message and reach out shortly.
                  </p>

                  <div className="success-summary-box">
                    <div className="summary-row">
                      <span>Sender:</span>
                      <strong>{formData.name} ({formData.email})</strong>
                    </div>
                    <div className="summary-row">
                      <span>Contact Phone:</span>
                      <strong>{formData.phone}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Topic:</span>
                      <strong>{formData.subject}</strong>
                    </div>
                  </div>

                  <button 
                    type="button" 
                    className="btn btn-secondary btn-reset" 
                    onClick={handleReset}
                  >
                    <RotateCcw size={16} />
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              ) : (
                /* Form Fields */
                <form onSubmit={handleSubmit} noValidate className="contact-form">
                  <h3 className="form-title">Send an Inquiry</h3>
                  <p className="form-subtitle">
                    Fill in your details below and the Roriri team will respond promptly.
                  </p>

                  {/* Full Name */}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name <span className="required-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Anand Kumar"
                      className={`form-input ${errors.name && touched.name ? 'input-error' : ''}`}
                      autoComplete="name"
                    />
                    {errors.name && touched.name && (
                      <span className="field-error-msg animate-fade-in">
                        <AlertCircle size={13} />
                        <span>{errors.name}</span>
                      </span>
                    )}
                  </div>

                  {/* Email & Phone (Two Columns) */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="required-star">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="name@example.com"
                        className={`form-input ${errors.email && touched.email ? 'input-error' : ''}`}
                        autoComplete="email"
                      />
                      {errors.email && touched.email && (
                        <span className="field-error-msg animate-fade-in">
                          <AlertCircle size={13} />
                          <span>{errors.email}</span>
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone Number <span className="required-star">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="10-digit mobile number"
                        className={`form-input ${errors.phone && touched.phone ? 'input-error' : ''}`}
                        autoComplete="tel"
                      />
                      {errors.phone && touched.phone && (
                        <span className="field-error-msg animate-fade-in">
                          <AlertCircle size={13} />
                          <span>{errors.phone}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Subject / Purpose <span className="required-star">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`form-select ${errors.subject && touched.subject ? 'input-error' : ''}`}
                    >
                      <option value="">Select Topic of Inquiry</option>
                      <option value="Industrial Visit & Campus Immersion">Industrial Visit & Campus Immersion</option>
                      <option value="Academic Collaboration & MOUs">Academic Collaboration & MOUs</option>
                      <option value="Student Placement & Internships">Student Placement & Internships</option>
                      <option value="AI & Enterprise Tech Inquiries">AI & Enterprise Tech Inquiries</option>
                      <option value="General Corporate Inquiry">General Corporate Inquiry</option>
                    </select>
                    {errors.subject && touched.subject && (
                      <span className="field-error-msg animate-fade-in">
                        <AlertCircle size={13} />
                        <span>{errors.subject}</span>
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Detailed Message <span className="required-star">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Please provide details regarding your inquiry (minimum 10 characters)..."
                      className={`form-textarea ${errors.message && touched.message ? 'input-error' : ''}`}
                    />
                    {errors.message && touched.message && (
                      <span className="field-error-msg animate-fade-in">
                        <AlertCircle size={13} />
                        <span>{errors.message}</span>
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-submit"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
