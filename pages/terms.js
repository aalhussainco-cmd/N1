import React from 'react'
import Layout from '../components/Layout'

const TermsOfService = () => {
  return (
    <Layout title="Terms of Service" description="HUSIN Terms of Service">
      <div className="legal-container">
        <section className="legal-hero">
          <div className="legal-wrapper">
            <h1>Terms of Service</h1>
            <p className="legal-subtitle">Last updated: February 18, 2026</p>
          </div>
        </section>

        <section className="legal-content">
          <div className="legal-wrapper">
            <div className="legal-text">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using this HUSIN website and platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on HUSIN platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul>
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the platform</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>

              <h2>3. Disclaimer</h2>
              <p>
                The materials on HUSIN platform are provided on an 'as is' basis. HUSIN makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2>4. Limitations</h2>
              <p>
                In no event shall HUSIN or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the HUSIN platform.
              </p>

              <h2>5. Accuracy of Materials</h2>
              <p>
                The materials appearing on HUSIN platform could include technical, typographical, or photographic errors. HUSIN does not warrant that any of the materials on its website are accurate, complete, or current.
              </p>

              <h2>6. Links</h2>
              <p>
                HUSIN has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by HUSIN of the site. Use of any such linked website is at the user's own risk.
              </p>

              <h2>7. Modifications</h2>
              <p>
                HUSIN may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>

              <h2>8. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which HUSIN operates, and you irrevocably submit to the exclusive jurisdiction of the courts located in that location.
              </p>

              <h2>9. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at: legal@husin.io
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

export default TermsOfService
