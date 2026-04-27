import React from 'react';
import { Layout, Video, ShieldCheck } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      icon: <Layout size={32} className="step-icon-svg" />,
      title: "Launch role-based journeys",
      description: "Create onboarding, compliance, and upskilling tracks for teams, departments, or enterprise cohorts.",
    },
    {
      id: "02",
      icon: <Video size={32} className="step-icon-svg" />,
      title: "Deliver guided learning",
      description: "Combine live sessions, self-paced modules, practice labs, and instructor checkpoints in one place.",
    },
    {
      id: "03",
      icon: <ShieldCheck size={32} className="step-icon-svg" />,
      title: "Validate mastery",
      description: "Use assessments, assignments, and certification paths to measure skill readiness with confidence.",
    }
  ];

  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <div className="section-header text-center reveal">
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(234, 179, 8, 0.1)', color: 'var(--color-accent)', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '1.5rem' }}>
            HOW IT WORKS
          </div>
          <h2 className="section-title">A clear learning workflow for modern organizations</h2>
          <p className="section-subtitle">
            Every part of the platform is designed to help you launch programs faster, deliver consistent learning experiences, and measure progress without friction.
          </p>
        </div>

        <div className="steps-container reveal-stagger">
          {steps.map((step, index) => (
            <div key={step.id} className="step-card glass hover-tilt">
              <div className="step-number">{step.id}</div>
              <div className="step-icon animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
