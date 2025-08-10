import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="page-footer">
            <div className="container">
                <div className="row">
                    {/* Company Info */}
                    <div className="col s12 m6 l4">
                        <h5>CODE-SNIPPET LIMITED</h5>
                        <p>Innovating the future of coding and cybersecurity solutions globally.</p>
                    </div>
                    {/* Quick Links */}
                    <div className="col s12 m6 l4 quick-links">
                        <div className="links-column">
                            <h5>Quick Links</h5>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/services">Services</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                            </ul>
                        </div>
                        <div className="links-column">
                            <ul>
                                <li><Link to="/blog">Blog</Link></li>
                                <li><Link to="/careers">Careers</Link></li>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                                <li><Link to="/terms">Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                    {/* Social Media */}
                    <div className="col s12 m6 l4">
                        <h5>Follow Us</h5>
                        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="btn-floating btn-large waves-effect"><i className="fab fa-facebook-f"></i></a>
                        <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="btn-floating btn-large waves-effect"><i className="fab fa-twitter"></i></a>
                        <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="btn-floating btn-large waves-effect"><i className="fab fa-linkedin-in"></i></a>
                        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="btn-floating btn-large waves-effect"><i className="fab fa-github"></i></a>
                    </div>
                </div>
            </div>
            <div className="footer-copyright">
                <div className="container">
                    © 2024 CODE-SNIPPET LIMITED | All Rights Reserved
                </div>
            </div>
        </footer>
    );
}