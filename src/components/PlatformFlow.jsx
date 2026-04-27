import React from 'react';
import { CheckCircle2, Briefcase, Network, Award } from 'lucide-react';
import './PlatformFlow.css';

const PlatformFlow = () => {
  return (
    <section className="section platform-flow">
      <div className="container">
        <div className="platform-flow-layout">
          {/* Left Column */}
          <div className="flow-left reveal-left">
            <div className="flow-badge">PLATFORM FLOW</div>
            <h2 className="flow-title">How the Shnoor platform supports every stage of learning</h2>
            <p className="flow-subtitle">
              From admin setup to learner achievement, the platform is built to keep programs organized, consistent, and easy to scale.
            </p>
            
            <div className="flow-checklists">
              <div className="check-item">
                <CheckCircle2 size={18} className="check-icon" />
                <p>Built for organizations that need both learning quality and operational visibility.</p>
              </div>
              <div className="check-item">
                <CheckCircle2 size={18} className="check-icon" />
                <p>Designed to keep the learner experience simple while giving administrators strong control.</p>
              </div>
              <div className="check-item">
                <CheckCircle2 size={18} className="check-icon" />
                <p>Consistent workflows for onboarding, enablement, certifications, and long-term capability building.</p>
              </div>
            </div>
          </div>
          
          {/* Right Column (Cards) */}
          <div className="flow-right reveal-right">
            <div className="flow-card hover-lift">
              <div className="card-icon-wrapper">
                <Briefcase size={20} />
              </div>
              <h4>Admin control center</h4>
              <p>Manage users, programs, reports, approvals, and communication from a single operational dashboard.</p>
            </div>
            
            <div className="flow-card hover-lift" style={{ transitionDelay: '0.1s' }}>
              <div className="card-icon-wrapper">
                <Network size={20} />
              </div>
              <h4>Learning delivery engine</h4>
              <p>Organize modules, lessons, assignments, and session flows with a clear learner-first experience.</p>
            </div>
            
            <div className="flow-card hover-lift" style={{ transitionDelay: '0.2s' }}>
              <div className="card-icon-wrapper">
                <Award size={20} />
              </div>
              <h4>Certifications and outcomes</h4>
              <p>Turn learning into proof with completion tracking, exam support, and industry-facing credentials.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformFlow;
