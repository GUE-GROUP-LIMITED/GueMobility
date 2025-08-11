export default function ProjectManagement() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>Project Management</h1>
          <p>Efficient Solutions for Seamless Execution</p>
        </div>
      </section>
      <section className="details section">
        <div className="row">
          <div className="col s12 m6">
            <h2>Streamlined Processes</h2>
            <p>Our project management services ensure that your initiatives are executed on time, within scope, and on budget. With a focus on communication, planning, and execution, we deliver excellence at every stage.</p>
          </div>
          <div className="col s12 m6">
            <img src="/project-details.jpg" alt="Project Management" className="responsive-img" />
          </div>
        </div>
        <div className="row">
          <div className="col s12 m6">
            <img src="/agile-management.jpg" alt="Agile Management" className="responsive-img" />
          </div>
          <div className="col s12 m6">
            <h2>Agile and Adaptive</h2>
            <p>We adopt agile methodologies to adapt to changing requirements and deliver iterative results. Our approach ensures flexibility and fosters collaboration to meet your evolving needs effectively.</p>
          </div>
        </div>
      </section>
      <section className="cta section">
        <h3 className="center-align">Achieve Your Project Goals</h3>
        <p className="center-align">Collaborate with us for project management solutions that drive success.</p>
        <div className="center-align">
          <a href="/contact" className="btn waves-effect waves-light btn-large contact-btn" role="button">
            <span className="material-icons">contact_mail</span> Let's Talk Projects
          </a>
        </div>
      </section>
    </main>
  );
}
