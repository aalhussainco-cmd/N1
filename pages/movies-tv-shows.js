import React from 'react'
import Layout from '../components/Layout'

const MoviesTvShows = () => {
  return (
    <Layout title="Movies & TV Shows" description="Discover movies and TV shows on HUSIN">
      <div className="page-container">
        <section className="content-section">
          <div className="section-wrapper">
            <h1>Movies & TV Shows</h1>
            <p className="section-subtitle">
              Explore a vast collection of movies and TV shows curated for entertainment and inspiration.
            </p>
          </div>
        </section>

        <section className="content-section">
          <div className="section-wrapper">
            <div className="placeholder-grid">
              <div className="placeholder-card">
                <h2>Featured Movies</h2>
                <p>Discover trending and blockbuster movies.</p>
              </div>
              <div className="placeholder-card">
                <h2>Original Series</h2>
                <p>Watch exclusive original TV series.</p>
              </div>
              <div className="placeholder-card">
                <h2>Curated Collections</h2>
                <p>Browse hand-picked collections by genre.</p>
              </div>
              <div className="placeholder-card">
                <h2>Watch Later</h2>
                <p>Save and manage your watchlist.</p>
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

export default MoviesTvShows
