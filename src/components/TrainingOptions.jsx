import React from 'react';
import { Presentation, ShieldCheck, MonitorPlay, Laptop, BookOpenCheck } from 'lucide-react';
import './TrainingOptions.css';

const TrainingOptions = () => {
  const options = [
    {
      icon: <Presentation size={36} />,
      title: "Instructor-led training",
      description: "Expert-led sessions for structured learning, discussion, and high-touch guidance."
    },
    {
      icon: <ShieldCheck size={36} />,
      title: "Private corporate programs",
      description: "Dedicated sessions and customized tracks aligned to your business goals and team skill gaps."
    },
    {
      icon: <MonitorPlay size={36} />,
      title: "Practice arena",
      description: "Self-paced exercises, guided reviews, and repeatable practice for long-term retention."
    },
    {
      icon: <Laptop size={36} />,
      title: "Facilitated labs",
      description: "Hands-on environments that move learning from theory to execution with confidence."
    },
    {
      icon: <BookOpenCheck size={36} />,
      title: "Exam preparation",
      description: "Focused review journeys, mock testing, and readiness support for certification outcomes."
    }
  ];

  return (
    <section id="training" className="section training-options">
      <div className="container">
        <div className="training-header text-center reveal">
          <div className="training-badge">TRAINING OPTIONS</div>
          <h2 className="section-title">Every learning format, built for the way your teams actually work</h2>
          <p className="section-subtitle">
            Whether your teams need guided instruction, self-paced flexibility, or hands-on practice, Shnoor delivers each format consistently and at scale.
          </p>
        </div>

        <div className="training-grid-5 reveal-stagger">
          {options.map((option, index) => (
            <div key={index} className="training-card-modern hover-lift">
              <div className="training-card-image-wrapper">
                <div className="training-icon-placeholder animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  {option.icon}
                </div>
              </div>
              <div className="training-card-content">
                <h3 className="training-title">{option.title}</h3>
                <p className="training-description">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingOptions;
