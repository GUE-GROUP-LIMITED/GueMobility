export default function Blog() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Latest<span className="highlight"> Insights & Innovations</span></h1>
          <h2>sharing knowledge.</h2>
          <p>At CODE-SNIPPET LIMITED, we believe in the power of knowledge sharing. Explore our blog for the latest insights and innovations in coding, cybersecurity, and technology.</p>
        </div>
      </section>

      {/* Main Blog Section */}
      <section className="section blog-section">
        <div className="container">
          <h2 className="section-title">Trends, Insights & Innovations</h2>
          <div className="row">
            <div className="col s12 m6">
              <div className="card hoverable">
                <div className="card-content">
                  <span className="card-title">How AI is Transforming Software Development</span>
                  <p>Discover how artificial intelligence is revolutionizing the way we build, test, and deploy software. From automated code reviews to intelligent bug detection, AI is making development faster and more reliable.</p>
                </div>
                <div className="card-action">
                  <a href="#">Read More</a>
                </div>
              </div>
            </div>
            <div className="col s12 m6">
              <div className="card hoverable">
                <div className="card-content">
                  <span className="card-title">Top Cybersecurity Trends in 2025</span>
                  <p>Stay ahead of the curve with the latest trends in cybersecurity. Learn about zero trust, AI-driven threat detection, and how to protect your business from emerging threats.</p>
                </div>
                <div className="card-action">
                  <a href="#">Read More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
