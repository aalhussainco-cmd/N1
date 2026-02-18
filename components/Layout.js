import React from 'react'
import Head from 'next/head'
import Link from 'next/link'

const Layout = ({ children, title = 'HUSIN', description = 'Hyper Unified Spacetime Integration Nexus' }) => {
  return (
    <>
      <Head>
        <title>{title} | HUSIN</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta charSet="utf-8" />
      </Head>
      <div className="layout-container">
        <header className="layout-header">
          <div className="layout-header-wrapper">
            <div className="layout-brand">
              <Link href="/">
                <a>
                  <img alt="HUSIN Logo" src="/logo_logo-200h.png" className="layout-logo" />
                  <span className="layout-brand-text">Hyper Unified Spacetime Integration Nexus</span>
                </a>
              </Link>
            </div>
            <nav className="layout-nav">
              <Link href="/about"><a>About</a></Link>
              <Link href="/features"><a>Features</a></Link>
              <Link href="/pricing"><a>Pricing</a></Link>
              <Link href="/team"><a>Team</a></Link>
              <Link href="/blog"><a>Blog</a></Link>
            </nav>
          </div>
        </header>

        <main className="layout-main">
          {children}
        </main>

        <footer className="layout-footer">
          <div className="layout-footer-wrapper">
            <div className="layout-footer-brand">
              <img alt="HUSIN" src="/logo_logo-200h.png" className="layout-footer-logo" />
              <p>Hyper Unified Spacetime Integration Nexus. 2026 Edition.</p>
            </div>
            <div className="layout-footer-links">
              <div className="layout-footer-group">
                <h5>Navigation</h5>
                <Link href="/about"><a>About</a></Link>
                <Link href="/features"><a>Features</a></Link>
                <Link href="/pricing"><a>Pricing</a></Link>
              </div>
              <div className="layout-footer-group">
                <h5>Legal</h5>
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="layout-footer-bottom">
            <span>© 2026 HUSIN. All Rights Reserved. Systems Synchronized.</span>
          </div>
        </footer>

        <style jsx>{`
          .layout-container {
            width: 100%;
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            background-color: var(--color-on-primary);
          }

          .layout-header {
            width: 100%;
            background-color: var(--color-surface);
            border-bottom: 1px solid var(--color-border);
            padding: 0;
          }

          .layout-header-wrapper {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .layout-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            flex-shrink: 0;
          }

          .layout-brand a {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: inherit;
          }

          .layout-logo {
            width: 48px;
            height: 40px;
            object-fit: contain;
          }

          .layout-brand-text {
            font-size: 16px;
            font-weight: 600;
            color: var(--color-on-surface);
            display: none;
          }

          @media (min-width: 768px) {
            .layout-brand-text {
              display: inline;
            }
          }

          .layout-nav {
            display: flex;
            gap: 32px;
            align-items: center;
          }

          .layout-nav a {
            color: var(--color-on-surface);
            text-decoration: none;
            font-size: 14px;
            font-weight: 500;
            transition: color 0.3s ease;
          }

          .layout-nav a:hover {
            color: var(--color-primary);
          }

          .layout-main {
            flex: 1;
            width: 100%;
            max-width: 100%;
          }

          .layout-footer {
            width: 100%;
            background-color: var(--color-surface);
            border-top: 1px solid var(--color-border);
            margin-top: 60px;
          }

          .layout-footer-wrapper {
            max-width: 1200px;
            margin: 0 auto;
            padding: 60px 20px 0;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
          }

          .layout-footer-brand {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .layout-footer-logo {
            width: 40px;
            height: 32px;
            object-fit: contain;
          }

          .layout-footer-brand p {
            font-size: 14px;
            color: var(--color-on-surface-secondary);
            margin: 0;
          }

          .layout-footer-links {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 40px;
          }

          .layout-footer-group h5 {
            font-size: 14px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0 0 12px 0;
          }

          .layout-footer-group a {
            display: block;
            font-size: 13px;
            color: var(--color-on-surface-secondary);
            text-decoration: none;
            margin-bottom: 8px;
            transition: color 0.3s ease;
          }

          .layout-footer-group a:hover {
            color: var(--color-primary);
          }

          .layout-footer-bottom {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            border-top: 1px solid var(--color-border);
            text-align: center;
            font-size: 13px;
            color: var(--color-on-surface-secondary);
          }

          @media (max-width: 768px) {
            .layout-nav {
              gap: 16px;
            }

            .layout-nav a {
              font-size: 12px;
            }

            .layout-footer-wrapper {
              gap: 30px;
            }
          }
        `}</style>
      </div>
    </>
  )
}

export default Layout
