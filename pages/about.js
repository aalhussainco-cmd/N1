import React from 'react'
import Layout from '../components/Layout'

const About = () => {
  return (
    <Layout title="About HUSIN" description="Learn about Hyper Unified Spacetime Integration Nexus">
      <div className="about-container">
        <section className="about-hero">
          <div className="about-wrapper">
            <h1>About HUSIN</h1>
            <p className="about-subtitle">
              Hyper Unified Spacetime Integration Nexus - Architected for the Next Era
            </p>
          </div>
        </section>

        <section className="about-content">
          <div className="about-wrapper">
            <div className="about-grid">
              <div className="about-card">
                <h2>Our Vision</h2>
                <p>
                  HUSIN represents the architectural blueprint for human-AI synchronization. We believe in unifying every facet of the digital experience—from earning to learning—into a single, cinematic spacetime continuum.
                </p>
              </div>

              <div className="about-card">
                <h2>Core Mission</h2>
                <p>
                  To create an AI-powered ecosystem that seamlessly integrates work, learning, and discovery. Every module is designed with precision, every interaction optimized for human-AI collaboration.
                </p>
              </div>

              <div className="about-card">
                <h2>Technology</h2>
                <p>
                  Built on cutting-edge AI infrastructure, HUSIN provides real-time intelligence gathering, autonomous systems management, and hyper-personalized user experiences powered by neural networks.
                </p>
              </div>

              <div className="about-card">
                <h2>Community</h2>
                <p>
                  Join thousands of users leveraging HUSIN for innovation, learning, and growth. Our community-driven approach ensures continuous evolution and improvement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <style jsx>{`
          .about-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .about-hero {
            width: 100%;
            padding: 100px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
          }

          .about-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }

          .about-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
            font-family: var(--font-family-heading);
          }

          .about-subtitle {
            font-size: 24px;
            color: var(--color-on-surface-secondary);
            margin: 0;
            max-width: 600px;
          }

          .about-content {
            width: 100%;
            padding: 80px 20px;
          }

          .about-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
          }

          .about-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            padding: 30px;
            border-radius: var(--border-radius-lg);
            transition: all 0.3s ease;
          }

          .about-card:hover {
            border-color: var(--color-primary);
            box-shadow: var(--shadow-level-1);
          }

          .about-card h2 {
            font-size: 24px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
          }

          .about-card p {
            font-size: 16px;
            color: var(--color-on-surface-secondary);
            line-height: 1.6;
            margin: 0;
          }

          @media (max-width: 768px) {
            .about-hero {
              padding: 60px 20px;
            }

            .about-hero h1 {
              font-size: 32px;
            }

            .about-subtitle {
              font-size: 18px;
            }

            .about-content {
              padding: 40px 20px;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default About
