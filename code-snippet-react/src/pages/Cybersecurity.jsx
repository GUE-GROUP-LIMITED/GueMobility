export default function Cybersecurity() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>Cybersecurity Solutions</h1>
          <p>Protecting Your Digital Frontier with Advanced Security Solutions</p>
        </div>
      </section>
      <section className="details section">
        <div className="row">
          <div className="col s12 m6">
            <h2>Comprehensive Security Strategies</h2>
            <p>Our cybersecurity solutions are designed to safeguard your business from evolving digital threats. From threat detection and incident response to compliance management, we ensure your operations remain secure.</p>
          </div>
          <div className="col s12 m6">
            <img src="/cybersecurity-details.jpg" alt="Cybersecurity" className="responsive-img" />
          </div>
        </div>
        <div className="row">
          <div className="col s12 m6">
            <img src="/security-audit.jpg" alt="Security Audit" className="responsive-img" />
          </div>
          <div className="col s12 m6">
            <h2>Proactive Threat Management</h2>
            <p>Our team monitors and mitigates risks before they impact your business. We provide 24/7 support, leveraging the latest tools and expertise to protect your critical assets.</p>
          </div>
        </div>
      </section>
      <section className="cta section">
        <h3 className="center-align">Ready to Fortify Your Business?</h3>
        <p className="center-align">Partner with us for end-to-end cybersecurity solutions tailored to your needs.</p>
        <div className="center-align">
          <a href="/contact" className="btn waves-effect waves-light btn-large contact-btn" role="button">
            <span className="material-icons">contact_mail</span> Contact Us Today
          </a>
        </div>
      </section>
    </main>
  );
}
