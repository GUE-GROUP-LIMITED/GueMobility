import Card from "../components/Card";
import { Link } from "react-router-dom";

const serviceLinkStyle = {
  color: "var(--primary-color)",
  fontWeight: 600,
  textTransform: "uppercase",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: "1rem",
  transition: "color 0.3s",
};

export default function Services() {
  return (
    <main>
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          background: "linear-gradient(135deg, var(--primary-color) 60%, var(--accent-color))",
          color: "#fff",
          padding: "4rem 0 3rem 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="container hero-content" style={{ maxWidth: 900, margin: "0 auto", zIndex: 1 }}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            Our <span style={{ color: "var(--secondary-color)" }}>Global Services</span>
          </h1>
          <h2 style={{ fontSize: "1.7rem", fontWeight: 400, marginBottom: 24 }}>
            Delivering cutting-edge solutions across industries worldwide, with a focus on security, innovation, and growth.
          </h2>
          <p
            style={{ color: "#fff", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 700, margin: "0 auto 0" }}
          >
            With a presence spanning multiple continents, CODE-SNIPPET LIMITED provides tailored services to help businesses thrive in an ever-evolving digital landscape.
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(41,40,63,0.3)",
            zIndex: 0,
          }}
        />
      </section>

      {/* Services Cards Section */}
      <section className="services section" style={{ padding: "3rem 0", background: "#f5f5f5" }}>
        <div className="container" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center" }}>
            {/* Service Card 1 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    developer_mode
                  </span>
                  <span className="card-title">Software Development</span>
                  <p>
                    We design and develop custom software solutions tailored to your business needs. From enterprise-grade applications to modular platforms, we ensure scalability, reliability, and innovation.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/custom-software" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
            {/* Service Card 2 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    smart_toy
                  </span>
                  <span className="card-title">AI-Powered Automation</span>
                  <p>
                    Leverage the power of artificial intelligence to automate repetitive tasks, optimize workflows, and enhance decision-making. Our AI solutions drive efficiency and innovation across industries.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/digital-marketing" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
            {/* Service Card 3 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    cloud_queue
                  </span>
                  <span className="card-title">SaaS & Open-Source Solutions</span>
                  <p>
                    We build scalable Software-as-a-Service (SaaS) platforms and open-source solutions that empower businesses to innovate, collaborate, and grow in a cost-effective manner.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/project-management" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
            {/* Service Card 4 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    cloud_done
                  </span>
                  <span className="card-title">DevOps & Cloud Engineering</span>
                  <p>
                    Streamline your development and operations with our DevOps expertise. We provide end-to-end cloud engineering solutions, ensuring seamless deployment, scalability, and security.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/hosting-maintenance" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
            {/* Service Card 5 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    security
                  </span>
                  <span className="card-title">Cybersecurity</span>
                  <p>
                    Protect your digital assets with our comprehensive cybersecurity services. We offer risk assessments, penetration testing, and ongoing monitoring to keep your business secure.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/cybersecurity" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
            {/* Service Card 6 */}
            <div className="col" style={{ flex: "1 1 260px", minWidth: 260, maxWidth: 340 }}>
              <Card
                className="hoverable"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 12px rgba(66,128,236,0.08)",
                }}
              >
                <div className="card-content">
                  <span
                    className="material-icons"
                    style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}
                  >
                    school
                  </span>
                  <span className="card-title">Training & Consultancy</span>
                  <p>
                    Empower your team with expert-led training and consultancy services. We provide hands-on workshops and strategic guidance to help you stay ahead in the digital era.
                  </p>
                </div>
                <div className="card-action">
                  <Link to="/training-consultancy" style={serviceLinkStyle}>
                    Learn More <i className="material-icons right" style={{ fontSize: 18 }}>arrow_forward</i>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}