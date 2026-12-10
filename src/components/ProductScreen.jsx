export default function ProductScreen() {
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * 0.58;

  return (
    <div className="product-screen" aria-hidden="true">
      <div className="ps-display">
        {/* Real macOS Menu Bar */}
        <div className="ps-menubar">
          <div className="ps-menu-left">
            <svg className="ps-apple-icon" width="10" height="12" viewBox="0 0 14 17" fill="currentColor">
              <path d="M11.6 9.1c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.5 2 .9 0 1.4-.6 2.6-.6 1.2 0 1.6.6 2.6.6 1.1 0 1.8-.9 2.4-1.9.8-1.1 1.1-2.2 1.1-2.3-.1-.1-2.1-.8-2.1-3.1zM9.6 3.1c.6-.7 1-1.7.9-2.7-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z" />
            </svg>
            <span className="ps-menu-app">lidZen</span>
            <span className="ps-menu-item">File</span>
            <span className="ps-menu-item">Audio</span>
            <span className="ps-menu-item">Window</span>
          </div>

          <div className="ps-menu-right">
            <svg className="ps-status-icon" width="12" height="10" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
              <path d="M2 7a16 16 0 0 1 20 0" />
              <path d="M5.5 11a11 11 0 0 1 13 0" />
              <path d="M9 15a6 6 0 0 1 6 0" />
              <circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none" />
            </svg>
            <svg className="ps-status-icon ps-battery-icon" width="17" height="10" viewBox="0 0 24 12" fill="none">
              <rect x="1" y="1" width="19" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
              <rect x="2.8" y="2.8" width="14" height="6.4" rx="1.2" fill="currentColor" opacity="0.9" />
              <path d="M21.5 4.2v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
            </svg>
            <span className="ps-clock">
              <span className="ps-clock-day">Tue </span>9:41 AM
            </span>
          </div>
        </div>

        {/* Physical MacBook Notch integrated into top bezel */}
        <div className="ps-notch">
          <span className="ps-album-art" />
          <span className="ps-track">Midnight City</span>
          <div className="ps-wave">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>

        {/* Desktop workspace */}
        <div className="ps-desktop">
          {/* macOS Audio Routing window */}
          <div className="ps-window">
            <div className="ps-win-bar">
              <div className="ps-traffic">
                <span className="ps-dot-red" />
                <span className="ps-dot-yellow" />
                <span className="ps-dot-green" />
              </div>
              <span className="ps-win-title">Audio Routing</span>
            </div>

            <div className="ps-routes">
              <div className="ps-routes-head">
                <span className="ps-routes-label">OUTPUT ROUTING</span>
                <span className="ps-live-pill">
                  <i />
                  Live
                </span>
              </div>

              <div className="ps-routes-list">
                <div className="ps-route-row">
                  <div className="ps-route-top">
                    <span className="ps-app-wrap">
                      <span className="ps-app-badge ps-badge-chrome">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="9" stroke="#ffffff" strokeWidth="2.2" />
                          <circle cx="12" cy="12" r="3.6" fill="#ffffff" />
                        </svg>
                      </span>
                      <span className="ps-app-name">Google Chrome</span>
                    </span>
                    <span className="ps-chip">
                      <span>Bluetooth Headphones</span>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m7 15 5 5 5-5" />
                        <path d="m7 9 5-5 5 5" />
                      </svg>
                    </span>
                  </div>
                  <div className="ps-meter">
                    <i className="ps-meter-fill ps-meter-a" />
                  </div>
                </div>

                <div className="ps-route-row">
                  <div className="ps-route-top">
                    <span className="ps-app-wrap">
                      <span className="ps-app-badge ps-badge-spotify">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round">
                          <path d="M6 9.5c4-.8 8-.5 12 1" />
                          <path d="M7.5 13c3-.6 6.2-.3 9.2.8" />
                          <path d="M9 16.2c2.2-.4 4.5-.2 6.5.6" />
                        </svg>
                      </span>
                      <span className="ps-app-name">Spotify</span>
                    </span>
                    <span className="ps-chip">
                      <span>MacBook Speakers</span>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m7 15 5 5 5-5" />
                        <path d="m7 9 5-5 5 5" />
                      </svg>
                    </span>
                  </div>
                  <div className="ps-meter">
                    <i className="ps-meter-fill ps-meter-b" />
                  </div>
                </div>

                <div className="ps-route-row">
                  <div className="ps-route-top">
                    <span className="ps-app-wrap">
                      <span className="ps-app-badge ps-badge-zoom">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="#ffffff">
                          <rect x="4" y="7" width="11" height="10" rx="2.5" />
                          <path d="M16 10.2 20.5 7.5v9L16 13.8z" />
                        </svg>
                      </span>
                      <span className="ps-app-name">Zoom</span>
                    </span>
                    <span className="ps-chip">
                      <span>AirPods Pro</span>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m7 15 5 5 5-5" />
                        <path d="m7 9 5-5 5 5" />
                      </svg>
                    </span>
                  </div>
                  <div className="ps-meter">
                    <i className="ps-meter-fill ps-meter-c" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* macOS Sonoma-style Desktop Widget: CPU 42% */}
          <div className="ps-cpu-card">
            <svg className="ps-arc-svg" width="36" height="36" viewBox="0 0 36 36">
              <circle
                className="ps-arc-track"
                cx="18"
                cy="18"
                r={radius}
                fill="none"
                strokeWidth="4"
              />
              <circle
                className="ps-arc-fill"
                cx="18"
                cy="18"
                r={radius}
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                style={{ '--ps-circumference': circumference, '--ps-offset': targetOffset }}
              />
            </svg>
            <div className="ps-cpu-text">
              <span className="ps-cpu-label">CPU</span>
              <strong className="ps-cpu-val">42%</strong>
            </div>
          </div>

          {/* macOS Dock with recognizable minimal app icons */}
          <div className="ps-dock">
            <span className="ps-dock-icon ps-dock-finder">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round">
                <path d="M12 4v16" />
                <path d="M7.5 8.5v2M16.5 8.5v2" />
                <path d="M7.5 15.5c1.5 1.5 3 2 4.5 2s3-.5 4.5-2" />
              </svg>
            </span>
            <span className="ps-dock-icon ps-dock-safari">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9">
                <circle cx="12" cy="12" r="8.5" />
                <polygon points="15,9 13,13 9,15 11,11" fill="#ffffff" stroke="none" />
              </svg>
            </span>
            <span className="ps-dock-icon ps-dock-chrome">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx="12" cy="12" r="3.4" fill="#ffffff" />
              </svg>
            </span>
            <span className="ps-dock-icon ps-dock-spotify">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 9.5c4-.8 8-.5 12 1" />
                <path d="M7.5 13c3-.6 6.2-.3 9.2.8" />
                <path d="M9 16.2c2.2-.4 4.5-.2 6.5.6" />
              </svg>
            </span>
            <span className="ps-dock-sep" />
            <span className="ps-dock-icon ps-dock-lidzen">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 16h16l-2-8H6l-2 8Z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="ps-glass-sheen" />
      </div>
    </div>
  );
}
