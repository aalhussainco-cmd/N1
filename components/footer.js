import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Footer = (props) => {
  return (
    <>
      <div className="footer-container1">
        <footer className="footer-root">
          <div className="footer-container">
            <div className="footer-grid">
              <div className="footer-brand-col footer-column">
                <div className="footer-logo-wrap">
                  <div className="footer-logo-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M12 8v8m-4-4h8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <span className="footer-brand-name">HUSIN</span>
                </div>
                <p className="footer-tagline">
                  Hyper Unified Spacetime Integration Nexus. The ultimate AI
                  environment for work, learning, and discovery.
                </p>
                <div className="footer-socials">
                  <a href="#">
                    <div aria-label="Discord" className="footer-social-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M10.268 21a2 2 0 0 0 3.464 0M15 8h6m-3-3v6m2.002 3.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a href="#">
                    <div
                      aria-label="X (Twitter)"
                      className="footer-social-link"
                    >
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 7v6m-8 6.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20M9 10h6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a href="#">
                    <div aria-label="Github" className="footer-social-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle r="10" cx="12" cy="12"></circle>
                          <circle r="1" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
              <div className="footer-column footer-nav-col">
                <h2 className="footer-col-title section-subtitle">
                  Nexus Modules
                </h2>
                <nav className="footer-nav-list">
                  <a href="#">
                    <div className="footer-nav-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>AI Workspace</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-nav-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Learning Nexus</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-nav-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>E-Shop Portal</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-nav-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Global News</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-nav-link">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Flash Offers</span>
                    </div>
                  </a>
                </nav>
              </div>
              <div className="footer-cta-col footer-column">
                <h2 className="footer-col-title section-subtitle">
                  Hyper-Sync
                </h2>
                <p className="footer-cta-text">
                  Join the HUSIN network for latest updates on spacetime
                  integration and AI advancements.
                </p>
                <form
                  action="/subscribe"
                  method="POST"
                  data-form-id="56c2263d-a9d2-4d3a-8544-ca3b9741ba00"
                  className="footer-form"
                >
                  <div className="footer-input-group">
                    <input
                      type="email"
                      id="thq_nexus_sync_suMX"
                      name="nexus_sync"
                      required="true"
                      placeholder="Enter Neural ID (Email)"
                      data-form-field-id="thq_nexus_sync_suMX"
                      className="footer-input"
                    />
                    <button
                      id="thq_button_G_kq"
                      name="button"
                      type="submit"
                      aria-label="Subscribe"
                      data-form-field-id="thq_button_G_kq"
                      className="footer-submit-btn"
                    >
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 12h14m-7-7l7 7l-7 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </form>
                <div className="footer-status">
                  <div className="footer-status-indicator"></div>
                  <span className="footer-status-text">
                    System Status: Synchronized
                  </span>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="footer-legal">
                <p className="footer-copyright">
                  &amp;copy; 2026 HUSIN. All dimensions reserved.
                </p>
                <div className="footer-legal-links">
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Privacy Protocol</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Service Terms</span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="footer-legal-link">
                      <span>Nexus Ethics</span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="footer-scroll-top">
                <button id="footerScrollBtn" className="footer-top-btn">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="footer-icon32"
                  >
                    <path
                      d="M5 12h14m-7-7l7 7l-7 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </footer>
        <div className="footer-container2">
          <div className="footer-container3">
            <Script
              html={`<style>
        @keyframes pulse-status {0% {opacity: 1;}
50% {opacity: 0.4;}
100% {opacity: 1;}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="footer-container4">
          <div className="footer-container5">
            <Script
              html={`<script defer data-name="footer-logic">
(function(){
  const scrollBtn = document.getElementById("footerScrollBtn")

  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  const footerForm = document.querySelector(".footer-form")
  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      const input = footerForm.querySelector(".footer-input")
      if (input && input.value) {
        const btn = footerForm.querySelector(".footer-submit-btn")
        const originalContent = btn.innerHTML

        btn.innerHTML = '<span style="font-size: 10px">SYNCING...</span>'
        btn.disabled = true

        setTimeout(() => {
          btn.innerHTML = "SYNCED"
          btn.style.backgroundColor = "#2ecc71"
          input.value = ""

          setTimeout(() => {
            btn.innerHTML = originalContent
            btn.style.backgroundColor = ""
            btn.disabled = false
          }, 3000)
        }, 1500)
      }
    })
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .footer-container1 {
            display: contents;
          }
          .footer-icon32 {
            transform: rotate(-90deg);
          }
          .footer-container2 {
            display: none;
          }
          .footer-container3 {
            display: contents;
          }
          .footer-container4 {
            display: none;
          }
          .footer-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Footer
