export default function TrainingConsultancy() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>Training and Consultancy</h1>
          <p>Empowering Teams with Knowledge and Expertise</p>
        </div>
      </section>
      <section className="details section">
        <div className="row">
          <div className="col s12 m6">
            <h2>Tailored Training Programs</h2>
            <p>Our training solutions are customized to address your organization's unique needs. Whether it's cybersecurity awareness, technical skill enhancement, or software adoption, we ensure your team is equipped to excel.</p>
          </div>
          <div className="col s12 m6">
            <img src="/training-details.jpg" alt="Training" className="responsive-img" />
          </div>
        </div>
        <div className="row">
          <div className="col s12 m6">
            <img src="/consultancy.jpg" alt="Consultancy" className="responsive-img" />
          </div>
          <div className="col s12 m6">
            <h2>Expert Consultancy</h2>
            <p>Our seasoned consultants provide strategic guidance to optimize your business processes, improve security, and adopt the latest technologies effectively. We partner with you to drive measurable outcomes.</p>
          </div>
        </div>
      </section>
      <section className="cta section">
        <h3 className="center-align">Unlock Your Team's Potential</h3>
        <p className="center-align">Let us help you build the skills and strategies needed to thrive in today's competitive landscape.</p>
        <div className="center-align">
          <a href="/contact" className="btn waves-effect waves-light btn-large contact-btn" role="button">
            <span className="material-icons">contact_mail</span> Get Started Today
          </a>
        </div>
      </section>
    </main>
  );
}
