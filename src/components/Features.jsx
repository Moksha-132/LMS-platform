import React from 'react';
import { Users, Video, PlayCircle, BarChart, Award, ShieldCheck, Clock, Globe } from 'lucide-react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <Users size={20} />,
      title: "Structured cohorts",
      description: "Run department-wise, company-wise, or role-wise learning journeys at scale."
    },
    {
      icon: <Video size={20} />,
      title: "Live instruction",
      description: "Deliver interactive sessions with guided training and real-time learner support."
    },
    {
      icon: <PlayCircle size={20} />,
      title: "Practice labs",
      description: "Support hands-on implementation so learners can apply concepts immediately."
    },
    {
      icon: <BarChart size={20} />,
      title: "Progress tracking",
      description: "Monitor completion, performance, and engagement with admin-friendly reporting."
    },
    {
      icon: <Award size={20} />,
      title: "Certification paths",
      description: "Bundle learning and evaluation into clear outcomes for teams and individuals."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Compliance readiness",
      description: "Maintain records and validate required skills for regulated or audit-sensitive teams."
    },
    {
      icon: <Clock size={20} />,
      title: "Fast onboarding",
      description: "Get new hires productive faster with guided journeys, milestones, and checkpoints."
    },
    {
      icon: <Globe size={20} />,
      title: "Global accessibility",
      description: "Deliver training to distributed teams with a modern browser-based experience."
    }
  ];

  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="features-header text-center reveal">
          <div className="features-badge">PLATFORM FEATURES</div>
          <h2 className="section-title">Eight core capabilities designed for enterprise-ready delivery</h2>
          <p className="section-subtitle">
            Every feature is built to reduce friction for learners and give administrators the visibility and control they need to run professional programs at scale.
          </p>
        </div>

        <div className="features-grid reveal-stagger">
          {features.map((feature, index) => (
            <div key={index} className="feature-card hover-lift">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
