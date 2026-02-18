import React from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  return (
    <>
      <div className={`navigation-container1 ${props.rootClassName} `}>
        <nav
          id="navigation-root"
          className="navigation-thq-navigation-sidebar-elm navigation-sidebar"
        >
          <div className="navigation-header-mobile">
            <Link href="/">
              <a>
                <div className="navigation-logo-container">
                  <div className="navigation-logo-icon">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                  </div>
                  <span className="navigation-brand-name">HUSIN</span>
                </div>
              </a>
            </Link>
            <button
              id="mobile-toggle"
              aria-label="Toggle Navigation"
              aria-expanded="false"
              className="navigation-mobile-toggle"
            >
              <div className="navigation-thq-navigation-hamburger-elm">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
          <div
            id="nav-overlay"
            className="navigation-thq-navigation-overlay-elm navigation-overlay"
          >
            <div className="navigation-thq-navigation-sidebar-content-elm navigation-sidebar-content">
              <div className="navigation-top-branding">
                <Link href="/">
                  <a>
                    <div className="navigation-thq-navigation-logo-container-elm2 navigation-logo-container">
                      <img
                        alt={props.imageAlt1}
                        src={props.imageSrc1}
                        className="navigation-image"
                      />
                    </div>
                  </a>
                </Link>
              </div>
              <div className="navigation-thq-navigation-menu-wrapper-elm navigation-menu-wrapper">
                <ul className="navigation-menu-list">
                  <li className="navigation-menu-item">
                    <Link href="/muslim-community">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <rect
                                  x="3"
                                  y="3"
                                  rx="1"
                                  width="7"
                                  height="9"
                                ></rect>
                                <rect
                                  x="14"
                                  y="3"
                                  rx="1"
                                  width="7"
                                  height="5"
                                ></rect>
                                <rect
                                  x="14"
                                  y="12"
                                  rx="1"
                                  width="7"
                                  height="9"
                                ></rect>
                                <rect
                                  x="3"
                                  y="16"
                                  rx="1"
                                  width="7"
                                  height="5"
                                ></rect>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Muslim Community
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/innovative-solutions">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"></path>
                                <rect
                                  x="4"
                                  y="4"
                                  rx="2"
                                  width="16"
                                  height="16"
                                ></rect>
                                <rect
                                  x="8"
                                  y="8"
                                  rx="1"
                                  width="8"
                                  height="8"
                                ></rect>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Innovative Solutions
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/ai-digital-spacetime">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M14 21v-3a2 2 0 0 0-4 0v3m8-16v16M4 6l7.106-3.79a2 2 0 0 1 1.788 0L20 6"></path>
                                <path d="m6 11l-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11M6 5v16"></path>
                                <circle r="2" cx="12" cy="9"></circle>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            AI Digital Spacetime
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/movies-tv-shows">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
                            <svg
                              width="24"
                              xmlns="http://www.w3.org/2000/svg"
                              height="24"
                              viewBox="0 0 24 24"
                            >
                              <path
                                d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Movies &amp; TV. Shows
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item"></li>
                  <li className="navigation-menu-item">
                    <Link href="/global-marketplace">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="m21 21l-4.34-4.34"></path>
                                <circle r="8" cx="11" cy="11"></circle>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Global E-Marketplace
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/educational-cloud">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"></path>
                                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"></path>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Educational Cloud
                          </span>
                        </div>
                      </a>
                    </Link>
                    <Link href="/global-news">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
                            <svg
                              width="24"
                              xmlns="http://www.w3.org/2000/svg"
                              height="24"
                              viewBox="0 0 24 24"
                            >
                              <path
                                d="M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1-4 0V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a3 3 0 0 0 3 3h11M8 8h4m-4 4h4m-4 4h4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Global Breaking News
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/crypto-marketplace">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M16 10a4 4 0 0 1-8 0M3.103 6.034h17.794"></path>
                                <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Crypto Marketplace
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/flash-offers">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
                            <svg
                              width="24"
                              xmlns="http://www.w3.org/2000/svg"
                              height="24"
                              viewBox="0 0 24 24"
                            >
                              <path
                                d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Flash Offers
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/settings">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                                <circle r="3" cx="12" cy="12"></circle>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">Settings</span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/spacetime-scan">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"></path>
                                <circle r="3" cx="12" cy="12"></circle>
                                <path d="m16 16l-1.9-1.9"></path>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Spacetime Scan
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                  <li className="navigation-menu-item">
                    <Link href="/integration-hub">
                      <a>
                        <div className="navigation-menu-link">
                          <div className="navigation-link-icon">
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
                                <rect
                                  x="3"
                                  y="3"
                                  rx="2"
                                  width="18"
                                  height="18"
                                ></rect>
                                <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21"></path>
                              </g>
                            </svg>
                          </div>
                          <span className="navigation-link-text">
                            Integration Hub
                          </span>
                        </div>
                      </a>
                    </Link>
                  </li>
                </ul>
              </div>
              <button className="navigation-thq-btn-elm btn-sm btn btn-primary navigation-cta">
                Request Private Demo
              </button>
            </div>
          </div>
        </nav>
        <div className="navigation-container2">
          <div className="navigation-container3">
            <Script
              html={`<script defer data-name="navigation-logic">
(function(){
  const sidebar = document.getElementById("navigation-root")
  const toggleBtn = document.getElementById("mobile-toggle")
  const overlay = document.getElementById("nav-overlay")

  toggleBtn.addEventListener("click", () => {
    const isActive = sidebar.classList.toggle("is-active")
    toggleBtn.classList.toggle("is-active")
    toggleBtn.setAttribute("aria-expanded", isActive)

    if (isActive) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  })

  const menuLinks = document.querySelectorAll(".navigation-menu-link")
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 767) {
        sidebar.classList.remove("is-active")
        toggleBtn.classList.remove("is-active")
        toggleBtn.setAttribute("aria-expanded", "false")
        document.body.style.overflow = ""
      }
    })
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) {
      sidebar.classList.remove("is-active")
      toggleBtn.classList.remove("is-active")
      toggleBtn.setAttribute("aria-expanded", "false")
      document.body.style.overflow = ""
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
            margin-top: 50px;
          }
          .navigation-thq-navigation-sidebar-elm {
            top: 0px;
            width: 431px;
            height: 953px;
            background: #252424;
          }
          .navigation-thq-navigation-hamburger-elm {
            width: 24px;
            height: 18px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
          .navigation-thq-navigation-overlay-elm {
            width: 100%;
            height: 533px;
            background-color: #252424;
          }
          .navigation-thq-navigation-sidebar-content-elm {
            width: 100%;
            height: 981px;
            padding-top: 0px;
            padding-left: 0px;
            margin-bottom: 37px;
            padding-right: 5px;
            padding-bottom: 0px;
            background-color: #252424;
          }
          .navigation-thq-navigation-logo-container-elm2 {
            margin-top: 5px;
            align-items: center;
            justify-content: center;
          }
          .navigation-image {
            width: 147px;
            height: 123px;
            margin-top: 20px;
            object-fit: cover;
            margin-right: var(--dl-layout-space-oneandhalfunits);
          }
          .navigation-thq-navigation-menu-wrapper-elm {
            width: 100%;
            height: 736px;
          }
          .navigation-thq-btn-elm {
            width: 196px;
            height: 44px;
            align-self: center;
            transition: 0.3s;
            padding-top: 12px;
            border-color: var(--color-on-secondary);
            background-color: rgba(200, 164, 109, 0.86);
            border-top-left-radius: var(--dl-layout-radius-radius2);
            border-top-right-radius: var(--dl-layout-radius-radius2);
            border-bottom-left-radius: var(--dl-layout-radius-radius2);
            border-bottom-right-radius: var(--dl-layout-radius-radius2);
          }

          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

Navigation.defaultProps = {
  rootClassName: '',
  imageSrc1: '/main%20logo-200h.png',
  imageAlt1: 'image',
}

Navigation.propTypes = {
  rootClassName: PropTypes.string,
  imageSrc1: PropTypes.string,
  imageAlt1: PropTypes.string,
}

export default Navigation
