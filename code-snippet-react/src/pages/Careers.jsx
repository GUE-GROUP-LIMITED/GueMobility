import { useRef } from "react";

export default function Careers() {
    // Simple modal logic using React ref
    const modalRef = useRef(null);

    const openModal = () => {
        if (modalRef.current) {
            modalRef.current.style.display = "block";
        }
    };

    const closeModal = () => {
        if (modalRef.current) {
            modalRef.current.style.display = "none";
        }
    };

    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: "#f6f8fa", padding: "3rem 0" }}>
                <div className="container hero-content" style={{ textAlign: "center" }}>
                    <h1>
                        Careers <span className="highlight">at CODE-SNIPPET LIMITED</span>
                    </h1>
                    <h2>Fully distributed workplace.</h2>
                    <p>
                        At CODE-SNIPPET LIMITED we value innovation, integrity, and collaboration. Join our team and contribute to groundbreaking projects in the software and cybersecurity sectors.
                    </p>
                </div>
            </section>

            <section className="section center-align" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <p>
                        Join our globally distributed team and contribute to groundbreaking projects in the software and cybersecurity sectors. At CODE-SNIPPET, we value innovation, integrity, and collaboration, and we are committed to fostering an environment where creativity thrives.
                    </p>
                    <p>
                        As a part of our team, you'll work alongside talented individuals from across the globe, driving impactful solutions in diverse industries. Explore the possibilities of building a meaningful career with CODE-SNIPPET, where your ideas make a difference.
                    </p>
                    <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                        <div style={{ flex: 1, minWidth: 250, textAlign: "left" }}>
                            <h5>Why Work With Us?</h5>
                            <ul>
                                <li>Collaborate with a team of passionate and driven professionals from around the world.</li>
                                <li>Work on innovative and cutting-edge projects that push the boundaries of technology.</li>
                                <li>Access continuous learning and professional development through global mentorship programs.</li>
                                <li>Enjoy a flexible work environment that values work-life balance.</li>
                                <li>Join a company with a commitment to diversity, equity, and inclusion in all aspects of the workplace.</li>
                            </ul>
                        </div>
                        <div style={{ flex: 1, minWidth: 250, textAlign: "left" }}>
                            <h5>Current Openings</h5>
                            <ul>
                                <li>Software Engineer - Full Stack (Remote)</li>
                                <li>Cybersecurity Analyst (Remote, EU and US-based preferred)</li>
                                <li>Technical Consultant - Cloud Solutions (Global)</li>
                                <li>Data Scientist - AI and Machine Learning (Remote)</li>
                                <li>Product Manager (Hybrid, Global)</li>
                            </ul>
                            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                                <button
                                    className="btn btn-large send-btn"
                                    aria-label="Apply now"
                                    onClick={openModal}
                                    style={{ cursor: "pointer" }}
                                >
                                    <span className="material-icons" style={{ verticalAlign: "middle" }}>send</span> Apply Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal for Application Form */}
            <div
                ref={modalRef}
                style={{
                    display: "none",
                    position: "fixed",
                    zIndex: 1000,
                    left: 0,
                    top: 0,
                    width: "100vw",
                    height: "100vh",
                    background: "rgba(0,0,0,0.5)",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >
                <div
                    style={{
                        background: "#fff",
                        maxWidth: 500,
                        margin: "5% auto",
                        padding: 32,
                        borderRadius: 8,
                        position: "relative"
                    }}
                >
                    <h4>Apply for a Position</h4>
                    <form action="https://formspree.io/f/mqaaaerp" method="POST">
                        <div className="input-field" style={{ marginBottom: 16 }}>
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" name="name" required />
                        </div>
                        <div className="input-field" style={{ marginBottom: 16 }}>
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" required />
                        </div>
                        <div className="input-field" style={{ marginBottom: 16 }}>
                            <label htmlFor="job">Choose your job</label>
                            <select id="job" name="job" required defaultValue="">
                                <option value="" disabled>
                                    Choose your job
                                </option>
                                <option value="Software Engineer - Full Stack (Remote)">
                                    Software Engineer - Full Stack (Remote)
                                </option>
                                <option value="Cybersecurity Analyst (Remote, EU and US-based preferred)">
                                    Cybersecurity Analyst
                                </option>
                                <option value="Technical Consultant - Cloud Solutions (Global)">
                                    Technical Consultant - Cloud Solutions
                                </option>
                                <option value="Data Scientist - AI and Machine Learning (Remote)">
                                    Data Scientist
                                </option>
                                <option value="Product Manager (Hybrid, Global)">
                                    Product Manager
                                </option>
                            </select>
                        </div>
                        <div className="input-field" style={{ marginBottom: 16 }}>
                            <label htmlFor="message">Cover Letter</label>
                            <textarea id="message" name="message" required style={{ width: "100%", minHeight: 80 }} />
                        </div>
                        <button type="submit" className="btn submit-btn">
                            Submit Application
                        </button>
                    </form>
                    <button
                        className="modal-close btn-flat close-btn"
                        style={{ marginTop: 16, color: "#4280ec" }}
                        onClick={closeModal}
                    >
                        Close
                    </button>
                </div>
            </div>

            <section className="section grey lighten-4" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h4>Our Work Culture</h4>
                    <p>
                        At CODE-SNIPPET, we believe in the power of collaboration, creativity, and mutual respect. Our global team works seamlessly together, bringing diverse perspectives that fuel innovation. Whether you're working from the office or remotely, we foster an inclusive environment that encourages new ideas, creative solutions, and teamwork.
                    </p>
                    <p>
                        We support our team members in achieving both their professional and personal goals, offering competitive benefits, wellness programs, and opportunities to grow within the company.
                    </p>
                </div>
            </section>
        </main>
    );
}