import { Link } from "react-router-dom";

export default function Services() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: "#f6f8fa", padding: "3rem 0" }}>
                <div className="container hero-content" style={{ textAlign: "center" }}>
                    <h1>Our <span className="highlight">Global Services</span></h1>
                    <h2>Delivering cutting-edge solutions across industries worldwide, with a focus on security, innovation, and growth.</h2>
                    <p>
                        With a presence spanning multiple continents, CODE-SNIPPET LIMITED provides tailored services to help businesses thrive in an ever-evolving digital landscape.
                    </p>
                </div>
            </section>

            {/* Services Section */}
            <section className="services section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                        {/* Service Cards */}
                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <span className="card-title">Software Development</span>
                                    <p>
                                        We design and develop custom software solutions tailored to your business needs. From enterprise-grade applications to modular platforms, we ensure scalability, reliability, and innovation.
                                    </p>
                                </div>
                                <div className="card-action">
                                    <Link to="/custom-software">Learn More</Link>
                                    <span className="material-icons right" style={{ verticalAlign: "middle" }}>arrow_forward</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <span className="card-title">AI-Powered Automation</span>
                                    <p>
                                        Leverage the power of artificial intelligence to automate repetitive tasks, optimize workflows, and enhance decision-making. Our AI solutions drive efficiency and innovation across industries.
                                    </p>
                                </div>
                                <div className="card-action">
                                    <a href="/ai-automation">Learn More</a>
                                    <span className="material-icons right" style={{ verticalAlign: "middle" }}>arrow_forward</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <span className="card-title">SaaS & Open-Source Solutions</span>
                                    <p>
                                        We build scalable Software-as-a-Service (SaaS) platforms and open-source solutions that empower businesses to innovate, collaborate, and grow in a cost-effective manner.
                                    </p>
                                </div>
                                <div className="card-action">
                                    <a href="/saas-open-source">Learn More</a>
                                    <span className="material-icons right" style={{ verticalAlign: "middle" }}>arrow_forward</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <span className="card-title">DevOps & Cloud Engineering</span>
                                    <p>
                                        Streamline your development and operations with our DevOps expertise. We provide end-to-end cloud engineering solutions, ensuring seamless deployment, scalability, and security.
                                    </p>
                                </div>
                                <div className="card-action">
                                    <a href="/devops-cloud">Learn More</a>
                                    <span className="material-icons right" style={{ verticalAlign: "middle" }}>arrow_forward</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="card hoverable">
                                <div className="card-content">
                                    <span className="card-title">IT Training & Upskilling</span>
                                    <p>
                                        Empower your teams with our comprehensive IT training programs. From cybersecurity best practices to DevOps and cloud technologies, we help your workforce stay ahead of the curve.
                                    </p>
                                </div>
                                <div className="card-action">
                                    <a href="/it-training">Learn More</a>
                                    <span className="material-icons right" style={{ verticalAlign: "middle" }}>arrow_forward</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call-to-Action Button */}
                    <div className="center-align" style={{ marginTop: "2rem" }}>
                        <Link to="/contact" className="btn btn-large contact-btn">
                            <span className="material-icons" style={{ verticalAlign: "middle" }}>contact_mail</span> Get Started with Us Today
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}