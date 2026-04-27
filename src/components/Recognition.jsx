import React from 'react';
import './Recognition.css';

const Recognition = () => {
  return (
    <section className="section recognition">
      <div className="container">
        <div className="recognition-grid">
          
          {/* Left Card - Dark */}
          <div className="rec-card dark reveal-left">
            <div className="rec-badge">RECOGNITION</div>
            <h2 className="rec-title">
              Trusted direction, serious execution, and a platform built for professional learning outcomes.
            </h2>
            <p className="rec-description">
              Shnoor combines practical delivery, clear evaluation, and modern reporting so organizations can train with confidence and learners can move toward meaningful certification milestones.
            </p>
            
            <div className="rec-features reveal-stagger">
              <div className="rec-feature-box">Professional admin experience</div>
              <div className="rec-feature-box delay-100">Consistent learner journeys</div>
              <div className="rec-feature-box delay-200">Certification-ready workflows</div>
            </div>
          </div>

          {/* Right Card - Light */}
          <div className="rec-card light reveal-right">
            <div className="rec-header">
              <div className="rec-logo-box">
                <img src="/logo.png" alt="Shnoor Logo" className="rec-logo" />
              </div>
              <div className="rec-header-text">
                <span className="rec-milestone-label">MILESTONE</span>
                <h3 className="rec-milestone-title">Proudly recognized by NASSCOM</h3>
              </div>
            </div>
            
            <p className="rec-description dark-text">
              Our proposal has been approved by NASSCOM, reinforcing the strength of our vision, process maturity, and long-term commitment to quality.
            </p>
            
            <div className="rec-callout">
              <p>
                This recognition strengthens trust in the Shnoor platform as a serious, professional learning environment for organizations and learners alike.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Recognition;
