import { Link } from "react-router-dom";

export default function About() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: "#f6f8fa", padding: "3rem 0" }}>
                <div className="container hero-content" style={{ textAlign: "center" }}>
                    <h1>About CODE-SNIPPET LIMITED</h1>
                    <h2>Innovating with Code, Securing with Intelligence</h2>
                    <p>
                        At CODE-SNIPPET LIMITED, we are dedicated to pushing the boundaries of technology and cybersecurity. Our mission is to provide cutting-edge solutions that empower businesses and protect their digital infrastructure. Explore our journey, vision, and commitment to shaping the digital future.
                    </p>
                </div>
            </section>

            {/* About Section */}
            <section className="about section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                        {/* Image and Company Info Block */}
                        <div style={{ flex: 1, minWidth: 300 }}>
                            <div className="card hoverable">
                                <div className="card-image" style={{ textAlign: "center" }}>
                                    <img src="/logo.png" alt="About Us" style={{ maxWidth: 180, margin: "0 auto" }} />
                                </div>
                                <div className="card-content">
                                    <h2 className="header">Who We Are</h2>
                                    <h3>About CODE-SNIPPET LIMITED</h3>
                                    <p>
                                        Founded in 2020, CODE-SNIPPET LIMITED has quickly earned a reputation for delivering cutting-edge software solutions and robust cybersecurity expertise. With a strong commitment to innovation, security, and excellence, we have helped businesses across the globe embrace technology with confidence.
                                    </p>
                                    <p>
                                        We specialize in AI-powered automation, software development, SaaS, open-source solutions, DevOps, and cloud engineering. Our mission is to provide businesses with cutting-edge technology to optimize operations and drive innovation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Mission, Vision & Milestones Block */}
                        <div style={{ flex: 1, minWidth: 300 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <h3>Our Mission</h3>
                                    <p>
                                        To empower businesses with innovative, scalable technology solutions and ensure their digital security through comprehensive cybersecurity strategies. We work hand-in-hand with clients to ensure their digital infrastructure is secure, resilient, and future-proof.
                                    </p>

                                    <h3>Our Vision</h3>
                                    <p>
                                        To be recognized as a global leader in software and cybersecurity, driving technological advancement while fostering a secure, interconnected world.
                                    </p>

                                    <h3>Milestones</h3>
                                    <ul>
                                        <li>🔹 Established in 2020 – A strong foundation in technology and cybersecurity.</li>
                                        <li>🔹 Global Reach – Serving clients across diverse industries worldwide.</li>
                                        <li>🔹 Industry Recognition – Consistently recognized for excellence in software solutions and cybersecurity.</li>
                                        <li>🔹 Training Excellence – Delivering cutting-edge training programs to empower organizations to secure their digital assets.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="timeline section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h2 className="center-align header">Our Journey</h2>
                    <div className="timeline-container" style={{ maxWidth: 700, margin: "0 auto" }}>
                        <div className="timeline-item"><strong>2020:</strong> Founded in Abuja with a mission to innovate and secure businesses.</div>
                        <div className="timeline-item"><strong>2021:</strong> Partnered with global organizations to provide custom software solutions.</div>
                        <div className="timeline-item"><strong>2022:</strong> Expanded services to include advanced cybersecurity training and consultancy.</div>
                        <div className="timeline-item"><strong>2023:</strong> Recognized for excellence in delivering secure and innovative solutions.</div>
                        <div className="timeline-item"><strong>2024:</strong> Became a global distributed company, empowering the next generation of tech leaders to work from anywhere in the world.</div>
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