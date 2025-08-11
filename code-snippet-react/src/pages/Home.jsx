import Card from "../components/Card";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{
                background: "linear-gradient(135deg, var(--primary-color) 60%, var(--accent-color))",
                color: "#fff",
                padding: "5rem 0 4rem 0",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
            }}>
                <div className="container hero-content" style={{ maxWidth: 900, margin: "0 auto", zIndex: 1 }}>
                    <h1 style={{ fontSize: "3.5rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 16 }}>
                        Welcome to <span style={{ color: "var(--secondary-color)" }}>CODE-SNIPPET LIMITED</span>
                    </h1>
                    <h2 style={{ fontSize: "2rem", fontWeight: 400, marginBottom: 32 }}>
                        Innovating with AI, Automating with Intelligence
                    </h2>
                    <p style={{ color: "#fff", fontSize: "1.3rem", lineHeight: 1.7, maxWidth: 700, margin: "0 auto 32px" }}>
                        Driving business success with AI-powered automation, scalable software solutions, and cutting-edge DevOps and cloud engineering.
                    </p>
                    <a href="/services" className="btn btn-large explore-btn" style={{ marginTop: 24, fontWeight: 600, fontSize: "1.2rem" }}>
                        <span className="material-icons" style={{ verticalAlign: "middle", marginRight: 8 }}>arrow_forward</span> Explore Our Solutions
                    </a>
                </div>
                {/* Overlay for depth */}
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(41,40,63,0.3)",
                    zIndex: 0
                }} />
            </section>

            {/* Global Presence Section */}
            <section className="global-presence section" style={{ padding: "3rem 0", background: "#f5f5f5" }}>
                <div className="container" style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <h3 style={{ textAlign: "center", color: "var(--primary-color)", fontWeight: 700, fontSize: "2.2rem", marginBottom: 12 }}>Our Global Reach</h3>
                    <p style={{ textAlign: "center", color: "#555", fontSize: "1.1rem", marginBottom: 32 }}>
                        Empowering businesses worldwide with cutting-edge technology, AI-driven automation, and tailored solutions for diverse industries.
                    </p>
                    <div className="row global-row" style={{ display: "flex", justifyContent: "space-between", gap: 32 }}>
                        <div style={{ flex: 1, minWidth: 220, background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px rgba(66,128,236,0.07)", padding: 32, margin: 8 }}>
                            <h5 style={{ color: "var(--accent-color)", fontWeight: 600, fontSize: "1.2rem", marginBottom: 8 }}>Expansive Network</h5>
                            <p style={{ color: "#333", fontSize: "1rem" }}>Our team operates across multiple regions, delivering localized expertise and globally aligned strategies.</p>
                        </div>
                        <div style={{ flex: 1, minWidth: 220, background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px rgba(66,128,236,0.07)", padding: 32, margin: 8 }}>
                            <h5 style={{ color: "var(--accent-color)", fontWeight: 600, fontSize: "1.2rem", marginBottom: 8 }}>AI-Driven Innovation</h5>
                            <p style={{ color: "#333", fontSize: "1rem" }}>We harness the power of AI, cloud, and automation to solve complex business challenges efficiently.</p>
                        </div>
                        <div style={{ flex: 1, minWidth: 220, background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px rgba(66,128,236,0.07)", padding: 32, margin: 8 }}>
                            <h5 style={{ color: "var(--accent-color)", fontWeight: 600, fontSize: "1.2rem", marginBottom: 8 }}>Strategic Partnerships</h5>
                            <p style={{ color: "#333", fontSize: "1rem" }}>Building lasting relationships through trust, transparency, and delivering measurable business impact.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clients Section */}
            <section className="clients section" style={{ padding: "3rem 0", background: "#fff" }}>
                <div className="container" style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <h3 style={{ textAlign: "center", color: "var(--primary-color)", fontWeight: 700, fontSize: "2.2rem", marginBottom: 12 }}>Our Clients</h3>
                    <p style={{ textAlign: "center", color: "#555", fontSize: "1.1rem", marginBottom: 32 }}>Trusted by leading organizations worldwide.</p>
                    <div className="row center-align" style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
                        <img src="/thebig.png" alt="Seed Builders Foundation" className="client-logo" style={{ maxHeight: 80, filter: "grayscale(100%)", transition: "filter 0.3s" }} />
                        <img src="/ecologo.jpeg" alt="HOREMOW Europe" className="client-logo" style={{ maxHeight: 80, filter: "grayscale(100%)", transition: "filter 0.3s" }} />
                        <img src="/eloheemlogo.png" alt="Eloheem Hotel and Suites" className="client-logo" style={{ maxHeight: 80, filter: "grayscale(100%)", transition: "filter 0.3s" }} />
                    </div>
                </div>
            </section>

            {/* Call-to-Action Section */}
            <section className="cta section" style={{ padding: "3rem 0", background: "linear-gradient(135deg, var(--primary-color), var(--accent-color))", color: "#fff" }}>
                <div className="container" style={{ textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
                    <h3 style={{ fontWeight: 700, fontSize: "2rem", marginBottom: 16 }}>Transform Your Vision into Reality</h3>
                    <p style={{ fontSize: "1.2rem", marginBottom: 32 }}>
                        Collaborate with us to create innovative, scalable, and secure solutions tailored to your unique needs.
                    </p>
                    <a href="/contact" className="btn btn-large contact-btn" style={{ marginTop: 12, fontWeight: 600, fontSize: "1.1rem" }}>
                        <span className="material-icons" style={{ verticalAlign: "middle", marginRight: 8 }}>contact_mail</span> Get in Touch
                    </a>
                </div>
            </section>
        </main>
    );
}