import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, BookOpen, Award, Users, ShieldCheck } from 'lucide-react';
import Footer from '../components/Footer';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <>
      <div className="auth-page">

      {/* Left Panel */}
      <div className="auth-left-panel auth-left-panel--dark">
        <div className="auth-left-inner">

          <div className="auth-pill-badge">
            <span className="badge-icon">🎓</span> WELCOME BACK
          </div>

          <h1 className="auth-left-heading">
            Continue your learning<br />
            journey with Shnoor<br />
            International.
          </h1>

          <p className="auth-left-desc">
            Access your personalized dashboard, track progress, and continue building your skills with our comprehensive learning platform.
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
              <span>ENTERPRISE SECURITY</span>
            </div>
            <p className="testimonial-box-quote">
              "SHNOOR has completely transformed how we manage our curriculum. A true game changer!"
            </p>
          </div>

        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-right-panel">
        <div className="auth-right-inner">

          <div className="auth-pill-badge auth-pill-badge--dark">
            <span className="badge-icon">⚙️</span> SYSTEM ACCESS
          </div>

          <h2 className="auth-right-heading">Sign in to your account</h2>
          <p className="auth-right-sub">Enter your credentials to access your dashboard.</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="email">EMAIL ADDRESS</label>
              <div className="auth-input-wrap">
                <Mail size={17} className="auth-input-icon" />
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="password">PASSWORD</label>
              <div className="auth-input-wrap">
                <Lock size={17} className="auth-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" className="auth-toggle-pass" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="auth-remember-row">
              <label className="auth-checkbox-label">
                <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
                <span>Remember me</span>
              </label>
              <a href="#" className="auth-forgot-link">Forgot password?</a>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? 'Signing In…' : 'Sign In'}
            </button>

            <div className="auth-divider"><span>or</span></div>

            <button type="button" className="auth-google-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <p className="auth-switch">
              Don't have an account?{' '}
              <Link to="/register">Sign up</Link>
            </p>
          </form>
        </div>
      </div>

      </div>
      <Footer />
    </>
  );
};

export default Login;
