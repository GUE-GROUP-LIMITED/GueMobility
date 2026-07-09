import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <nav aria-label="Primary navigation">
        <a href="#" className="nav-brand">
          <img className="nav-logo" src="/logo.png" alt="GUE Mobility logo" />
          <div>
            <div className="nav-name">
              GUE <em>Mobility</em>
            </div>
            <div className="nav-sub">EV Solutions · Vehicle Refurbishment</div>
          </div>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#history">History</a></li>
          <li><a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Get in Touch</a>
      </nav>

      <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg"></div>
        <div className="hero-topbar"></div>
        <div className="hero-grid"></div>
        <div className="hero-inner">
          <div className="eyebrow"><span className="pulse"></span>🇳🇬 RC 9449993 · A GUE GROUP COMPANY</div>
          <h1 id="hero-title">
            Integrated Mobility
            <br />
            <em>Solutions for Nigeria.</em>
          </h1>
          <p className="hero-sub">GUE Mobility Limited provides automobile repairs, vehicle refurbishment, restoration, mechanical and electrical services, fleet management, vehicle leasing, transportation logistics, and smart mobility systems - including vehicle tracking technologies and integrated mobility solutions.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn-p">Get in Touch -&gt;</a>
            <a href="#services" className="btn-g">View Services</a>
          </div>
          <div className="pills">
            <span className="pill">⚡ EV Solutions</span>
            <span className="pill">🔧 Vehicle Refurbishment</span>
            <span className="pill">🏭 Assembly &amp; Maintenance</span>
            <span className="pill">🔩 Parts &amp; Accessories</span>
            <span className="pill">🚛 Fleet Management</span>
            <span className="pill">📡 Smart Mobility</span>
          </div>
        </div>
      </section>

      <div className="trust">
        <span>CAC Registered · RC 9449993</span>
        <span>Subsidiary of Gue Group Limited</span>
        <span>Registered 29 March 2026</span>
        <span>Tax ID: 2620725088929</span>
      </div>

      <section id="services" aria-labelledby="services-title">
        <div className="mono">// What We Do</div>
        <h2 className="sh" id="services-title">Our Services</h2>
        <p className="sp">Practical, delivery-focused services rooted in our MEMART objects - built to create real value for clients and communities across Nigeria.</p>
        <div className="svc-grid">
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#0EA5E9' }}></div>
            <div className="svc-icon">🔧</div>
            <h3 className="svc-title" style={{ color: '#0EA5E9' }}>Automobile Repairs &amp; Services</h3>
            <p className="svc-desc">Mechanical and electrical servicing, repairs, and maintenance for all vehicle types - individual and fleet.</p>
          </div>
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#1A2B5E' }}></div>
            <div className="svc-icon">🚗</div>
            <h3 className="svc-title" style={{ color: '#1A2B5E' }}>Vehicle Refurbishment</h3>
            <p className="svc-desc">Restoration, reconditioning, upgrading, and modification of vehicles to factory and custom standards.</p>
          </div>
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#0EA5E9' }}></div>
            <div className="svc-icon">🏭</div>
            <h3 className="svc-title" style={{ color: '#0EA5E9' }}>Assembly &amp; Manufacturing</h3>
            <p className="svc-desc">Design, development, assembly, and deployment of automotive and mobility systems including commercial vehicle solutions.</p>
          </div>
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#CC2020' }}></div>
            <div className="svc-icon">🔩</div>
            <h3 className="svc-title" style={{ color: '#CC2020' }}>Parts Procurement</h3>
            <p className="svc-desc">Procurement, importation, exportation, and supply of automobiles and spare parts locally and internationally.</p>
          </div>
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#1A2B5E' }}></div>
            <div className="svc-icon">🚛</div>
            <h3 className="svc-title" style={{ color: '#1A2B5E' }}>Fleet Management &amp; Leasing</h3>
            <p className="svc-desc">Fleet management, vehicle leasing and rental services, and transportation logistics solutions.</p>
          </div>
          <div className="svc-card">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#0EA5E9' }}></div>
            <div className="svc-icon">📡</div>
            <h3 className="svc-title" style={{ color: '#0EA5E9' }}>Smart Mobility Systems</h3>
            <p className="svc-desc">Vehicle tracking technologies, integrated mobility solutions, and transport infrastructure support services.</p>
          </div>
        </div>
      </section>

      <section id="about" className="alt" aria-labelledby="about-title">
        <div className="mono">// About</div>
        <h2 className="sh" id="about-title">GUE Mobility Limited</h2>
        <p className="sp">GUE Mobility Limited (RC 9449993) is a privately incorporated Nigerian company registered under the Companies and Allied Matters Act 2020, as a subsidiary of Gue Group Limited (RC 7501599). Registered on 29 March 2026 with Tax ID 2620725088929. Our objects are defined in our Memorandum of Association and cover the full range of services shown on this page.</p>
        <div className="timeline" id="history">
          <div className="tl">
            <div className="tl-year">2026</div>
            <div className="tl-body">
              <div className="tl-dot"></div>
              <div className="tl-co">GUE Mobility Limited</div>
              <div className="tl-role">RC 9449993 · MARCH 2026</div>
              <div className="tl-desc">Incorporated as a private limited company under CAMA 2020, as a subsidiary of Gue Group Limited (RC 7501599). Objects: automobile repairs, refurbishment, assembly, parts supply, fleet management, vehicle leasing, transportation logistics, and smart mobility systems.</div>
            </div>
          </div>
        </div>
      </section>

      <div className="group-strip">
        <div style={{ fontSize: '1.8rem' }}>🏛️</div>
        <div style={{ flex: 1 }}>
          <div className="group-label">// PART OF THE GROUP</div>
          <div className="group-title">A Subsidiary of Gue Group Limited</div>
          <p className="group-desc">GUE Mobility Limited operates under Gue Group Limited (RC 7501599), alongside Gue Cyber, GUE Engineering, GUE Realty, GUE Smart Farming, GUE Industrial Parks, GUE Educational, and GUE Mobility.</p>
        </div>
        <div className="group-links">
          <a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group -&gt;</a>
          <a href="https://www.guecyber.ng" target="_blank" rel="noreferrer">Gue Cyber -&gt;</a>
        </div>
      </div>

      <section id="contact" className="cta-section" aria-labelledby="contact-title">
        <div className="mono cta-mono">// Get in Touch</div>
        <h2 className="sh cta-sh" id="contact-title">Ready to Work With Us?</h2>
        <p className="sp cta-sp">Contact us to discuss your requirements - we will tell you honestly whether we are the right fit.</p>
        <div className="cta-actions">
          <a href="mailto:info@guemobility.com" className="btn-p">📧 info@guemobility.com</a>
          <a href="https://www.guegroup.com" target="_blank" rel="noreferrer" className="btn-g">Visit Gue Group -&gt;</a>
        </div>
      </section>
      </main>

      <footer>
        <div className="foot-top">
          <div className="foot-brand">
            <img className="foot-logo" src="/logo.png" alt="GUE Mobility logo" />
            <div className="foot-name">
              GUE <em>Mobility</em>
            </div>
            <div className="foot-sub">EV Solutions · Vehicle Refurbishment · Assembly &amp; Maintenance · Parts &amp; Accessories · Subsidiary of Gue Group Limited</div>
          </div>
          <div className="foot-nav">
            <h4>COMPANY</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#history">History</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="foot-nav">
            <h4>GUE GROUP</h4>
            <ul>
              <li><a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group Limited</a></li>
              <li><a href="https://www.guecyber.ng" target="_blank" rel="noreferrer">Gue Cyber Nigeria</a></li>
              <li><a href="https://www.guecyber.com" target="_blank" rel="noreferrer">Gue Cyber Belgium</a></li>
              <li><a href="https://www.guerealty.com" target="_blank" rel="noreferrer">Gue Realty</a></li>
            </ul>
          </div>
          <div className="foot-nav">
            <h4>LEGAL</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 GUE Mobility Limited · RC 9449993 · Tax ID: 2620725088929 · Subsidiary of Gue Group Limited (RC 7501599) · Nigeria</span>
          <span><a href="mailto:info@guemobility.com" className="foot-mail">info@guemobility.com</a></span>
        </div>
      </footer>
      <Analytics />
    </>
  );
}

export default App;
