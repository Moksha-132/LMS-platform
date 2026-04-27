import React from 'react';
import { ShieldCheck, BarChart3, Network, Building2 } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section id="about" className="section about-us">
      <div className="container">
        <div className="about-grid">
          
          <div className="about-content reveal-left">
            <div className="about-badge">ABOUT US</div>
            <h2 className="about-title">
              Shnoor International is built to make professional learning feel reliable, modern, and measurable
            </h2>
            <p className="about-description">
              We focus on enterprise learning experiences that feel clear for learners and efficient for administrators. That means thoughtful journeys, better visibility, and a platform that supports real outcomes instead of only content delivery.
            </p>
          </div>

          <div className="about-features reveal-stagger">
            <div className="about-feature-card hover-lift">
              <div className="about-icon-wrapper">
                <ShieldCheck size={20} />
              </div>
              <div className="about-feature-text">
                <h4>Enterprise-first</h4>
                <p>Professional design language and control</p>
              </div>
            </div>

            <div className="about-feature-card hover-lift">
              <div className="about-icon-wrapper">
                <BarChart3 size={20} />
              </div>
              <div className="about-feature-text">
                <h4>Outcome-driven</h4>
                <p>Programs mapped to measurable growth</p>
              </div>
            </div>

            <div className="about-feature-card hover-lift">
              <div className="about-icon-wrapper">
                <Network size={20} />
              </div>
              <div className="about-feature-text">
                <h4>Flexible delivery</h4>
                <p>Built for multiple learning models</p>
              </div>
            </div>

            <div className="about-feature-card highlighted hover-lift">
              <div className="about-icon-wrapper">
                <Building2 size={20} />
              </div>
              <div className="about-feature-text">
                <h4>Designed for long-term growth</h4>
                <p>Whether the need is onboarding, internal training, certification, or multi-formal workforce development, the platform is ready to scale with your organization.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
