import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

const CTA = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-box reveal-scale">
          <div className="cta-content">
            <div className="cta-badge">READY TO START</div>
            <h2 className="cta-title">
              Start building a smarter, more structured learning experience for your teams today.
            </h2>
            <p className="cta-description">
              From onboarding to certification, Shnoor gives organizations the tools to launch programs faster, track progress clearly, and deliver outcomes that actually matter.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/register" className="cta-btn cta-btn-primary animate-pulse-glow">Create Account</Link>
            <Link to="/contact" className="cta-btn cta-btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
