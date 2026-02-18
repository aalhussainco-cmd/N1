import React from 'react'
import Layout from '../components/Layout'

const MuslimCommunity = () => {
  return (
    <Layout title="Muslim Community" description="Connect with the Muslim Community on HUSIN">
      <div className="page-container">
        <section className="content-section">
          <div className="section-wrapper">
            <h1>Muslim Community</h1>
            <p className="section-subtitle">
              Join the Muslim Community space on HUSIN for meaningful connections, discussions, and shared growth.
            </p>
          </div>
        </section>

        <section className="content-section">
          <div className="section-wrapper">
            <div className="placeholder-grid">
              <div className="placeholder-card">
                <h2>Community Features</h2>
                <p>Add your community features and content here.</p>
              </div>
              <div className="placeholder-card">
                <h2>Events & Activities</h2>
                <p>Organize and share community events and activities.</p>
              </div>
              <div className="placeholder-card">
                <h2>Resources</h2>
                <p>Share and discover valuable community resources.</p>
              </div>
              <div className="placeholder-card">
                <h2>Discussions</h2>
                <p>Engage in meaningful community discussions.</p>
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

export default MuslimCommunity
