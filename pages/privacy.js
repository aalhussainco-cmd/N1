import React from 'react'
import Layout from '../components/Layout'

const PrivacyPolicy = () => {
  return (
    <Layout title="Privacy Policy" description="HUSIN Privacy Policy">
      <div className="legal-container">
        <section className="legal-hero">
          <div className="legal-wrapper">
            <h1>Privacy Policy</h1>
            <p className="legal-subtitle">Last updated: February 18, 2026</p>
          </div>
        </section>

        <section className="legal-content">
          <div className="legal-wrapper">
            <div className="legal-text">
              <h2>1. Introduction</h2>
              <p>
                HUSIN ("we", "our", "us", or "Company") operates the HUSIN website and platform. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.
              </p>

              <h2>2. Information Collection and Use</h2>
              <p>
                We collect several different types of information for various purposes to provide and improve our service to you.
              </p>

              <h3>Types of Data Collected:</h3>
              <ul>
                <li><strong>Personal Data:</strong> Email address, name, phone number, address, cookies and usage data</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent on pages, links clicked, and referral information</li>
                <li><strong>Device Data:</strong> Device type, operating system, browser type, and IP address</li>
              </ul>

              <h2>3. Use of Data</h2>
              <p>HUSIN uses the collected data for various purposes:</p>
              <ul>
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>To provide customer support</li>
                <li>To gather analysis or valuable information to improve our service</li>
                <li>To monitor the usage of our service</li>
              </ul>

              <h2>4. Security of Data</h2>
              <p>
                The security of your data is important to us, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
              </p>

              <h2>5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at: privacy@husin.io
              </p>
            </div>
          </div>
        </section>

        <style jsx>{`
          .legal-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .legal-hero {
            width: 100%;
            padding: 60px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
          }

          .legal-wrapper {
            max-width: 900px;
            margin: 0 auto;
          }

          .legal-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 8px 0;
            font-family: var(--font-family-heading);
          }

          .legal-subtitle {
            font-size: 16px;
            color: var(--color-on-surface-secondary);
            margin: 0;
          }

          .legal-content {
            width: 100%;
            padding: 60px 20px;
          }

          .legal-text {
            font-size: 15px;
            color: var(--color-on-surface-secondary);
            line-height: 1.8;
          }

          .legal-text h2 {
            font-size: 24px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 40px 0 20px 0;
            font-family: var(--font-family-heading);
          }

          .legal-text h3 {
            font-size: 18px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 20px 0 12px 0;
          }

          .legal-text p {
            margin: 0 0 20px 0;
          }

          .legal-text ul {
            margin: 0 0 20px 20px;
            padding: 0;
          }

          .legal-text li {
            margin-bottom: 12px;
            color: var(--color-on-surface-secondary);
          }

          @media (max-width: 768px) {
            .legal-hero {
              padding: 40px 20px;
            }

            .legal-hero h1 {
              font-size: 32px;
            }

            .legal-content {
              padding: 40px 20px;
            }

            .legal-text h2 {
              font-size: 20px;
            }

            .legal-text h3 {
              font-size: 16px;
            }

            .legal-text {
              font-size: 14px;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default PrivacyPolicy
