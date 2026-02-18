import React from 'react'
import Layout from '../components/Layout'

const EducationalCloud = () => {
  return (
    <Layout title="Educational Cloud" description="Access learning resources in the Educational Cloud">
      <div className="page-container">
        <section className="content-section">
          <div className="section-wrapper">
            <h1>Educational Cloud</h1>
            <p className="section-subtitle">
              Transform your learning journey with comprehensive educational resources and expert-led courses.
            </p>
          </div>
        </section>

        <section className="content-section">
          <div className="section-wrapper">
            <div className="placeholder-grid">
              <div className="placeholder-card">
                <h2>Courses & Training</h2>
                <p>Access world-class educational courses.</p>
              </div>
              <div className="placeholder-card">
                <h2>Learning Paths</h2>
                <p>Follow structured learning paths for success.</p>
              </div>
              <div className="placeholder-card">
                <h2>Certifications</h2>
                <p>Earn recognized certifications in your field.</p>
              </div>
              <div className="placeholder-card">
                <h2>Community Learning</h2>
                <p>Learn together with a global community.</p>
              </div>
            </div>
          </div>
        </section>

        <style jsx>{`
          .page-container {
            width: 100%;
            padding: 40px 20px;
          }
          .content-section {
            width: 100%;
            margin-bottom: 60px;
          }
          .section-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }
          h1 {
            font-size: 48px;
            margin-bottom: 20px;
            color: var(--color-primary);
          }
          .section-subtitle {
            font-size: 24px;
            color: var(--color-on-surface);
            line-height: 1.8;
            margin-bottom: 40px;
          }
          .placeholder-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
          }
          .placeholder-card {
            padding: 24px;
            border: 1px solid var(--color-border);
            border-radius: 8px;
            background-color: var(--color-surface);
            transition: all 0.3s ease;
          }
          .placeholder-card:hover {
            border-color: var(--color-primary);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          .placeholder-card h2 {
            font-size: 24px;
            margin-bottom: 12px;
            color: var(--color-primary);
          }
          .placeholder-card p {
            color: var(--color-on-surface);
            line-height: 1.6;
          }
          @media (max-width: 767px) {
            .page-container {
              padding: 24px 16px;
            }
            h1 {
              font-size: 32px;
            }
            .section-subtitle {
              font-size: 18px;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default EducationalCloud
