import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{
            background: "var(--background-color)",
            color: "var(--secondary-color)",
            padding: "48px 0 0 0",
            borderTop: "4px solid var(--primary-color)",
            marginTop: 48
        }}>
            <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
                <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between" }}>
                    {/* Company Info */}
                    <div className="col" style={{ flex: "1 1 30%", minWidth: 220, marginBottom: 24 }}>
                        <h5 style={{ color: "var(--accent-color)", fontWeight: 700, fontSize: 20, textTransform: "uppercase", marginBottom: 16 }}>CODE-SNIPPET LIMITED</h5>
                        <p style={{ color: "var(--secondary-color)", fontSize: 15, marginBottom: 0 }}>
                            Innovating the future of coding and cybersecurity solutions globally.
                        </p>
                    </div>
                    {/* Quick Links */}
                    <div className="col quick-links" style={{ flex: "1 1 30%", minWidth: 220, marginBottom: 24 }}>
                        <div className="links-column" style={{ marginBottom: 12 }}>
                            <h5 style={{ color: "var(--accent-color)", fontWeight: 700, fontSize: 16, textTransform: "uppercase", marginBottom: 12 }}>Quick Links</h5>
                            <ul style={{ paddingLeft: 0, listStyle: "none", margin: 0 }}>
                                <li><Link to="/" style={footerLinkStyle}>Home</Link></li>
                                <li><Link to="/about" style={footerLinkStyle}>About Us</Link></li>
                                <li><Link to="/services" style={footerLinkStyle}>Services</Link></li>
                                <li><Link to="/contact" style={footerLinkStyle}>Contact Us</Link></li>
                                <li><Link to="/blog" style={footerLinkStyle}>Blog</Link></li>
                                <li><Link to="/careers" style={footerLinkStyle}>Careers</Link></li>
                                <li><Link to="/privacy" style={footerLinkStyle}>Privacy Policy</Link></li>
                                <li><Link to="/terms" style={footerLinkStyle}>Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                    {/* Social Media */}
                    <div className="col" style={{ flex: "1 1 30%", minWidth: 220, marginBottom: 24 }}>
                        <h5 style={{ color: "var(--accent-color)", fontWeight: 700, fontSize: 16, textTransform: "uppercase", marginBottom: 12 }}>Follow Us</h5>
                        <div style={{ display: "flex", gap: 16 }}>
                            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" style={socialBtnStyle} aria-label="Facebook">
                                <i className="fab fa-facebook-f" style={iconStyle}></i>
                            </a>
                            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" style={socialBtnStyle} aria-label="Twitter">
                                <i className="fab fa-twitter" style={iconStyle}></i>
                            </a>
                            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" style={socialBtnStyle} aria-label="LinkedIn">
                                <i className="fab fa-linkedin-in" style={iconStyle}></i>
                            </a>
                            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" style={socialBtnStyle} aria-label="GitHub">
                                <i className="fab fa-github" style={iconStyle}></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ background: "var(--background-color)", color: "var(--secondary-color)", padding: "15px 0", fontSize: 14, textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: 24 }}>
                &copy; {new Date().getFullYear()} CODE-SNIPPET LIMITED | RC Number: 8342226 | All Rights Reserved
            </div>
        </footer>
    );
}

const footerLinkStyle = {
    color: "var(--secondary-color)",
    fontSize: 15,
    textDecoration: "none",
    transition: "color 0.3s",
    marginBottom: 8,
    display: "block"
};

const socialBtnStyle = {
    background: "var(--primary-color)",
    width: 44,
    height: 44,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    transition: "background 0.3s, transform 0.3s",
    color: "#fff",
    textDecoration: "none"
};

const iconStyle = {
    color: "#fff",
    fontSize: 20
};