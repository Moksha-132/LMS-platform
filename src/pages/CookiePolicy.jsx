import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './PolicyPage.css';

const CookiePolicy = () => {
  return (
    <div className="policy-page">
      <div className="policy-container">
        <div className="policy-card animate-fade-in">
          <h1 className="policy-title">Cookie Policy</h1>
          <p className="policy-date">Last Updated: February 10, 2026</p>
          
          <div className="policy-body">
            <p>This page explains how Shnoor International uses cookies and similar technologies to keep the platform secure, reliable, and easier to use.</p>

            <h2>What Are Cookies?</h2>
            <p>Cookies are small text files that are placed on your device when you visit our Learning Management System (LMS). They help us provide you with a better experience by remembering your preferences, keeping you logged in, and analyzing how you use our platform to make improvements.</p>

            <h2>Types of Cookies We Use</h2>
            
            <h3>Essential Cookies</h3>
            <p>These cookies are necessary for the platform to function properly. They enable core functionality such as:</p>
            <ul>
              <li>Authentication and login sessions</li>
              <li>Security and fraud prevention</li>
              <li>Maintaining your preferences during your session</li>
              <li>Remembering items in your course cart</li>
            </ul>
            <p><em>Note: These cookies cannot be disabled as they are essential for the platform to work.</em></p>

            <h3>Functional Cookies</h3>
            <p>These cookies allow us to remember your choices and provide enhanced, personalized features:</p>
            <ul>
              <li>Remembering your language and region preferences</li>
              <li>Saving your display settings (dark mode, text size, etc.)</li>
              <li>Remembering your course progress and bookmarks</li>
              <li>Storing your cookie consent preferences</li>
            </ul>

            <h3>Analytics Cookies</h3>
            <p>These cookies help us understand how you interact with our platform:</p>
            <ul>
              <li>Tracking page views and navigation patterns</li>
              <li>Measuring course completion rates</li>
              <li>Identifying popular courses and content</li>
              <li>Analyzing user engagement and performance</li>
            </ul>
            <p>We use this information to improve our platform and provide a better learning experience.</p>

            <h3>Performance Cookies</h3>
            <p>These cookies help us optimize the performance of our platform:</p>
            <ul>
              <li>Monitoring page load times</li>
              <li>Detecting and resolving technical issues</li>
              <li>Optimizing video streaming quality</li>
              <li>Improving application responsiveness</li>
            </ul>

            <h2>How We Use Cookies</h2>
            <p>We use cookies to enhance your learning experience on our platform. Specifically, cookies help us to:</p>
            <ul>
              <li>Keep you signed in to your account</li>
              <li>Remember your course progress and quiz results</li>
              <li>Personalize content and course recommendations</li>
              <li>Provide customer support and troubleshoot technical issues</li>
              <li>Analyze platform usage to improve our services</li>
              <li>Ensure the security and integrity of our platform</li>
              <li>Deliver relevant notifications and updates</li>
            </ul>

            <h2>Managing Your Cookie Preferences</h2>
            <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by:</p>
            <ul>
              <li>Using the cookie consent banner when you first visit our site</li>
              <li>Adjusting your browser settings to block or delete cookies</li>
              <li>Managing your account preferences in your profile settings</li>
            </ul>
            <p>Please note: If you choose to reject or disable cookies, some features of our platform may not function properly, and your experience may be limited.</p>

            <h2>Browser Cookie Settings</h2>
            <p>Most web browsers allow you to control cookies through their settings. Here are links to cookie management guides for popular browsers:</p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>

            <h2>Third-Party Cookies</h2>
            <p>In some cases, we use trusted third-party services that may also set cookies on your device. These services include:</p>
            <ul>
              <li>Analytics providers (to understand user behavior)</li>
              <li>Content delivery networks (to improve loading speeds)</li>
              <li>Customer support tools (to provide assistance)</li>
              <li>Payment processors (for secure transactions)</li>
            </ul>
            <p>These third parties have their own privacy policies and cookie policies, which we encourage you to review.</p>

            <h2>Updates to This Policy</h2>
            <p>We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date at the top of this policy.</p>

            <h2>Questions or Concerns?</h2>
            <p>If you have any questions about our use of cookies or this Cookie Policy, please contact us:</p>
            <div className="policy-contact-boxes">
              <div className="policy-contact-box">
                <strong>Email</strong>
                <a href="mailto:info@shnoor.com">info@shnoor.com</a>
              </div>
              <div className="policy-contact-box">
                <strong>Company</strong>
                <span>SHNOOR INTERNATIONAL LLC</span>
              </div>
              <div className="policy-contact-box">
                <strong>Support</strong>
                <Link to="/contact">Contact Us Page</Link>
              </div>
            </div>

            <p>By continuing to use our platform, you acknowledge that you have read and understood this Cookie Policy.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicy;
