import Card from "../components/Card";
import ClientCard from "../components/ClientCard";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{
                background: "radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)",
                color: "#fff",
                padding: "6rem 0 5rem 0",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                minHeight: 420
            }}>
                {/* Abstract tech-inspired shapes */}
                <div style={{
                    position: "absolute",
                    top: -80,
                    left: -120,
                    width: 400,
                    height: 400,
                    background: "linear-gradient(135deg, #43a047 0%, #1976d2 100%)",
                    opacity: 0.13,
                    borderRadius: "50%",
                    zIndex: 0,
                    filter: "blur(8px)"
                }} />
                <div style={{
                    position: "absolute",
                    bottom: -100,
                    right: -100,
                    width: 320,
                    height: 320,
                    background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)",
                    opacity: 0.10,
                    borderRadius: "50%",
                    zIndex: 0,
                    filter: "blur(8px)"
                }} />
                <div className="container hero-content" style={{ maxWidth: 900, margin: "0 auto", zIndex: 2, position: "relative" }}>
                    <h1 style={{
                        fontSize: "3.2rem",
                        fontWeight: 800,
                        letterSpacing: 1.5,
                        marginBottom: 18,
                        textShadow: "0 2px 16px rgba(25,118,210,0.10)",
                        lineHeight: 1.1
                    }}>
                        <span style={{ color: "#90caf9" }}>CODE-SNIPPET</span> <span style={{ color: "#43a047" }}>LIMITED</span>
                    </h1>
                    <h2 style={{
                        fontSize: "1.7rem",
                        fontWeight: 500,
                        marginBottom: 28,
                        color: "#e3f2fd",
                        letterSpacing: 0.5
                    }}>
                        Software Development & AI-Powered Solutions
                    </h2>
                    <p style={{
                        color: "#e3f2fd",
                        fontSize: "1.18rem",
                        lineHeight: 1.7,
                        maxWidth: 650,
                        margin: "0 auto 36px",
                        fontWeight: 400
                    }}>
                        We help businesses thrive with scalable software, automation, and secure cloud engineering. Our nature of business is <b>Software Development, Web Design And Intranet Development</b>. Partner with us to accelerate your digital transformation.
                    </p>
                    <Button
                        component={Link}
                        to="/services"
                        variant="contained"
                        size="large"
                        sx={{
                            mt: 2,
                            fontWeight: 700,
                            fontSize: "1.18rem",
                            background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                            color: "#fff",
                            borderRadius: 2,
                            boxShadow: "0 2px 12px rgba(25,118,210,0.10)",
                            px: 5,
                            py: 2,
                            letterSpacing: 1.2,
                            textTransform: "none",
                            '&:hover': {
                                background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                            }
                        }}
                        endIcon={<span className="material-icons">arrow_forward</span>}
                    >
                        Explore Our Solutions
                    </Button>
                </div>
            </section>

            {/* Global Presence Section */}
                        <section className="clients section" style={{
                            padding: "3rem 0 1.5rem 0",
                            background: "linear-gradient(120deg, #232526 0%, #414345 100%)",
                            color: "#fff",
                            position: "relative"
                        }}>
                            <div className="container" style={{ maxWidth: 1200, margin: "0 auto" }}>
                                <h3 style={{ textAlign: "center", color: "#fff", fontWeight: 700, fontSize: "2.2rem", marginBottom: 12, letterSpacing: 1 }}>Our Clients</h3>
                                <p style={{ textAlign: "center", color: "#b0bec5", fontSize: "1.1rem", marginBottom: 32, fontWeight: 500 }}>Trusted by leading organizations worldwide.</p>
                                <div className="client-grid" style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center" }}>
                                    {[
                                        {
                                            name: "Eloheem Suites",
                                            url: "https://eloheemsuites.com",
                                            status: "ACTIVE",
                                            description: "Luxury hotel in Kwali, Abuja. Experience comfort, creativity, and perfection."
                                        },
                                        {
                                            name: "Eloheem Suites Jalingo",
                                            url: "https://eloheemsuites.com.ng",
                                            status: "ACTIVE",
                                            description: "Sister hotel to Eloheem Suites Abuja, located in Jalingo. Same brand, same excellence. (Site currently unavailable for preview)"
                                        },
                                        {
                                            name: "Aloter",
                                            url: "https://aloter.com.ng/",
                                            status: "ACTIVE",
                                            description: "Modern e-commerce platform for a seamless online shopping experience."
                                        },
                                        {
                                            name: "THE B-I-G Spa",
                                            url: "https://thebig.com.ng",
                                            status: "ACTIVE",
                                            description: "Abuja’s premier spa for massages, facials, and holistic wellness."
                                        },
                                        {
                                            name: "PBC Youth Transformation Foundation",
                                            url: "https://youthtransformation.org",
                                            status: "ACTIVE",
                                            description: "Empowering youth in Nigeria through education, skills, and community projects."
                                        },
                                        {
                                            name: "Brains Estate Agency",
                                            url: "https://brainsestate.com",
                                            status: "ACTIVE",
                                            description: "Nigeria’s trusted real estate partner for affordable housing and secure investments."
                                        },
                                        {
                                            name: "Eyah Hotel & Suites Makurdi",
                                            url: "https://eyahshotel.com/",
                                            status: "ACTIVE",
                                            description: "Makurdi’s top hotel for luxury rooms, event halls, gym, and fine dining."
                                        }
                                    ].map((client, idx) => (
                                        <ClientCard key={client.name + idx} {...client} />
                                    ))}
                                </div>
                                {/* Get in Touch Button below client cards */}
                                <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
                                    <Button
                                        component={Link}
                                        to="/contact"
                                        variant="contained"
                                        size="large"
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: "1.1rem",
                                            background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                                            color: "#fff",
                                            borderRadius: 2,
                                            boxShadow: "0 2px 12px rgba(25,118,210,0.10)",
                                            px: 4,
                                            py: 1.5,
                                            letterSpacing: 1.1,
                                            textTransform: "none",
                                            '&:hover': {
                                                background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                                            }
                                        }}
                                        endIcon={<span className="material-icons">contact_mail</span>}
                                    >
                                        Get in Touch
                                    </Button>
                                </div>
                            </div>
                        </section>
        </main>
    );
}