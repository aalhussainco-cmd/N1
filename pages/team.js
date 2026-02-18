import React from 'react'
import Layout from '../components/Layout'

const Team = () => {
  const team = [
    {
      name: 'Ahmed Al.Hussain',
      role: 'Founder & Lead Engineer',
      bio: 'Systems Architect specializing in AI integration and distributed systems',
      image: 'https://images.pexels.com/photos/28975850/pexels-photo-28975850.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      name: 'Sarah Chen',
      role: 'VP of Product',
      bio: 'Product strategist with 10+ years in AI and SaaS platforms',
      image: 'https://images.pexels.com/photos/1181437/pexels-photo-1181437.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      name: 'Marcus Johnson',
      role: 'Chief Technology Officer',
      bio: 'Full-stack engineer passionate about scalable infrastructure',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Head of Design',
      bio: 'UX/UI designer focused on creating intuitive AI experiences',
      image: 'https://images.pexels.com/photos/1181471/pexels-photo-1181471.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      name: 'David Park',
      role: 'AI Research Lead',
      bio: 'PhD in Machine Learning, focused on generative AI systems',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      name: 'Emma Watson',
      role: 'Community Manager',
      bio: 'Building and nurturing the HUSIN global community',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=1300'
    }
  ]

  return (
    <Layout title="Team" description="Meet the team behind HUSIN">
      <div className="team-container">
        <section className="team-hero">
          <div className="team-wrapper">
            <h1>Meet Our Team</h1>
            <p className="team-subtitle">
              A world-class team dedicated to revolutionizing human-AI interaction
            </p>
          </div>
        </section>

        <section className="team-grid-section">
          <div className="team-wrapper">
            <div className="team-grid">
              {team.map((member, index) => (
                <div key={index} className="team-card">
                  <img src={member.image} alt={member.name} className="team-image" />
                  <div className="team-content">
                    <h3>{member.name}</h3>
                    <p className="role">{member.role}</p>
                    <p className="bio">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <style jsx>{`
          .team-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .team-hero {
            width: 100%;
            padding: 100px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
            text-align: center;
          }

          .team-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }

          .team-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
            font-family: var(--font-family-heading);
          }

          .team-subtitle {
            font-size: 24px;
            color: var(--color-on-surface-secondary);
            margin: 0;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }

          .team-grid-section {
            width: 100%;
            padding: 80px 20px;
          }

          .team-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 40px;
          }

          .team-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-lg);
            overflow: hidden;
            transition: all 0.3s ease;
          }

          .team-card:hover {
            border-color: var(--color-primary);
            box-shadow: var(--shadow-level-2);
            transform: translateY(-5px);
          }

          .team-image {
            width: 100%;
            height: 300px;
            object-fit: cover;
          }

          .team-content {
            padding: 24px;
          }

          .team-card h3 {
            font-size: 20px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0 0 8px 0;
          }

          .role {
            font-size: 14px;
            font-weight: 600;
            color: var(--color-primary);
            margin: 0 0 12px 0;
          }

          .bio {
            font-size: 14px;
            color: var(--color-on-surface-secondary);
            line-height: 1.6;
            margin: 0;
          }

          @media (max-width: 768px) {
            .team-hero {
              padding: 60px 20px;
            }

            .team-hero h1 {
              font-size: 32px;
            }

            .team-subtitle {
              font-size: 18px;
            }

            .team-grid-section {
              padding: 40px 20px;
            }

            .team-grid {
              gap: 24px;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default Team
