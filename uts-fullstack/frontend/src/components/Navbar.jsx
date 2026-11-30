export default function Navbar({ totalItems, onStartClick }) {
  return (
    <section className="hero-section">
      {/* Ambient Light & Silk Wave */}
      <div className="hero-wave" aria-hidden="true"></div>
      <div className="hero-glow-orb" aria-hidden="true"></div>

      {/* Navigation Bar */}
      <nav className="studio-nav">
        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#studio-manage">MANAGE</a>
          <a href="#categories">CATEGORIES</a>
          <a href="#catalog-grid">CATALOG</a>
          <a href="#footer-cta">ABOUT</a>
        </div>
        <button type="button" className="nav-pill-btn" onClick={onStartClick}>
          {totalItems} ITEMS
        </button>
      </nav>

      {/* Hero Content + 3D Crystal Butterfly */}
      <div className="hero-grid" id="home">
        <div className="hero-copy">
          <span className="eyebrow">DIGITAL CATALOG STUDIO</span>
          <h1>
            Curate with
            <br />
            purpose.
          </h1>
          <p>
            We craft digital product collections that are aesthetic, structured,
            and powered in real time by Express &amp; MongoDB Atlas.
          </p>
          <button type="button" className="btn-rose-pill" onClick={onStartClick}>
            <span>ADD A PRODUCT</span>
            <span className="arrow">→</span>
          </button>
        </div>

        {/* 3D Translucent Crystal Butterfly */}
        <div className="butterfly-stage" aria-hidden="true">
          <div className="butterfly-3d">
            <div className="butterfly-halo"></div>

            {/* Left Wings (Upper + Lower) */}
            <div className="wing-group wing-left">
              <svg viewBox="0 0 220 260" className="wing-svg">
                <defs>
                  <linearGradient id="wingGlassL" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffe4ec" stopOpacity="0.92" />
                    <stop offset="45%" stopColor="#f497b6" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#7a3b4e" stopOpacity="0.22" />
                  </linearGradient>
                  <linearGradient id="wingRimL" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#ffb3c6" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#e56b92" stopOpacity="0.4" />
                  </linearGradient>
                  <radialGradient id="wingGlowL" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#fff0f5" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#f48fb1" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Upper Left Forewing */}
                <path
                  d="M 205 128 C 185 45, 95 10, 28 32 C 4 42, 12 88, 54 118 C 98 148, 162 146, 205 134 Z"
                  fill="url(#wingGlassL)"
                  stroke="url(#wingRimL)"
                  strokeWidth="2.2"
                />
                <path
                  d="M 205 128 C 185 45, 95 10, 28 32 C 4 42, 12 88, 54 118 C 98 148, 162 146, 205 134 Z"
                  fill="url(#wingGlowL)"
                />
                {/* Delicate 3D Wing Veins */}
                <path
                  d="M 200 130 C 155 95, 95 65, 36 44 M 196 132 C 145 112, 88 96, 46 84 M 180 112 C 155 72, 125 46, 94 28"
                  fill="none"
                  stroke="#ffe5ec"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                {/* Lower Left Hindwing */}
                <path
                  d="M 205 136 C 158 145, 96 156, 72 192 C 56 216, 82 246, 118 238 C 158 228, 192 184, 205 144 Z"
                  fill="url(#wingGlassL)"
                  stroke="url(#wingRimL)"
                  strokeWidth="2"
                />
                <path
                  d="M 202 140 C 165 168, 128 196, 104 226 M 196 142 C 155 160, 118 176, 86 196"
                  fill="none"
                  stroke="#ffe5ec"
                  strokeOpacity="0.48"
                  strokeWidth="1.1"
                />
              </svg>
            </div>

            {/* Right Wings (Upper + Lower) */}
            <div className="wing-group wing-right">
              <svg viewBox="0 0 220 260" className="wing-svg">
                <defs>
                  <linearGradient id="wingGlassR" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffe4ec" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#f497b6" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#7a3b4e" stopOpacity="0.24" />
                  </linearGradient>
                  <linearGradient id="wingRimR" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="55%" stopColor="#ffb3c6" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#e56b92" stopOpacity="0.45" />
                  </linearGradient>
                  <radialGradient id="wingGlowR" cx="65%" cy="28%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#f48fb1" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Upper Right Forewing */}
                <path
                  d="M 15 128 C 35 45, 125 10, 192 32 C 216 42, 208 88, 166 118 C 122 148, 58 146, 15 134 Z"
                  fill="url(#wingGlassR)"
                  stroke="url(#wingRimR)"
                  strokeWidth="2.2"
                />
                <path
                  d="M 15 128 C 35 45, 125 10, 192 32 C 216 42, 208 88, 166 118 C 122 148, 58 146, 15 134 Z"
                  fill="url(#wingGlowR)"
                />
                {/* Delicate 3D Wing Veins */}
                <path
                  d="M 20 130 C 65 95, 125 65, 184 44 M 24 132 C 75 112, 132 96, 174 84 M 40 112 C 65 72, 95 46, 126 28"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
                {/* Lower Right Hindwing */}
                <path
                  d="M 15 136 C 62 145, 124 156, 148 192 C 164 216, 138 246, 102 238 C 62 228, 28 184, 15 144 Z"
                  fill="url(#wingGlassR)"
                  stroke="url(#wingRimR)"
                  strokeWidth="2"
                />
                <path
                  d="M 18 140 C 55 168, 92 196, 116 226 M 24 142 C 65 160, 102 176, 134 196"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.52"
                  strokeWidth="1.1"
                />
              </svg>
            </div>

            {/* 3D Glowing Body & Antennae */}
            <div className="butterfly-body">
              <div className="antenna antenna-l"></div>
              <div className="antenna antenna-r"></div>
              <div className="thorax"></div>
              <div className="abdomen"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
