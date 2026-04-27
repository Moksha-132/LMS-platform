import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import Footer from '../components/Footer';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', subject: 'Platform Demo Request', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      
      {/* Hero Header */}
      <div className="contact-hero">
        <div className="contact-hero-bg"></div>
        <div className="container contact-hero-content">
          <div className="contact-badge">Contact Us</div>
          <h1 className="contact-hero-title">Get in Touch</h1>
          <p className="contact-hero-subtitle">
            Have questions about Shnoor LMS? Our team is ready to help you build the perfect learning environment for your organization.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="contact-main">
        <div className="container">
          <div className="contact-grid">

            {/* Left Info Panel */}
            <div className="contact-info-panel">
              <div className="contact-info-inner">
                <h2 className="info-heading">Contact Information</h2>
                <p className="info-subheading">Fill out the form and our team will get back to you within 24 hours.</p>

                <div className="info-items">
                  <div className="info-item">
                    <div className="info-icon-wrap">
                      <Phone size={22} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">Phone</span>
                      <span className="info-value">+91-9429694298</span>
                      <span className="info-value">+91-9041914601</span>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrap">
                      <Mail size={22} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">Email</span>
                      <a href="mailto:info@shnoor.com" className="info-value info-link">info@shnoor.com</a>
                      <a href="mailto:proc@shnoor.com" className="info-value info-link">proc@shnoor.com</a>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrap">
                      <MessageCircle size={22} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">WhatsApp</span>
                      <a href="#" className="info-value info-link">Message us on WhatsApp</a>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrap">
                      <MapPin size={22} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">Headquarters</span>
                      <span className="info-value">10009 Mount Tabor Road</span>
                      <span className="info-value">City, Odessa Missouri, United States</span>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrap">
                      <Clock size={22} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">Business Hours</span>
                      <span className="info-value">Mon – Fri: 9:00 AM – 6:00 PM</span>
                      <span className="info-value">IST / EST</span>
                    </div>
                  </div>
                </div>

                {/* Decorative circles */}
                <div className="deco-circle deco-1"></div>
                <div className="deco-circle deco-2"></div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="contact-form-panel">
              {submitted ? (
                <div className="success-state">
                  <div className="success-icon">✓</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <>
                  <div className="form-header">
                    <h2>Send a Message</h2>
                    <p>We'd love to hear from you. Fill out the form below and we'll be in touch shortly.</p>
                  </div>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input type="text" id="firstName" placeholder="John" value={formData.firstName} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input type="text" id="lastName" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Work Email</label>
                      <input type="email" id="email" placeholder="john@company.com" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <select id="subject" value={formData.subject} onChange={handleChange}>
                        <option>Platform Demo Request</option>
                        <option>Pricing Inquiry</option>
                        <option>Technical Support</option>
                        <option>Partnership Opportunity</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea id="message" rows="5" placeholder="Tell us how we can help you..." value={formData.message} onChange={handleChange} required></textarea>
                    </div>

                    <button type="submit" className="submit-btn">
                      <Send size={18} />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
