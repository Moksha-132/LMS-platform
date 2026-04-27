import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Award, Sparkles } from 'lucide-react';
import Particles from './Particles';
import './Hero.css';

const Hero = () => {
  const cardRef = useRef(null);
  const [cardStyle, setCardStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setCardStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setCardStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
    });
  };

  return (
    <section className="hero" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container hero-container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-content animate-fade-in-up">
          <div className="hero-badge">
            <Sparkles size={16} className="badge-icon" /> <span className="text-shimmer">ENTERPRISE LEARNING PLATFORM</span>
          </div>
          <h1 className="hero-title">
            Build smarter workforce training with a landing experience that matches your platform quality.
          </h1>
          <p className="hero-subtitle delay-100">
            Shnoor International helps organizations deliver structured training, practical learning, certification readiness, and measurable outcomes through one modern learning ecosystem.
          </p>
          
          <div className="hero-actions delay-200">
            <Link to="/register" className="btn btn-primary btn-lg animate-pulse-glow" style={{ textDecoration: 'none' }}>
              Get Started <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
            <a href="/#how-it-works" className="btn btn-outline btn-lg" style={{ textDecoration: 'none' }}>
              Explore Platform
            </a>
          </div>

          <div className="hero-stats delay-300">
            <div className="stat-card hover-lift">
              <span className="stat-value">500+</span>
              <span className="stat-label">Learners onboarded<br/>across programs</span>
            </div>
            <div className="stat-card hover-lift">
              <span className="stat-value">8</span>
              <span className="stat-label">Core platform<br/>capabilities</span>
            </div>
            <div className="stat-card hover-lift">
              <span className="stat-value">99.9%</span>
              <span className="stat-label">Reliable learning<br/>operations</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-in-up delay-200">
          <div 
            className="lms-card-mockup" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={cardStyle}
          >
            <div className="mockup-top">
              <div className="mockup-top-left">
                <div className="mockup-tag">LIVE LEARNING VIEW</div>
                <h3>Career-ready training, operations, and certifications</h3>
              </div>
              <div className="mockup-top-right">
                <span className="completion-label">Completion<br/>rate</span>
                <span className="completion-value">65%</span>
              </div>
            </div>
            
            <div className="mockup-body">
              <div className="program-block">
                <div className="program-icon"><BookOpen size={18} /></div>
                <div className="program-details">
                  <h4>Current program</h4>
                  <p>Enterprise solution architect pathway</p>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="highlights-block">
                <h4>WEEKLY HIGHLIGHTS</h4>
                <ul className="highlights-list">
                  <li><CheckCircle2 size={16} className="text-green" /> Live cohort sessions scheduled</li>
                  <li><CheckCircle2 size={16} className="text-green" /> Assignments reviewed and approved</li>
                  <li><CheckCircle2 size={16} className="text-green" /> Certificates ready for eligible learners</li>
                </ul>
              </div>
              
              <div className="workflow-block">
                <div className="workflow-icon"><Award size={18} /></div>
                <div className="workflow-details">
                  <h4>Certification workflow</h4>
                  <p>Assessment to credential in one seamless flow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
