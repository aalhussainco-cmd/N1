import React from 'react'
import Layout from '../components/Layout'

const Features = () => {
  const features = [
    {
      title: 'AI Neural Lab',
      description: 'Advanced AI workspace with real-time collaboration and neural code generation',
      icon: '⚡'
    },
    {
      title: 'Nexus Newsfeed',
      description: 'Live global intelligence and trending insights curated by AI algorithms',
      icon: '📰'
    },
    {
      title: 'Quantum Market',
      description: 'E-commerce ecosystem with AI-powered recommendations and dynamic pricing',
      icon: '🛍️'
    },
    {
      title: 'Cinematic Streams',
      description: 'Premium streaming platform with AI-enhanced content discovery',
      icon: '🎬'
    },
    {
      title: 'Unified Academy',
      description: 'Personalized learning paths with adaptive AI tutoring systems',
      icon: '📚'
    },
    {
      title: 'Agentic Campaigns',
      description: 'Autonomous marketing and engagement powered by intelligent agents',
      icon: '🤖'
    }
  ]

  return (
    <Layout title="Features" description="Discover the powerful features of HUSIN">
      <div className="features-container">
        <section className="features-hero">
          <div className="features-wrapper">
            <h1>Features</h1>
            <p className="features-subtitle">
              Explore the Core HUSIN Modules designed for the next evolution of AI interaction
            </p>
          </div>
        </section>

        <section className="features-grid-section">
          <div className="features-wrapper">
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <button className="feature-btn">Learn More</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <style jsx>{`
          .features-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .features-hero {
            width: 100%;
            padding: 100px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
          }

          .features-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }

          .features-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
            font-family: var(--font-family-heading);
          }

          .features-subtitle {
            font-size: 24px;
            color: var(--color-on-surface-secondary);
            margin: 0;
            max-width: 600px;
          }

          .features-grid-section {
            width: 100%;
            padding: 80px 20px;
          }

          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
          }

          .feature-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            padding: 40px 30px;
            border-radius: var(--border-radius-lg);
            transition: all 0.3s ease;
            text-align: center;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .feature-card:hover {
            border-color: var(--color-primary);
            box-shadow: var(--shadow-level-2);
            transform: translateY(-5px);
          }

          .feature-icon {
            font-size: 48px;
            margin: 0 auto;
          }

          .feature-card h3 {
            font-size: 20px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0;
          }

          .feature-card p {
            font-size: 15px;
            color: var(--color-on-surface-secondary);
            line-height: 1.6;
            margin: 0;
            flex: 1;
          }

          .feature-btn {
            background-color: var(--color-primary);
            color: var(--color-on-primary);
            border: none;
            padding: 10px 24px;
            border-radius: var(--border-radius-lg);
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .feature-btn:hover {
            background-color: var(--color-outline);
            box-shadow: var(--shadow-level-1);
          }

          @media (max-width: 768px) {
            .features-hero {
              padding: 60px 20px;
            }

            .features-hero h1 {
              font-size: 32px;
            }

            .features-subtitle {
              font-size: 18px;
            }

            .features-grid-section {
              padding: 40px 20px;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default Features
