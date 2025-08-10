import { Link } from "react-router-dom";

export default function Contact() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero" style={{ background: "#f6f8fa", padding: "3rem 0" }}>
                <div className="container">
                    <h1>Contact CODE-SNIPPET LIMITED</h1>
                    <h2>Innovating with Code, Securing with Intelligence</h2>
                    <p>
                        As a trusted provider of <strong>AI-powered automation, software development, SaaS solutions, and cybersecurity expertise</strong>, we are here to help you achieve your goals. Whether you have a question, need a consultation, or want to start a project, our team is ready to assist.
                    </p>
                    <p>
                        <i>Reach out to us today and let’s build something extraordinary together.</i>
                    </p>
                </div>
            </section>

            {/* Contact Form Section */}
            <section id="contact-section" className="contact section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h2 className="center-align">Send Us a Message</h2>
                    <p className="flow-text center-align">
                        Have a question or need assistance? Fill out the form below, and one of our representatives will get back to you within 24 hours.
                    </p>
                    <form
                        action="https://formspree.io/f/mqaaaerp"
                        method="POST"
                        className="contact-form"
                        style={{ maxWidth: 600, margin: "0 auto" }}
                    >
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <div className="input-group">
                                <span className="input-group-icon material-icons">person</span>
                                <input type="text" id="name" name="name" className="form-control" placeholder="Your Full Name" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-group">
                                <span className="input-group-icon material-icons">email</span>
                                <input type="email" id="email" name="email" className="form-control" placeholder="Your Email Address" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <div className="input-group">
                                <span className="input-group-icon material-icons">subject</span>
                                <input type="text" id="subject" name="subject" className="form-control" placeholder="Subject of Your Message" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <div className="input-group">
                                <span className="input-group-icon material-icons">message</span>
                                <textarea id="message" name="message" className="form-control" rows={5} placeholder="Your Message" required />
                            </div>
                        </div>
                        <div className="form-group text-center">
                            <button type="submit" className="btn btn-large send-btn" aria-label="Send Message">
                                <span className="material-icons" style={{ verticalAlign: "middle" }}>send</span> Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Contact Details Section */}
            <section className="contact-details section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h2>Our Global Contact Details</h2>
                    <p>
                        Founded in 2020 in Abuja, Nigeria, CODE-SNIPPET LIMITED has evolved into a remote-first, globally distributed company. Our team operates across multiple time zones, ensuring seamless support and collaboration for clients worldwide. Reach out to us through the following channels:
                    </p>
                    <ul className="contact-list">
                        <li>
                            <span className="icon"><i className="material-icons">email</i></span>
                            <span className="text">Email: <a href="mailto:info@codesnippet.com">info@codesnippet.com</a></span>
                        </li>
                        <li>
                            <span className="icon"><i className="material-icons">location_on</i></span>
                            <span className="text">Global Headquarters: Plot 502, Dalaba Street, Off Michael Okpara Way, Wuse Zone 5, Abuja, Nigeria</span>
                        </li>
                        <li>
                            <span className="icon"><i className="material-icons">public</i></span>
                            <span className="text">Regional Presence: Our teams are ready to work with clients in Europe, North America, and Africa, we provide localized support tailored to your time zone and needs.</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Company Location Section */}
            <section className="company-location section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h2>Find Us Globally</h2>
                    <p>
                        Founded in 2020 in Abuja, Nigeria, CODE-SNIPPET LIMITED has grown into a remote-first, globally distributed company. With teams strategically trained to work with clients across Europe, North America, and Africa, we ensure seamless collaboration and support for our clients worldwide. While our headquarters remains in Abuja, Nigeria, our regional representatives are ready to assist you with personalized, localized solutions.
                    </p>
                    <div id="map" style={{ margin: "2rem 0" }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=..."
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="CODE-SNIPPET LIMITED Headquarters Location"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq section" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <h2>Frequently Asked Questions</h2>
                    <div className="faq-item">
                        <h4>What services does CODE-SNIPPET LIMITED offer?</h4>
                        <p>
                            CODE-SNIPPET LIMITED specializes in <strong>AI-powered automation, software development, SaaS and open-source solutions, DevOps and cloud engineering, and IT training</strong>. We provide tailored solutions to help businesses innovate, optimize operations, and secure their digital infrastructure.
                        </p>
                    </div>
                    <div className="faq-item">
                        <h4>How can I request a consultation or project quote?</h4>
                        <p>
                            To request a consultation or a personalized project quote, simply fill out our <a href="#contact-section">contact form</a> or email us at <a href="mailto:info@codesnippet.com">info@codesnippet.com</a>. Our team will get back to you within 24 hours to discuss your requirements.
                        </p>
                    </div>
                    <div className="faq-item">
                        <h4>Does CODE-SNIPPET LIMITED offer training programs?</h4>
                        <p>
                            Yes, we offer comprehensive <strong>IT training programs</strong> designed to upskill your team in areas such as cybersecurity, DevOps, cloud engineering, and AI-powered automation. Our training programs are tailored to meet the specific needs of your organization.
                        </p>
                    </div>
                    <div className="faq-item">
                        <h4>Is CODE-SNIPPET LIMITED a remote-first company?</h4>
                        <p>
                            Yes, we are a <strong>remote-first, globally distributed company</strong>. Our team operates across multiple time zones, ensuring seamless collaboration and support for clients worldwide.
                        </p>
                    </div>
                    <div className="faq-item">
                        <h4>How does CODE-SNIPPET LIMITED ensure data security?</h4>
                        <p>
                            We prioritize data security by implementing <strong>industry-leading practices</strong>, including encryption, secure access controls, and regular security audits. Our solutions are designed to protect your digital assets and ensure compliance with global standards.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}