import React from 'react'
import Layout from '../components/Layout'

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Future of Human-AI Collaboration',
      excerpt: 'Exploring how HUSIN is reshaping the landscape of AI integration in everyday workflows.',
      date: 'February 18, 2026',
      category: 'AI & Technology',
      image: 'https://images.pexels.com/photos/25630342/pexels-photo-25630342.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      id: 2,
      title: 'Launching HUSIN 2.0: What\'s New',
      excerpt: 'A comprehensive overview of the latest features and improvements in our platform.',
      date: 'February 15, 2026',
      category: 'Product Updates',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      id: 3,
      title: 'Customer Success Stories: From Startup to Scale',
      excerpt: 'Real-world examples of how businesses are leveraging HUSIN to accelerate growth.',
      date: 'February 12, 2026',
      category: 'Case Studies',
      image: 'https://images.pexels.com/photos/8879107/pexels-photo-8879107.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      id: 4,
      title: 'Security First: How We Protect Your Data',
      excerpt: 'An in-depth look at our enterprise-grade security infrastructure and practices.',
      date: 'February 10, 2026',
      category: 'Security',
      image: 'https://images.pexels.com/photos/7650780/pexels-photo-7650780.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      id: 5,
      title: 'Building the Unified Academy: AI-Powered Learning',
      excerpt: 'Behind-the-scenes look at how we created an adaptive learning platform.',
      date: 'February 8, 2026',
      category: 'Education',
      image: 'https://images.pexels.com/photos/25955744/pexels-photo-25955744.jpeg?auto=compress&cs=tinysrgb&w=1300'
    },
    {
      id: 6,
      title: 'The HUSIN Ecosystem: Connecting Communities',
      excerpt: 'How HUSIN brings together creators, learners, and innovators in one platform.',
      date: 'February 5, 2026',
      category: 'Community',
      image: 'https://images.pexels.com/photos/8108483/pexels-photo-8108483.jpeg?auto=compress&cs=tinysrgb&w=1300'
    }
  ]

  return (
    <Layout title="Blog" description="Read the latest HUSIN news and insights">
      <div className="blog-container">
        <section className="blog-hero">
          <div className="blog-wrapper">
            <h1>HUSIN Blog</h1>
            <p className="blog-subtitle">
              Insights, updates, and stories from the HUSIN team
            </p>
          </div>
        </section>

        <section className="blog-grid-section">
          <div className="blog-wrapper">
            <div className="blog-grid">
              {posts.map((post) => (
                <article key={post.id} className="blog-card">
                  <div className="blog-image">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span className="blog-category">{post.category}</span>
                      <span className="blog-date">{post.date}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <a href={`/blog/${post.id}`} className="read-more">
                      Read More →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <style jsx>{`
          .blog-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .blog-hero {
            width: 100%;
            padding: 100px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
            text-align: center;
          }

          .blog-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }

          .blog-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
            font-family: var(--font-family-heading);
          }

          .blog-subtitle {
            font-size: 24px;
            color: var(--color-on-surface-secondary);
            margin: 0;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }

          .blog-grid-section {
            width: 100%;
            padding: 80px 20px;
          }

          .blog-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
            gap: 30px;
          }

          .blog-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-lg);
            overflow: hidden;
            transition: all 0.3s ease;
            display: flex;
            flex-direction: column;
          }

          .blog-card:hover {
            border-color: var(--color-primary);
            box-shadow: var(--shadow-level-2);
            transform: translateY(-5px);
          }

          .blog-image {
            width: 100%;
            height: 200px;
            overflow: hidden;
          }

          .blog-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
          }

          .blog-card:hover .blog-image img {
            transform: scale(1.05);
          }

          .blog-content {
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex: 1;
          }

          .blog-meta {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 12px;
          }

          .blog-category {
            background-color: var(--color-secondary);
            color: var(--color-primary);
            padding: 4px 12px;
            border-radius: 20px;
            font-weight: 600;
          }

          .blog-date {
            color: var(--color-on-surface-secondary);
          }

          .blog-card h3 {
            font-size: 18px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0;
            line-height: 1.4;
          }

          .blog-card p {
            font-size: 14px;
            color: var(--color-on-surface-secondary);
            line-height: 1.6;
            margin: 0;
            flex: 1;
          }

          .read-more {
            color: var(--color-primary);
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
            transition: all 0.3s ease;
            display: inline-block;
          }

          .read-more:hover {
            color: var(--color-outline);
          }

          @media (max-width: 768px) {
            .blog-hero {
              padding: 60px 20px;
            }

            .blog-hero h1 {
              font-size: 32px;
            }

            .blog-subtitle {
              font-size: 18px;
            }

            .blog-grid-section {
              padding: 40px 20px;
            }

            .blog-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default Blog
