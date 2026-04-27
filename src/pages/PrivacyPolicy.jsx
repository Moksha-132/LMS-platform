import React from 'react';
import Footer from '../components/Footer';
import './PolicyPage.css';

const PrivacyPolicy = () => {
  return (
    <div className="policy-page">
      <div className="policy-container">
        <div className="policy-card animate-fade-in">
          <h1 className="policy-title">Privacy Policy</h1>
          <p className="policy-date">Last Updated: February 12, 2026</p>
          
          <div className="policy-body">
            <p>Welcome to the SHNOOR Learning Management System ("LMS").</p>
            <p>The SHNOOR Learning Management System ("LMS") is owned and operated by SHNOOR INTERNATIONAL LLC, which acts as the data controller of your personal data.</p>

            <p>This Privacy Policy explains how we collect, use, process, store, and protect your information when you access or use our LMS platform (the "Platform"). By using the LMS, you agree to the collection and use of information in accordance with this Policy. We encourage you to read this document carefully before using the Platform.</p>

            <h2>1. Our Commitment to Privacy</h2>
            <p>We respect your privacy and are committed to protecting your personal data. We adopt appropriate technical and organizational measures to ensure the confidentiality, integrity, and security of the information we collect and process.</p>

            <h2>2. Personal Information We Collect</h2>
            <h3>a) Information Collected Automatically</h3>
            <p>When you access the LMS, we may automatically collect certain information about your device and usage, including but not limited to:</p>
            <ul>
              <li>Browser type and version</li>
              <li>IP address</li>
              <li>Time zone and location data (approximate)</li>
              <li>Device information</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Pages visited, features used, and interaction data</li>
            </ul>
            <p>This data is collectively referred to as "Device Information."</p>

            <h3>b) Information You Provide to Us</h3>
            <p>When you register for or use the LMS, we may collect personal information that you voluntarily provide, including:</p>
            <ul>
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Organization / Institution name</li>
              <li>Login credentials</li>
              <li>Course enrollment details</li>
              <li>Assessment results and progress data</li>
              <li>Payment or billing information (if applicable)</li>
            </ul>
            <p>This information is collected to provide access to LMS features and to fulfill contractual and operational requirements.</p>

            <h2>3. Why We Process Your Data</h2>
            <p>We process your personal data only when necessary and for legitimate purposes, including:</p>
            <ul>
              <li>Creating and managing user accounts</li>
              <li>Providing access to courses, assessments, and certifications</li>
              <li>Tracking learning progress and performance</li>
              <li>Communicating important updates and notifications</li>
              <li>Improving platform performance and user experience</li>
              <li>Detecting and preventing fraud, abuse, or security issues</li>
              <li>Complying with legal and regulatory obligations</li>
            </ul>
            <p>Automatically collected information is primarily used for analytics, security monitoring, and system optimization and does not directly identify individual users.</p>

            <h2>4. Optional Information</h2>
            <p>You may choose not to provide certain personal information. However, doing so may limit your ability to access specific LMS features such as course enrollment, assessments, certificates, or support services.</p>
            <p>If you are unsure which information is mandatory, you may contact us at <a href="mailto:info@shnoor.com">info@shnoor.com</a>.</p>

            <h2>5. Your Rights</h2>
            <p>If you are a resident of the European Economic Area (EEA), you have the following rights regarding your personal data:</p>
            <ul>
              <li>The right to be informed</li>
              <li>The right of access</li>
              <li>The right to rectification</li>
              <li>The right to erasure (right to be forgotten)</li>
              <li>The right to restrict processing</li>
              <li>The right to data portability</li>
              <li>The right to object to processing</li>
              <li>Rights related to automated decision-making and profiling</li>
            </ul>
            <p>To exercise any of these rights, please contact us using the details provided below.</p>

            <h2>6. International Data Transfers</h2>
            <p>Your information may be transferred to and processed in countries outside of your country of residence, including the United States and other jurisdictions where our infrastructure or service providers are located. We ensure that such transfers comply with applicable data protection laws.</p>

            <h2>7. Links to Third-Party Websites</h2>
            <p>The LMS may contain links to third-party websites or tools. We are not responsible for the privacy practices or content of such external sites. We recommend reviewing the privacy policies of any third-party services you access.</p>

            <h2>8. Information Security</h2>
            <p>We store personal data on secure servers and implement reasonable administrative, technical, and physical safeguards to protect against unauthorized access, alteration, disclosure, or destruction of data.</p>
            <p>However, please note that no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

            <h2>9. Legal Disclosure</h2>
            <p>We may disclose your personal information if required to do so by law or in good faith belief that such action is necessary to:</p>
            <ul>
              <li>Comply with legal obligations</li>
              <li>Protect and defend our rights or property</li>
              <li>Protect the safety of users or the public</li>
              <li>Investigate fraud or security issues</li>
              <li>Respond to lawful government requests</li>
            </ul>

            <h2>10. Contact Information</h2>
            <p>If you have any questions about this Privacy Policy, your personal data, or your rights, please contact us:</p>
            <div className="policy-contact-boxes">
              <div className="policy-contact-box">
                <strong>Email</strong>
                <a href="mailto:info@shnoor.com">info@shnoor.com</a>
              </div>
              <div className="policy-contact-box">
                <strong>Company</strong>
                <span>SHNOOR INTERNATIONAL LLC</span>
              </div>
            </div>

            <p>This Privacy Policy may be updated from time to time. Any changes will be reflected on this page with an updated effective date.</p>
            <p>By continuing to use our platform, you acknowledge that you have read and understood this Privacy Policy.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
