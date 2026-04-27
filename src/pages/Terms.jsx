import React from 'react';
import Footer from '../components/Footer';
import './PolicyPage.css';

const Terms = () => {
  return (
    <div className="policy-page">
      <div className="policy-container">
        <div className="policy-card animate-fade-in">
          <h1 className="policy-title">Terms and Conditions</h1>
          <p className="policy-date">Last Updated: February 12, 2026</p>
          
          <div className="policy-body">
            <p>Welcome to the SHNOOR Learning Management System ("LMS").</p>
            <p>These Terms and Conditions govern your access to and use of the LMS operated by SHNOOR INTERNATIONAL LLC. By accessing or using the LMS, you agree to comply with and be bound by these Terms. If you do not agree with any part of these Terms, you must not continue to use the Platform.</p>

            <h2>1. Definitions</h2>
            <ul>
              <li><strong>"Company", "We", "Us", or "Our"</strong> refers to SHNOOR INTERNATIONAL LLC.</li>
              <li><strong>"LMS", "Platform", or "Website"</strong> refers to the SHNOOR Learning Management System and its associated subdomains.</li>
              <li><strong>"User", "You", or "Your"</strong> refers to any individual accessing or using the LMS.</li>
            </ul>

            <h2>2. Cookies</h2>
            <p>The LMS uses cookies to enhance user experience and ensure proper platform functionality. By accessing the LMS, you agree to the use of required cookies.</p>
            <p>Cookies are small text files placed on your device to store information related to your activity. Required cookies are essential for core LMS features such as authentication, session management, and security. Optional cookies may be used for analytics or performance improvement purposes.</p>
            <p>You may choose to accept or decline optional cookies. However, required cookies cannot be disabled as they are necessary for the operation of the LMS. Acceptance of required cookies may also involve the use of third-party cookies when third-party services are integrated into the Platform.</p>

            <h2>3. License and Intellectual Property</h2>
            <p>Unless otherwise stated, SHNOOR INTERNATIONAL LLC and/or its licensors own all intellectual property rights for the content, materials, software, and features available on the LMS. All rights are reserved.</p>
            <p>You are granted a limited, non-exclusive, non-transferable license to access and use the LMS for personal, educational, or organizational purposes, subject to these Terms.</p>
            <p>You must not:</p>
            <ul>
              <li>Copy or republish LMS content</li>
              <li>Sell, rent, or sub-license LMS materials</li>
              <li>Reproduce, duplicate, or exploit LMS content for commercial purposes</li>
              <li>Redistribute LMS content without prior written permission</li>
            </ul>
            <p>This Agreement becomes effective on the date you first access the LMS.</p>

            <h2>4. User Content and Comments</h2>
            <p>Certain areas of the LMS may allow users to post content, comments, or feedback. SHNOOR INTERNATIONAL LLC does not pre-screen or edit user-generated content before it appears on the Platform.</p>
            <p>User-generated content reflects the views of the individual posting it and does not represent the views of SHNOOR INTERNATIONAL LLC, its affiliates, or employees. To the extent permitted by law, the Company shall not be liable for any damages arising from user-generated content.</p>
            <p>We reserve the right to monitor, review, and remove any content deemed inappropriate, offensive, or in violation of these Terms.</p>
            <p>By submitting content, you represent and warrant that:</p>
            <ul>
              <li>You have the legal right to post such content</li>
              <li>The content does not infringe any intellectual property or privacy rights</li>
              <li>The content is not unlawful, defamatory, or misleading</li>
              <li>You grant SHNOOR INTERNATIONAL LLC a non-exclusive, royalty-free license to use, reproduce, modify, and display your content for LMS-related purposes.</li>
            </ul>

            <h2>5. Hyperlinking to Our Platform</h2>
            <p>The following entities may link to the LMS without prior written approval:</p>
            <ul>
              <li>Government agencies</li>
              <li>Search engines</li>
              <li>News organizations</li>
              <li>Online directory distributors</li>
              <li>Accredited educational or business institutions</li>
            </ul>
            <p>Other organizations may request approval for linking by contacting us via email. Approved links must not be deceptive, must not imply endorsement, and must be contextually appropriate.</p>
            <p>Use of SHNOOR INTERNATIONAL LLC's name, logo, or branding for linking purposes requires prior written authorization.</p>

            <h2>6. Content Liability</h2>
            <p>We are not responsible for any content that appears on third-party websites linking to the LMS. You agree to indemnify and defend us against any claims arising from content on your website that links to our Platform.</p>

            <h2>7. Reservation of Rights</h2>
            <p>We reserve the right to request the removal of any links to the LMS at any time. You agree to comply immediately with such requests. We also reserve the right to amend these Terms and Conditions at our sole discretion.</p>
            <p>Continued use of the LMS following any updates constitutes acceptance of the revised Terms.</p>

            <h2>8. Removal of Links</h2>
            <p>If you find any link on the LMS that you consider offensive or inappropriate, you may contact us. While we will review such requests, we are not obligated to remove content or respond to every request.</p>

            <h2>9. Availability and Accuracy</h2>
            <p>We do not guarantee that the LMS content will always be accurate, complete, or up to date. We do not warrant uninterrupted availability or error-free operation of the Platform.</p>

            <h2>10. Disclaimer</h2>
            <p>To the maximum extent permitted by applicable law, SHNOOR INTERNATIONAL LLC disclaims all warranties, representations, and conditions related to the LMS and its use.</p>
            <p>Nothing in this section shall:</p>
            <ul>
              <li>Limit or exclude liability for death or personal injury</li>
              <li>Limit or exclude liability for fraud or fraudulent misrepresentation</li>
              <li>Limit liabilities in any manner not permitted by law</li>
            </ul>
            <p>As long as the LMS and its services are provided free of charge, we shall not be liable for any loss or damage of any nature.</p>

            <h2>11. Contact Information</h2>
            <p>If you have any questions regarding these Terms and Conditions, please contact us:</p>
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

            <p>These Terms and Conditions may be updated periodically. Any changes will be effective upon posting on the LMS.</p>
            <p>By continuing to use our platform, you acknowledge that you have read and understood these Terms and Conditions.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Terms;
