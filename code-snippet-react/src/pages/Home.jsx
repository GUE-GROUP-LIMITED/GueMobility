import Card from "../components/Card";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: "#f6f8fa", padding: "3rem 0" }}>
                <div className="container hero-content" style={{ textAlign: "center" }}>
                    <h1>
                        Welcome to <span className="highlight">CODE-SNIPPET LIMITED</span>
                    </h1>
                    <h2>Innovating with AI, Automating with Intelligence</h2>
                    <p>
                        Driving business success with AI-powered automation, scalable software solutions, and cutting-edge DevOps and cloud engineering.
                    </p>
                    <a href="/services" className="btn btn-large explore-btn" style={{ marginTop: "1.5rem" }}>
                        <span className="material-icons" style={{ verticalAlign: "middle" }}>arrow_forward</span> Explore Our Solutions
                    </a>
                </div>
            </section>

            {/* Global Presence Section */}
            <section className="global-presence section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h3 className="center-align">Our Global Reach</h3>
                    <p>Empowering businesses worldwide with cutting-edge technology, AI-driven automation, and tailored solutions for diverse industries.</p>
                    <div className="row global-row" style={{ display: "flex", justifyContent: "space-around" }}>
                        <div style={{ flex: 1, margin: "0 1rem" }}>
                            <h5>Expansive Network</h5>
                            <p>Our team operates across multiple regions, delivering localized expertise and globally aligned strategies.</p>
                        </div>
                        <div style={{ flex: 1, margin: "0 1rem" }}>
                            <h5>AI-Driven Innovation</h5>
                            <p>We harness the power of AI, cloud, and automation to solve complex business challenges efficiently.</p>
                        </div>
                        <div style={{ flex: 1, margin: "0 1rem" }}>
                            <h5>Strategic Partnerships</h5>
                            <p>Building lasting relationships through trust, transparency, and delivering measurable business impact.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clients Section */}
            <section className="clients section" style={{ padding: "2rem 0", background: "#fff" }}>
                <div className="container">
                    <h3 className="center-align">Our Clients</h3>
                    <p>Trusted by leading organizations worldwide.</p>
                    <div className="row center-align" style={{ display: "flex", justifyContent: "center", gap: "2rem" }}>
                        <img src="/thebig.png" alt="Seed Builders Foundation" className="client-logo" style={{ maxHeight: 80 }} />
                        <img src="/ecologo.jpeg" alt="HOREMOW Europe" className="client-logo" style={{ maxHeight: 80 }} />
                        <img src="/eloheemlogo.png" alt="Eloheem Hotel and Suites" className="client-logo" style={{ maxHeight: 80 }} />
                    </div>
                </div>
            </section>

            {/* Call-to-Action Section */}
            <section className="cta section" style={{ padding: "2rem 0" }}>
                <div className="container" style={{ textAlign: "center" }}>
                    <h3>Transform Your Vision into Reality</h3>
                    <p>Collaborate with us to create innovative, scalable, and secure solutions tailored to your unique needs.</p>
                    <a href="/contact" className="btn btn-large contact-btn" style={{ marginTop: "1.5rem" }}>
                        <span className="material-icons" style={{ verticalAlign: "middle" }}>contact_mail</span> Get in Touch
                    </a>
                </div>
            </section>
        </main>
    );
}