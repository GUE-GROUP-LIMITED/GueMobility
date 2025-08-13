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
      {/* Professional Hero Section using Material UI */}
      <section className="hero" style={{ padding: 0, margin: 0 }}>
        <div style={{
          background: "radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)",
          color: "#fff",
          padding: "4.5rem 0 3.5rem 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -80, left: -120, width: 400, height: 400, background: "linear-gradient(135deg, #43a047 0%, #1976d2 100%)", opacity: 0.13, borderRadius: "50%", zIndex: 0, filter: "blur(8px)" }} />
          <div style={{ position: "absolute", bottom: -100, right: -100, width: 320, height: 320, background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)", opacity: 0.10, borderRadius: "50%", zIndex: 0, filter: "blur(8px)" }} />
          <div style={{ maxWidth: 900, margin: "0 auto", zIndex: 2, position: "relative" }}>
            <h1 style={{ fontSize: "2.7rem", fontWeight: 800, letterSpacing: 1.5, marginBottom: 18, textShadow: "0 2px 16px rgba(25,118,210,0.10)", lineHeight: 1.1 }}>
              Our Core Services
            </h1>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 500, marginBottom: 28, color: "#e3f2fd", letterSpacing: 0.5 }}>
              Software Development, Web Design And Intranet Development
            </h2>
            <p style={{ color: "#e3f2fd", fontSize: "1.15rem", lineHeight: 1.7, maxWidth: 700, margin: "0 auto 36px", fontWeight: 400 }}>
              We deliver robust software, beautiful and functional websites, and secure intranet solutions to help your business thrive in the digital age. Our team combines technical expertise with creative design and a focus on your business goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <section className="services section" style={{ padding: "3rem 0", background: "#f5f5f5" }}>
        <div className="container" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center" }}>
            {/* Software Development */}
            <div className="col" style={{ flex: "1 1 300px", minWidth: 300, maxWidth: 380 }}>
              <Card className="hoverable" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 4px 12px rgba(66,128,236,0.08)" }}>
                <div className="card-content">
                  <span className="material-icons" style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}>developer_mode</span>
                  <span className="card-title">Software Development</span>
                  <p>
                    We build robust, scalable, and secure software solutions tailored to your business needs. Our expertise covers web and desktop applications, enterprise systems, automation tools, and custom platforms. We use modern technologies and best practices to deliver reliable, high-performance software that drives your business forward.
                  </p>
                </div>
              </Card>
            </div>
            {/* Web Design */}
            <div className="col" style={{ flex: "1 1 300px", minWidth: 300, maxWidth: 380 }}>
              <Card className="hoverable" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 4px 12px rgba(66,128,236,0.08)" }}>
                <div className="card-content">
                  <span className="material-icons" style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}>web</span>
                  <span className="card-title">Web Design</span>
                  <p>
                    We create visually stunning, user-friendly, and responsive websites that reflect your brand and engage your audience. Our web design services include UI/UX design, landing pages, corporate sites, e-commerce, and web portals. We focus on accessibility, performance, and seamless user experience across all devices.
                  </p>
                </div>
              </Card>
            </div>
            {/* Intranet Development */}
            <div className="col" style={{ flex: "1 1 300px", minWidth: 300, maxWidth: 380 }}>
              <Card className="hoverable" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 4px 12px rgba(66,128,236,0.08)" }}>
                <div className="card-content">
                  <span className="material-icons" style={{ fontSize: 36, color: "var(--primary-color)", marginBottom: 8 }}>lan</span>
                  <span className="card-title">Intranet Development</span>
                  <p>
                    We design and implement secure, efficient intranet solutions to streamline your internal communications and workflows. Our intranet development covers document management, employee portals, collaboration tools, and custom integrations—empowering your team to work smarter and stay connected.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}