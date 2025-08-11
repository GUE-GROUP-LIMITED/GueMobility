import { Link } from "react-router-dom";

export default function About() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1>About CODE-SNIPPET LIMITED</h1>
                    <h2>Innovating with Code, Securing with Intelligence</h2>
                    <p>At CODE-SNIPPET LIMITED, we are dedicated to pushing the boundaries of technology and cybersecurity. Our mission is to provide cutting-edge solutions that empower businesses and protect their digital infrastructure. Explore our journey, vision, and commitment to shaping the digital future.</p>
                    <div style={{ marginTop: 32, background: "#f5f5f5", borderRadius: 8, padding: 24, color: "#29283f", boxShadow: "0 2px 8px rgba(66,128,236,0.04)" }}>
                        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Company Details</h3>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: 16 }}>
                            <li><strong>Company Name:</strong> CODE-SNIPPET LIMITED</li>
                            <li><strong>RC Number:</strong> 8342226</li>
                            <li><strong>Date of Registration:</strong> Mar 17, 2025</li>
                            <li><strong>Company Type:</strong> PRIVATE COMPANY LIMITED BY SHARES</li>
                            <li><strong>Registered Address:</strong> ALOHO IDYO HOUSE, TSE IDYO, TARKA LOCAL GOVERNMENT, BENUE STATE, NIGERIA</li>
                            <li><strong>Principal Business Activity:</strong> SOFTWARE DEVELOPMENT, AI-POWERED AUTOMATION, SAAS AND OPEN-SOURCE SOLUTIONS, DEVOPS AND CLOUD ENGINEERING, AND IT TRAINING</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about section">
                <div className="container">
                    <div className="row">
                        {/* Image and Company Info Block */}
                        <div className="col s12 m6">
                            <div className="card hoverable">
                                <div className="card-image">
                                    <img src="/logo.png" alt="About Us" className="responsive-img" />
                                </div>
                                <div className="card-content">
                                    <h2 className="header">Who We Are</h2>
                                    <h3>About CODE-SNIPPET LIMITED</h3>
                                    <p className="flow-text">Founded in 2020, CODE-SNIPPET LIMITED has quickly earned a reputation for delivering cutting-edge software solutions and robust cybersecurity expertise. With a strong commitment to innovation, security, and excellence, we have helped businesses across the globe embrace technology with confidence.</p>
                                    <p>We specialize in AI-powered automation, software development, SaaS, open-source solutions, DevOps, and cloud engineering. Our mission is to provide businesses with cutting-edge technology to optimize operations and drive innovation.</p>
                                </div>
                            </div>
                        </div>

                        {/* Mission, Vision & Milestones Block */}
                        <div className="col s12 m6">
                            <div className="card hoverable">
                                <div className="card-content">
                                    <h3>Our Mission</h3>
                                    <p>To empower businesses with innovative, scalable technology solutions and ensure their digital security through comprehensive cybersecurity strategies. We work hand-in-hand with clients to ensure their digital infrastructure is secure, resilient, and future-proof.</p>

                                    <h3>Our Vision</h3>
                                    <p>To be recognized as a global leader in software and cybersecurity, driving technological advancement while fostering a secure, interconnected world.</p>

                                    <h3>Milestones</h3>
                                    <ul className="collection">
                                        <li className="collection-item">🔹 Established in 2020 – A strong foundation in technology and cybersecurity.</li>
                                        <li className="collection-item">🔹 Global Reach – Serving clients across diverse industries worldwide.</li>
                                        <li className="collection-item">🔹 Industry Recognition – Consistently recognized for excellence in software solutions and cybersecurity.</li>
                                        <li className="collection-item">🔹 Training Excellence – Delivering cutting-edge training programs to empower organizations to secure their digital assets.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call-to-Action Section */}
            <section className="cta section" style={{ padding: "2rem 0" }}>
                <div className="container" style={{ textAlign: "center" }}>
                    <h2>Join Us in Shaping the Future</h2>
                    <p className="flow-text center-align">
                        Partner with CODE-SNIPPET to innovate, secure, and grow your business. Let’s achieve your goals together.
                    </p>
                    <div className="center-align" style={{ marginTop: "1.5rem" }}>
                        <Link to="/contact" className="btn btn-large contact-btn">
                            <span className="material-icons" style={{ verticalAlign: "middle" }}>contact_mail</span> Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}