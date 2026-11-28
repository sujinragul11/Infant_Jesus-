import React from 'react';
import { 
  Building, 
  MapPin, 
  Calendar, 
  Users, 
  Cpu, 
  Code2, 
  GraduationCap, 
  Gamepad2, 
  CheckCircle,
  ExternalLink,
  Target
} from 'lucide-react';
import { ivDetails } from '../data/ivDetails';
import './About.css';

export default function About() {
  const pillarIcons = {
    Cpu: <Cpu className="pillar-icon-svg" size={26} />,
    Code2: <Code2 className="pillar-icon-svg" size={26} />,
    GraduationCap: <GraduationCap className="pillar-icon-svg" size={26} />,
    Gamepad2: <Gamepad2 className="pillar-icon-svg" size={26} />
  };

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Target size={14} />
            <span>Industrial Visit Blueprint</span>
          </div>
          <h2 className="section-title">
            Bridging Academic Theory with <br />
            <span className="gradient-text">Enterprise Practice</span>
          </h2>
          <p className="section-subtitle">
            An experiential initiative by the Department of Computer Science & Engineering, Infant Jesus College of Engineering with 23 graduating engineers and 7 faculty coordinators.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="about-grid">
          {/* Left Column: Narrative & Details */}
          <div className="about-narrative">
            <h3 className="about-subtitle">The Industrial Immersion Initiative</h3>
            <p className="about-p">
              On <strong>August 29, 2026</strong>, 23 4th-year Computer Science & Engineering students accompanied by <strong>7 faculty staff members</strong> from <strong>{ivDetails.collegeName}, Tuticorin</strong> visited <strong>{ivDetails.hostCompany}</strong> at Kalakad, Tamil Nadu.
            </p>
            <p className="about-p">
              The program exposed students to enterprise software architectures, production AI implementations, modern full-stack workflows, resume optimization strategies, and collaborative team-building through fun interactive games.
            </p>

            {/* Quick Fact Cards Grid */}
            <div className="fact-cards-grid">
              <div className="fact-card">
                <div className="fact-icon-wrap">
                  <Building size={18} />
                </div>
                <div>
                  <span className="fact-label">Host Company</span>
                  <h4 className="fact-value">{ivDetails.hostShort}</h4>
                  <span className="fact-sub">{ivDetails.city}, TN</span>
                </div>
              </div>

              <div className="fact-card">
                <div className="fact-icon-wrap">
                  <Calendar size={18} />
                </div>
                <div>
                  <span className="fact-label">Visit Date</span>
                  <h4 className="fact-value">{ivDetails.dateFormatted}</h4>
                  <span className="fact-sub">Full-Day Immersion</span>
                </div>
              </div>

              <div className="fact-card">
                <div className="fact-icon-wrap">
                  <Users size={18} />
                </div>
                <div>
                  <span className="fact-label">Student Delegation</span>
                  <h4 className="fact-value">{ivDetails.studentCount} Students</h4>
                  <span className="fact-sub">Class of 2023–2027</span>
                </div>
              </div>

              <div className="fact-card">
                <div className="fact-icon-wrap">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <span className="fact-label">Faculty Mentors</span>
                  <h4 className="fact-value">{ivDetails.facultyCount} Staffs</h4>
                  <span className="fact-sub">CSE & AI Departments</span>
                </div>
              </div>
            </div>

            {/* Objective Highlights Checklist */}
            <div className="about-checklist">
              <div className="check-item">
                <CheckCircle size={18} className="check-icon" />
                <span>Exposure to live enterprise client solutions & architecture</span>
              </div>
              <div className="check-item">
                <CheckCircle size={18} className="check-icon" />
                <span>Hands-on AI workflows and modern development practices</span>
              </div>
              <div className="check-item">
                <CheckCircle size={18} className="check-icon" />
                <span>Corporate culture mentorship and interactive team fun games</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Key Pillars Grid */}
          <div className="about-pillars">
            <h3 className="pillars-heading">4 Core Learning Pillars</h3>
            <div className="pillars-cards-wrapper">
              {ivDetails.keyPillars.map((pillar, idx) => (
                <div key={pillar.id} className="pillar-card glass-card">
                  <div className="pillar-card-header">
                    <div className="pillar-icon-box">
                      {pillarIcons[pillar.icon] || <Cpu size={24} />}
                    </div>
                    <span className="pillar-index">0{idx + 1}</span>
                  </div>
                  <h4 className="pillar-title">{pillar.title}</h4>
                  <p className="pillar-desc">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
