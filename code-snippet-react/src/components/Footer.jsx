import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{
            background: "linear-gradient(120deg, #232526 0%, #414345 100%)",
            color: "#fff",
            padding: "48px 0 0 0",
            borderTop: "4px solid var(--primary-color)",
            marginTop: 48
        }}>
            <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", width: "100%" }}>
                <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", width: "100%" }}>
                    {/* Company Info */}
                    <div className="col" style={{ flex: "1 1 280px", minWidth: 200, marginBottom: 24, maxWidth: "100%" }}>
                        <h5 style={{ color: "var(--accent-color)", fontWeight: 700, fontSize: 20, textTransform: "uppercase", marginBottom: 16 }}>CODE-SNIPPET LIMITED</h5>
                        <p style={{ color: "var(--secondary-color)", fontSize: 15, marginBottom: 0 }}>
                            Software Development, Web Design And Intranet Development.
                        </p>
                    </div>
                    {/* Quick Links */}
                    <div className="col quick-links" style={{ flex: "1 1 280px", minWidth: 200, marginBottom: 24, maxWidth: "100%" }}>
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
                    <div className="col" style={{ flex: "1 1 280px", minWidth: 200, marginBottom: 24, maxWidth: "100%" }}>
                        <h5 style={{ color: "var(--accent-color)", fontWeight: 700, fontSize: 16, textTransform: "uppercase", marginBottom: 12 }}>Follow Us</h5>
                        <div style={{ display: "flex", gap: 16 }}>
                            <a href="https://www.facebook.com/profile.php?id=61580057049659&sk=about" target="_blank" rel="noopener noreferrer"
                                style={{ ...socialBtnStyle, background: "#1877f2" }}
                                aria-label="Facebook"
                                onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.target.style.transform = "scale(1)"}>
                                <span className="material-icons" style={iconStyle}>facebook</span>
                            </a>
                            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"
                                style={{ ...socialBtnStyle, background: "#1da1f2" }}
                                aria-label="Twitter"
                                onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.target.style.transform = "scale(1)"}>
                                <span className="material-icons" style={iconStyle}>alternate_email</span>
                            </a>
                            <a href="https://www.linkedin.com/company/codnippet/?viewAsMember=true" target="_blank" rel="noopener noreferrer"
                                style={{ ...socialBtnStyle, background: "#0077b5" }}
                                aria-label="LinkedIn"
                                onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.target.style.transform = "scale(1)"}>
                                <span className="material-icons" style={iconStyle}>business_center</span>
                            </a>
                            <a href="https://github.com/" target="_blank" rel="noopener noreferrer"
                                style={{ ...socialBtnStyle, background: "#333" }}
                                aria-label="GitHub"
                                onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.target.style.transform = "scale(1)"}>
                                <span className="material-icons" style={iconStyle}>code</span>
                            </a>
                            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"
                                style={{ ...socialBtnStyle, background: "linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)" }}
                                aria-label="Instagram"
                                onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.target.style.transform = "scale(1)"}>
                                <span className="material-icons" style={iconStyle}>photo_camera</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ background: "rgba(33,33,33,0.98)", color: "#b0bec5", padding: "15px 0", fontSize: 14, textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: 24 }}>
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
    width: 48,
    height: 48,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    transition: "all 0.3s ease",
    color: "#fff",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    border: "2px solid transparent"
};

const iconStyle = {
    color: "#fff",
    fontSize: 22,
    fontWeight: "400"
};