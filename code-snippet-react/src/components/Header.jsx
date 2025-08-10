import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
    const location = useLocation();

    // Mobile sidenav logic (Materialize CSS)
    useEffect(() => {
        const elems = document.querySelectorAll('.sidenav');
        if (window.M && window.M.Sidenav) {
            window.M.Sidenav.init(elems);
        }
    }, [location.pathname]);

    return (
        <header>
            <nav className="nav-wrapper">
                <div className="container">
                    <Link to="/" className="brand-logo" style={{ display: "flex", alignItems: "center" }}>
                        <img src="/logo.png" alt="CODE-SNIPPET Logo" className="responsive-img" style={{ height: 48 }} />
                    </Link>
                    {/* Hamburger Menu for Mobile */}
                    <a href="#!" data-target="mobile-menu" className="sidenav-trigger">
                        <i className="material-icons">menu</i>
                    </a>
                    {/* Desktop Navigation */}
                    <ul className="right hide-on-med-and-down">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/careers">Careers</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                    </ul>
                </div>
            </nav>
            {/* Mobile Sidenav */}
            <ul className="sidenav" id="mobile-menu">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/blog">Blog</Link></li>
            </ul>
        </header>
    );
}