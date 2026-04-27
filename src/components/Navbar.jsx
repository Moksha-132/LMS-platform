import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Leaf } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    localStorage.setItem('theme', activeTheme);
  }, [activeTheme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLoginPage = location.pathname === '/login' || location.pathname === '/register';
  const isPolicyPage = location.pathname.includes('/privacy-policy') || location.pathname.includes('/terms') || location.pathname.includes('/cookie-policy');

  if (isPolicyPage) {
    return (
      <nav className="navbar navbar-static" style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--bg-border)' }}>
        <div className="container navbar-container" style={{ justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 600 }}>
            <span style={{ fontSize: '1.2rem' }}>&larr;</span> Back to Home
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isLoginPage ? 'navbar-static' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/logo.png" alt="Shnoor Logo" className="logo-image" style={{ height: '36px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, letterSpacing: '1px', lineHeight: 1, color: 'var(--text-primary)', marginBottom: '2px' }}>SHNOOR INTERNATIONAL</span>
            <span style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-secondary)', lineHeight: 1 }}>Learning Management System</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        {!isLoginPage && (
          <div className="navbar-menu desktop-menu">
            <a href="/#how-it-works" className="nav-link">How It Works</a>
            <a href="/#features" className="nav-link">Features</a>
            <a href="/#about" className="nav-link">About</a>
            <a href="/#training" className="nav-link">Training</a>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
        )}

        <div className="navbar-actions">
          {isLoginPage ? (
            <Link to="/" className="btn btn-outline">Back to Home</Link>
          ) : (
            <>
              <div className="theme-toggle-wrapper">
                <button 
                  className={`theme-toggle-btn ${themeDropdownOpen ? 'active' : ''}`} 
                  aria-label="Toggle Theme"
                  onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                >
                  {activeTheme === 'dark' ? <Moon size={18} /> : activeTheme === 'leaf' ? <Leaf size={18} /> : <Sun size={18} />}
                </button>
                
                {themeDropdownOpen && (
                  <div className="theme-dropdown glass animate-fade-in-up">
                    <button 
                      className={`theme-option ${activeTheme === 'light' ? 'active' : ''}`}
                      onClick={() => { setActiveTheme('light'); setThemeDropdownOpen(false); }}
                      aria-label="Light Mode"
                    >
                      <Sun size={16} />
                    </button>
                    <button 
                      className={`theme-option ${activeTheme === 'dark' ? 'active' : ''}`}
                      onClick={() => { setActiveTheme('dark'); setThemeDropdownOpen(false); }}
                      aria-label="Dark Mode"
                    >
                      <Moon size={16} />
                    </button>
                    <button 
                      className={`theme-option ${activeTheme === 'leaf' ? 'active' : ''}`}
                      onClick={() => { setActiveTheme('leaf'); setThemeDropdownOpen(false); }}
                      aria-label="Leaf Theme"
                    >
                      <Leaf size={16} />
                    </button>
                  </div>
                )}
              </div>
              <Link to="/login" className="btn" style={{ color: 'var(--text-primary)' }}>Log In</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
          
          {!isLoginPage && (
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && !isLoginPage && (
        <div className="mobile-menu glass">
          <a href="/#how-it-works" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="/#features" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="/#training" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Training</a>
          <a href="/#about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <Link to="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
