import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Users, ShieldCheck, GraduationCap, UserCog } from 'lucide-react';
import Footer from '../components/Footer';
import './Auth.css';

const Register = () => {
  const [selectedType, setSelectedType] = useState(null);

  return (
    <>
      <div className="auth-page">

      {/* Left Panel */}
      <div className="auth-left-panel auth-left-panel--dark">
        <div className="auth-left-inner">

          <div className="auth-pill-badge">
            <span className="badge-icon">🎓</span> JOIN OUR COMMUNITY
          </div>

          <h1 className="auth-left-heading">
            Start your learning<br />
            journey with Shnoor<br />
            International.
          </h1>

          <p className="auth-left-desc">
            Create your account to access personalized courses, track your progress, and join a community of learners.
          </p>

          <div className="auth-feature-boxes">
            <div className="auth-feature-box">
              <BookOpen size={18} className="feature-box-icon" />
              <span>100+ expert-led courses</span>
            </div>
            <div className="auth-feature-box">
              <Award size={18} className="feature-box-icon" />
              <span>Earn certificates &amp; credentials</span>
            </div>
            <div className="auth-feature-box">
              <Users size={18} className="feature-box-icon" />
              <span>10,000+ active learners</span>
            </div>
          </div>

          <div className="auth-testimonial-box">
            <div className="testimonial-box-header">
              <ShieldCheck size={18} className="testimonial-shield" />
              <span>SECURE REGISTRATION</span>
            </div>
            <p className="testimonial-box-quote">
              "Joining SHNOOR was the best decision for my career growth. The platform is intuitive and powerful!"
            </p>
          </div>

        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-right-panel">
        <div className="auth-right-inner">

          <div className="auth-pill-badge auth-pill-badge--dark">
            <span className="badge-icon">⚙️</span> GET STARTED
          </div>

          <h2 className="auth-right-heading">Create your account</h2>
          <p className="auth-right-sub">Choose your account type to begin your journey.</p>

          <div className="auth-account-types">
            <button
              type="button"
              className={`account-type-card ${selectedType === 'student' ? 'selected' : ''}`}
              onClick={() => setSelectedType('student')}
            >
              <div className="account-type-icon">
                <GraduationCap size={24} />
              </div>
              <div className="account-type-text">
                <strong>Student Account</strong>
                <span>Access courses, exams, and track your progress.</span>
              </div>
            </button>

            <button
              type="button"
              className={`account-type-card ${selectedType === 'instructor' ? 'selected' : ''}`}
              onClick={() => setSelectedType('instructor')}
            >
              <div className="account-type-icon">
                <UserCog size={24} />
              </div>
              <div className="account-type-text">
                <strong>Instructor Account</strong>
                <span>Create and manage courses, assessments, and students.</span>
              </div>
            </button>
          </div>

          {selectedType && (
            <Link
              to={`/register/${selectedType}`}
              className="auth-submit-btn"
              style={{ textDecoration: 'none', marginTop: '1.5rem', display: 'flex' }}
            >
              Continue as {selectedType === 'student' ? 'Student' : 'Instructor'}
            </Link>
          )}

          <div className="auth-divider" style={{ marginTop: selectedType ? '1.25rem' : '2rem' }}>
            <span>or</span>
          </div>

          <button type="button" className="auth-google-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p className="auth-switch" style={{ marginTop: '1.25rem' }}>
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>

        </div>
      </div>

      </div>
      <Footer />
    </>
  );
};

export default Register;
