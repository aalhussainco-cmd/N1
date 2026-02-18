import React from 'react'
import Layout from '../components/Layout'
import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Home = (props) => {
  return (
    <Layout title="Home" description="HUSIN - Hyper Unified Spacetime Integration Nexus">
        <section className="home-thq-hero-container-elm home-hero-container1">
          <video
            src="https://videos.pexels.com/video-files/25744122/11904074_640_360_30fps.mp4"
            loop="true"
            muted="true"
            poster="https://images.pexels.com/videos/25744122/pictures/preview-0.jpg"
            autoPlay="true"
            playsInline="true"
            className="home-thq-hero-video-elm hero-video"
          ></video>
          <div className="home-thq-hero-overlay-elm home-hero-overlay1">
            <img
              alt="image"
              src="/main%20logo-200h.png"
              className="home-image2"
            />
          </div>
          <div className="hero-content-wrapper">
            <div className="hero-brand-box">
              <h1 className="home-thq-hero-title-elm hero-title home-hero-title2">
                Hyper Unified Spacetime Integration Nexus
              </h1>
              <p className="home-thq-hero-subtitle-elm hero-subtitle">
                <span>
                  Unique AI Space for
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <span className="home-text22">
                  work, learning, and discovery
                </span>
                <span> in the unified era.</span>
              </p>
              <div className="home-hero-actions1">
                <button className="btn btn-lg btn-accent">
                  Initialize Nexus
                </button>
                <button className="btn btn-lg btn-outline">
                  Explore Modules
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="home-thq-interface-layout-elm interface-layout">
          <aside className="home-thq-sidebar-panel-elm sidebar-panel">
            <img
              alt="image"
              src="/logo_logo-200h.png"
              className="home-image3"
            />
            <span className="home-thq-thq-navigation-control-label-elm-elm navigation-control-label">
              Spacetime Control Panel
            </span>
            <nav className="home-thq-sidebar-nav-elm sidebar-nav">
              <div className="home-thq-nav-item-elm10 home-nav-item1">
                <div className="home-thq-nav-icon-wrapper-elm10 nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="30."
                    xmlns="http://www.w3.org/2000/svg"
                    height="30"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="home-icon20"
                  >
                    <rect x="3" y="3" rx="1" width="7" height="9"></rect>
                    <rect x="14" y="3" rx="1" width="7" height="5"></rect>
                    <rect x="14" y="12" rx="1" width="7" height="9"></rect>
                    <rect x="3" y="16" rx="1" width="7" height="5"></rect>
                  </svg>
                </div>
                <span className="home-text24">Dashboard</span>
              </div>
              <div className="home-thq-nav-item-elm11 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="home-icon25"
                  >
                    <path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"></path>
                    <rect x="4" y="4" rx="2" width="16" height="16"></rect>
                    <rect x="8" y="8" rx="1" width="8" height="8"></rect>
                  </svg>
                </div>
                <span>AI Tools</span>
              </div>
              <div className="home-thq-nav-item-elm12 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="home-icon29"
                  >
                    <circle r="10" cx="12" cy="12"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20"></path>
                  </svg>
                </div>
                <span>Global News</span>
              </div>
              <div className="home-thq-nav-item-elm13 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"></path>
                  </svg>
                </div>
                <span>Study Resources</span>
              </div>
              <div className="home-thq-nav-item-elm14 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle r="1" cx="8" cy="21"></circle>
                    <circle r="1" cx="19" cy="21"></circle>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                  </svg>
                </div>
                <span>E-Shops</span>
              </div>
              <div className="home-thq-nav-item-elm15 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                  </svg>
                </div>
                <span>Flash Offers</span>
              </div>
              <div className="home-thq-nav-item-elm16 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path>
                  </svg>
                </div>
                <span>Streams</span>
              </div>
              <div className="home-thq-nav-item-elm17 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    <rect x="2" y="6" rx="2" width="20" height="14"></rect>
                  </svg>
                </div>
                <span>Workspaces</span>
              </div>
              <div className="home-thq-nav-item-elm18 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  </svg>
                </div>
                <span>Security</span>
              </div>
              <div className="home-thq-nav-item-elm19 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"></path>
                  </svg>
                </div>
                <span>Community</span>
              </div>
              <div className="home-thq-nav-item-elm20 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m16 11l2 2l4-4m-6 12v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle r="4" cx="9" cy="7"></circle>
                  </svg>
                </div>
                <span>Account</span>
              </div>
              <div className="home-thq-nav-item-elm21 home-nav-item1">
                <div className="nav-icon-wrapper">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                      <circle r="6" cx="12" cy="8"></circle>
                    </g>
                  </svg>
                </div>
                <span>Awards</span>
              </div>
            </nav>
          </aside>
          <main className="home-thq-main-interface-content-elm main-interface-content">
            <div className="content-header">
              <h2 className="home-thq-section-title-elm1 section-title">
                Core HUSIN Modules
              </h2>
              <p className="home-thq-section-subtitle-elm10 section-subtitle">
                Hyper-integrated access points for the next evolution of AI
                interaction.
              </p>
            </div>
            <div className="quick-access-grid">
              <div className="quick-tile">
                <img
                  alt="AI Workspace"
                  src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="live home-tile-badge1">Connected</span>
                  <h4 className="home-thq-section-subtitle-elm11 section-subtitle">
                    AI Neural Lab
                  </h4>
                  <button className="btn-sm btn btn-accent">Initialize</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Global News"
                  src="https://images.pexels.com/photos/25630342/pexels-photo-25630342.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="live home-tile-badge1">Live Updates</span>
                  <h4 className="home-thq-section-subtitle-elm12 section-subtitle">
                    Nexus Newsfeed
                  </h4>
                  <button className="btn-sm btn btn-accent">View</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="E-Shop"
                  src="https://images.pexels.com/photos/8879107/pexels-photo-8879107.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="home-tile-badge1 discount">
                    20% Off AI Gear
                  </span>
                  <h4 className="home-thq-section-subtitle-elm13 section-subtitle">
                    Quantum Market
                  </h4>
                  <button className="btn-sm btn btn-accent">Shop</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Streaming"
                  src="https://images.pexels.com/photos/7650780/pexels-photo-7650780.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="live home-tile-badge1">Live Now</span>
                  <h4 className="home-thq-section-subtitle-elm14 section-subtitle">
                    Cinematic Streams
                  </h4>
                  <button className="btn-sm btn btn-accent">Enter</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Study"
                  src="https://images.pexels.com/photos/25955744/pexels-photo-25955744.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="home-thq-tile-badge-elm1 home-tile-badge1">
                    New Courses
                  </span>
                  <h4 className="home-thq-section-subtitle-elm15 section-subtitle">
                    Unified Academy
                  </h4>
                  <button className="btn-sm btn btn-accent">Learn</button>
                </div>
              </div>
              <div className="quick-tile">
                <div className="home-thq-tile-bg-elm tile-bg"></div>
                <div className="home-tile-content1">
                  <span className="home-thq-tile-badge-elm2 home-tile-badge1">
                    8 Active Nodes
                  </span>
                  <h4 className="home-thq-section-subtitle-elm16 section-subtitle">
                    Agentic Campaigns 
                  </h4>
                  <button className="btn-sm btn btn-accent">Manage</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Tools"
                  src="https://images.pexels.com/photos/8107821/pexels-photo-8107821.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="home-thq-tile-badge-elm3 home-tile-badge1">
                    v2.4 Released
                  </span>
                  <h4 className="home-thq-section-subtitle-elm17 section-subtitle">
                    AI Tool Discovery
                  </h4>
                  <button className="btn-sm btn btn-accent">Browse</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Earning"
                  src="https://images.pexels.com/photos/7650794/pexels-photo-7650794.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="live home-tile-badge1">Active Pool</span>
                  <h4 className="home-thq-section-subtitle-elm18 section-subtitle">
                    Earn Portal
                  </h4>
                  <button className="btn-sm btn btn-accent">Collect</button>
                </div>
              </div>
              <div className="quick-tile">
                <img
                  alt="Flash Offers"
                  src="https://images.pexels.com/photos/8108483/pexels-photo-8108483.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                  className="tile-bg-img"
                />
                <div className="home-tile-content1">
                  <span className="home-tile-badge1 discount">Flash Deal</span>
                  <h4 className="home-thq-section-subtitle-elm19 section-subtitle">
                    Hyper Offers
                  </h4>
                  <button className="btn-sm btn btn-accent">Claim</button>
                </div>
              </div>
            </div>
            <section className="home-thq-testimonial-nexus-elm testimonial-nexus">
              <div className="home-thq-testimonial-card-elm testimonial-card">
                <div className="testimonial-visual">
                  <img
                    alt="Architect"
                    src="https://images.pexels.com/photos/28975850/pexels-photo-28975850.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300"
                    className="home-thq-architect-img-elm architect-img"
                  />
                </div>
                <div className="home-thq-testimonial-content-elm testimonial-content">
                  <div className="patent-badge">
                    <span className="home-text36">
                      Patent Pending #HSN-2026-X
                    </span>
                  </div>
                  <h3 className="home-thq-section-title-elm2 section-title">
                    Founder&apos;s Vision
                  </h3>
                  <p className="home-thq-section-content-elm1 section-content">
                    &quot;HUSIN isn&apos;t just a platform; it&apos;s the
                    architectural blueprint for human-AI synchronization. As
                    Systems Architect, my goal was to unify every facet of the
                    digital experience—from earning to learning—into a single,
                    cinematic spacetime continuum.&quot;
                  </p>
                  <div className="founder-info">
                    <span className="home-thq-founder-name-elm founder-name">
                      Ahmed Al.Hussain
                    </span>
                    <span className="home-thq-founder-role-elm founder-role">
                      Founder &amp; Lead Engineer
                    </span>
                  </div>
                </div>
              </div>
            </section>
            <section className="home-thq-kinetic-showcase-elm kinetic-showcase">
              <div className="showcase-header">
                <h2 className="section-title">The Nexus Ecosystem</h2>
                <p className="section-subtitle">
                  Affiliates, Wikis, and Cinematic Integrations
                </p>
              </div>
              <div className="home-thq-scrolling-track-container-elm scrolling-track-container">
                <div className="home-thq-scrolling-track-elm scrolling-track">
                  <div className="showcase-item">
                    <span>Affiliate AI</span>
                  </div>
                  <div className="showcase-item">
                    <span>Neural Wiki</span>
                  </div>
                  <div className="showcase-item">
                    <span>Cinematic Nexus</span>
                  </div>
                  <div className="showcase-item">
                    <span>E-Shop Global</span>
                  </div>
                  <div className="showcase-item">
                    <span>Quantum Dev</span>
                  </div>
                  <div className="showcase-item">
                    <span>Nexus Movie Posters</span>
                  </div>
                  <div className="showcase-item">
                    <span>Affiliate AI</span>
                  </div>
                  <div className="showcase-item">
                    <span>Neural Wiki</span>
                  </div>
                  <div className="showcase-item">
                    <span>Cinematic Nexus</span>
                  </div>
                  <div className="showcase-item">
                    <span>E-Shop Global</span>
                  </div>
                  <div className="showcase-item">
                    <span>Quantum Dev</span>
                  </div>
                  <div className="showcase-item">
                    <span>Nexus Movie Posters</span>
                  </div>
                </div>
              </div>
            </section>
            <footer className="home-thq-husin-footer-elm husin-footer">
              <div className="home-footer-grid1">
                <div className="footer-brand">
                  <img
                    alt="HUSIN"
                    src="/logo_logo-200h.png"
                    className="footer-logo"
                  />
                  <p className="section-content">
                    Hyper Unified Spacetime Integration Nexus. 2026 Edition.
                  </p>
                </div>
                <div className="footer-links">
                  <div className="link-group">
                    <h5>Navigation</h5>
                    <Link href="/features">
                      <a>
                        <div>
                          <span>Features</span>
                        </div>
                      </a>
                    </Link>
                    <Link href="/pricing">
                      <a>
                        <div>
                          <span>Pricing</span>
                        </div>
                      </a>
                    </Link>
                    <Link href="/about">
                      <a>
                        <div>
                          <span>About</span>
                        </div>
                      </a>
                    </Link>
                  </div>
                  <div className="link-group">
                    <h5>Legal</h5>
                    <a href="/privacy">
                      <div>
                        <span>Privacy</span>
                      </div>
                    </a>
                    <a href="/terms">
                      <div>
                        <span>Terms</span>
                      </div>
                    </a>
                    <Link href="/team">
                      <a>
                        <div>
                          <span>Team</span>
                        </div>
                      </a>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="home-thq-footer-bottom-elm home-footer-bottom1">
                <span className="home-text57">
                  © 2026 HUSIN. All Rights Reserved. Systems Synchronized.
                </span>
              </div>
            </footer>
          </main>
        </section>
        <div className="home-container20">
          <div className="home-container21">
            <Script
              html={`<style>
        @keyframes scroll {from {transform: translateX(0);}
to {transform: translateX(-50%);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="home-container22">
          <div className="home-container23">
            <Script
              html={`<script>
(function(){
  // Scroll Interaction for Sidebar
  const sidebar = document.querySelector(".sidebar-panel")
  const hero = document.querySelector(".hero-container")

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY
    const heroHeight = hero.offsetHeight

    if (scrollPos > heroHeight - 100) {
      sidebar.classList.add("sidebar-visible")
    } else {
      sidebar.classList.remove("sidebar-visible")
    }
  })

  // Parallax effect for grid tiles
  const tiles = document.querySelectorAll(".quick-tile")
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight

    tiles.forEach((tile) => {
      const speed = 10
      const xMove = (x - 0.5) * speed
      const yMove = (y - 0.5) * speed
      tile.style.transform = \`translate(\${xMove}px, \${yMove}px)\`
    })
  })
})()
</script>`}
            ></Script>
          </div>
        </div>

      <style jsx>
        {`
          .home-container10 {
            width: 100%;
            display: block;
            min-height: 100vh;
            padding-left: 0px;
            padding-right: 0px;
            background-color: var(--color-on-primary);
          }
          .home-container11 {
            flex: 0 0 auto;
            width: 100%;
            display: flex;
            align-items: flex-start;
            background-color: var(--color-surface);
          }
          .home-thq-navbar-interactive-elm {
            width: 100%;
            max-width: 1200px;
            height: 64px;
            display: flex;
            position: relative;
            align-items: center;
            margin: 0 auto;
            padding-top: 2px;
            padding-left: 20px;
            padding-right: 20px;
            justify-content: space-between;
            background-color: var(--color-on-primary);
          }
          .home-text10 {
            fill: var(--color-on-surface);
            color: var(--color-on-surface);
            font-size: 20px;
            align-self: center;
            line-height: 2;
            flex-shrink: 0;
          }
          .home-image1 {
            width: 72px;
            height: 58px;
            margin-right: auto;
            border-color: var(--color-on-surface-secondary);
            border-width: 1px;
            backdrop-filter: blur(5px);
            flex-shrink: 0;
          }
          .home-thq-desktop-menu-elm {
            flex: 1;
            display: flex;
            justify-content: space-between;
          }
          .home-thq-links-elm1 {
            flex: 1;
            width: auto;
            height: auto;
            display: flex;
            align-self: stretch;
            align-items: center;
            padding-left: 0px;
            flex-direction: row;
            justify-content: flex-end;
            background-color: #23242f;
          }
          .home-text12 {
            margin-left: var(--dl-layout-space-twounits);
          }
          .home-text13 {
            margin-left: var(--dl-layout-space-twounits);
          }
          .home-text14 {
            margin-left: var(--dl-layout-space-twounits);
          }
          .home-text15 {
            margin-left: var(--dl-layout-space-twounits);
            margin-right: 5px;
          }
          .home-thq-burger-menu-elm {
            display: none;
          }
          .home-icon10 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .home-thq-mobile-menu-elm {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100vh;
            display: none;
            padding: 32px;
            z-index: 100;
            position: absolute;
            flex-direction: column;
            justify-content: space-between;
            background-color: #fff;
          }
          .home-thq-nav-elm {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-top-elm {
            width: 100%;
            display: flex;
            align-items: center;
            margin-bottom: var(--dl-layout-space-threeunits);
            justify-content: space-between;
          }
          .home-thq-logo-elm {
            height: 2rem;
          }
          .home-thq-close-menu-elm {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .home-icon12 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .home-thq-links-elm2 {
            flex: 0 0 auto;
            display: flex;
            align-self: flex-start;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text16 {
            margin-bottom: var(--dl-layout-space-unit);
          }
          .home-text17 {
            margin-bottom: var(--dl-layout-space-unit);
          }
          .home-text18 {
            margin-bottom: var(--dl-layout-space-unit);
          }
          .home-text19 {
            margin-bottom: var(--dl-layout-space-unit);
          }
          .home-text20 {
            margin-bottom: var(--dl-layout-space-unit);
          }
          .home-thq-buttons-elm {
            width: 100%;
            display: flex;
            margin-top: var(--dl-layout-space-unit);
            align-items: center;
            flex-direction: row;
            justify-content: space-between;
          }
          .home-thq-login-elm {
            margin-right: var(--dl-layout-space-twounits);
          }
          .home-icon14 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
            margin-right: var(--dl-layout-space-twounits);
          }
          .home-icon16 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
            margin-right: var(--dl-layout-space-twounits);
          }
          .home-icon18 {
            width: var(--dl-layout-size-xsmall);
            height: var(--dl-layout-size-xsmall);
          }
          .home-container12 {
            display: none;
          }
          .home-container13 {
            display: contents;
          }
          .home-thq-hero-container-elm {
            width: 100%;
            max-width: 100%;
            margin-left: auto;
            margin-right: auto;
          }
          .home-thq-hero-video-elm {
            width: 100%;
            height: 1002px;
            object-fit: cover;
          }
          .home-thq-hero-overlay-elm {
            width: 100%;
            height: 1001px;
          }
          .home-image2 {
            top: 720px;
            left: 0px;
            right: 0px;
            width: 158px;
            height: 137px;
            margin: auto;
            position: absolute;
            object-fit: cover;
            border-color: var(--color-secondary);
            border-width: 1px;
            backdrop-filter: blur(10px);
          }
          .home-thq-hero-title-elm {
            box-shadow: 5px 5px 5px 5px #312f2f;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.77);
            backdrop-filter: blur(10px);
          }
          .home-thq-hero-subtitle-elm {
            fill: var(--color-on-primary);
            color: var(--color-on-primary);
            width: 100%;
            max-width: 1160px;
            opacity: 1;
            font-size: 32px;
            text-shadow: rgba(0, 0, 0, 0.77) 2px 2px 4px;
            backdrop-filter: blur(10px);
          }
          .home-text22 {
            color: var(--color-primary);
          }
          .home-thq-interface-layout-elm {
            width: 100%;
            height: auto;
            display: flex;
            justify-content: center;
            max-width: 100%;
          }
          .home-thq-sidebar-panel-elm {
            width: 286px;
            height: auto;
            min-height: 1071px;
            padding-top: 0px;
            padding-bottom: 0px;
            flex-shrink: 0;
          }
          .home-image3 {
            top: 44px;
            left: 0px;
            right: 0px;
            width: 150px;
            height: 120px;
            margin: auto;
            position: absolute;
            align-self: center;
            object-fit: cover;
          }
          .home-thq-thq-navigation-control-label-elm-elm {
            fill: var(--color-on-secondary);
            color: var(--color-on-secondary);
            opacity: 1;
            font-size: 20px;
            align-self: stretch;
            margin-top: 180px;
            text-align: center;
            line-height: 2;
            border-color: var(--color-on-surface-secondary);
            border-width: 1px;
          }
          .home-thq-sidebar-nav-elm {
            padding-top: var(--dl-layout-space-oneandhalfunits);
          }
          .home-thq-nav-item-elm10 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-icon-wrapper-elm10 {
            align-items: stretch;
            margin-left: 5px;
            justify-content: flex-start;
          }
          .home-icon20 {
            width: 30px;
            height: 30px;
            align-self: stretch;
          }
          .home-text24 {
            font-size: 20px;
          }
          .home-thq-nav-item-elm11 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-icon25 {
            align-self: stretch;
          }
          .home-thq-nav-item-elm12 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-icon29 {
            width: 30px;
            align-self: stretch;
            margin-left: 5px;
          }
          .home-thq-nav-item-elm13 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm14 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm15 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm16 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm17 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm18 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm19 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm20 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-nav-item-elm21 {
            width: 268px;
            height: 45px;
            padding-top: 0px;
            border-color: var(--color-secondary);
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-thq-main-interface-content-elm {
            flex: 0 1 1200px;
            width: 100%;
            max-width: 1200px;
            padding: 0 20px;
          }
          .home-thq-section-title-elm1 {
            font-size: 48px;
          }
          .home-thq-section-subtitle-elm10 {
            fill: var(--color-on-surface);
            color: var(--color-on-surface);
            width: 100%;
            max-width: 1160px;
            opacity: 1;
            font-size: 24px;
            line-height: 1.8;
          }
          .home-thq-section-subtitle-elm11 {
            font-size: 32px;
            line-height: 1.8;
          }
          .home-thq-section-subtitle-elm12 {
            font-size: 32px;
          }
          .home-thq-section-subtitle-elm13 {
            font-size: 32px;
          }
          .home-thq-section-subtitle-elm14 {
            font-size: 32px;
          }
          .home-thq-tile-badge-elm1 {
            fill: var(--color-primary);
            color: var(--color-primary);
          }
          .home-thq-section-subtitle-elm15 {
            font-size: 32px;
          }
          .home-thq-tile-bg-elm {
            right: -15px;
            bottom: -137px;
            background-image: url('https://images.pexels.com/photos/8566470/pexels-photo-8566470.jpeg?auto=compress&cs=tinysrgb&w=1300');
          }
          .home-thq-tile-badge-elm2 {
            fill: var(--color-primary);
            color: var(--color-primary);
          }
          .home-thq-section-subtitle-elm16 {
            font-size: 32px;
          }
          .home-thq-tile-badge-elm3 {
            fill: var(--color-primary);
            color: var(--color-primary);
          }
          .home-thq-section-subtitle-elm17 {
            font-size: 32px;
          }
          .home-thq-section-subtitle-elm18 {
            font-size: 32px;
          }
          .home-thq-section-subtitle-elm19 {
            font-size: 32px;
          }
          .home-thq-testimonial-nexus-elm {
            height: 851px;
            padding-bottom: 0px;
          }
          .home-thq-testimonial-card-elm {
            height: 100%;
          }
          .home-thq-architect-img-elm {
            width: 615px;
            height: 896px;
            padding-right: 13px;
            padding-bottom: 83px;
          }
          .home-thq-testimonial-content-elm {
            width: 662px;
            height: 900px;
            padding: 15px;
            padding-top: 0px;
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .home-text36 {
            font-size: 32px;
          }
          .home-thq-section-title-elm2 {
            width: 654px;
            height: 70px;
            font-size: 48px;
          }
          .home-thq-section-content-elm1 {
            font-size: 24px;
            margin-bottom: 57px;
          }
          .home-thq-founder-name-elm {
            font-size: 32px;
          }
          .home-thq-founder-role-elm {
            font-size: 32px;
          }
          .home-thq-kinetic-showcase-elm {
            height: 266px;
            padding-top: 0px;
            padding-bottom: 0px;
          }
          .home-thq-scrolling-track-container-elm {
            padding-bottom: 0px;
          }
          .home-thq-scrolling-track-elm {
            width: 100%;
            height: 104px;
          }
          .home-thq-husin-footer-elm {
            padding-top: var(--dl-layout-space-unit);
            padding-bottom: 0px;
          }
          .home-thq-footer-bottom-elm {
            height: 32px;
            padding-top: 0px;
            background-color: var(--color-on-secondary);
          }
          .home-text57 {
            fill: var(--color-neutral);
            color: var(--color-neutral);
            font-size: 16px;
            line-height: 2;
          }
          .home-container20 {
            display: none;
          }
          .home-container21 {
            display: contents;
          }
          .home-container22 {
            display: none;
          }
          .home-container23 {
            display: contents;
          }
          .home-container24 {
            right: 50px;
            border: 1px solid #ffffff5c;
            bottom: 30px;
            display: flex;
            z-index: 22;
            position: fixed;
            box-shadow: 5px 5px 10px 0px rgba(31, 31, 31, 0.4);
            min-height: auto;
            align-items: center;
            padding-top: 8px;
            padding-left: 12px;
            border-radius: 8px;
            padding-right: 12px;
            padding-bottom: 8px;
            backdrop-filter: blur(6px);
            background-color: rgba(41, 41, 41, 0.41);
          }
          .home-icon56 {
            width: 24px;
            margin-right: 4px;
          }
          .home-text58 {
            color: white;
            font-size: 13px;
            font-style: normal;
            font-weight: 500;
            line-height: 24px;
          }
          @media (max-width: 1200px) {
            .home-thq-thq-navigation-control-label-elm-elm {
              color: #9cadc0;
              opacity: 0.9;
              font-size: 12px;
              background-clip: text;
              webkit-background-clip: text;
            }
          }
          @media (max-width: 767px) {
            .home-thq-navbar-interactive-elm {
              padding-left: var(--dl-layout-space-twounits);
              padding-right: var(--dl-layout-space-twounits);
            }
            .home-thq-desktop-menu-elm {
              display: none;
            }
            .home-thq-burger-menu-elm {
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .home-text16 {
              margin-bottom: var(--dl-layout-space-unit);
            }
            .home-text17 {
              margin-left: 0;
              margin-bottom: var(--dl-layout-space-unit);
            }
            .home-text18 {
              margin-left: 0;
              margin-bottom: var(--dl-layout-space-unit);
            }
            .home-text19 {
              margin-left: 0;
              margin-bottom: var(--dl-layout-space-unit);
            }
            .home-text20 {
              margin-left: 0;
              margin-bottom: var(--dl-layout-space-unit);
            }
          }
          @media (max-width: 479px) {
            .home-thq-navbar-interactive-elm {
              padding: var(--dl-layout-space-unit);
            }
            .home-thq-mobile-menu-elm {
              padding: 16px;
            }
          }
        `}
      </style>
    </Layout>
  )
}

export default Home
