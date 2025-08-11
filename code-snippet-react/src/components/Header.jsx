
import logo from "../assets/logo.png";
import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on route change
    if (mobileOpen && typeof window !== "undefined") {
        window.document.body.style.overflow = "hidden";
    } else if (typeof window !== "undefined") {
        window.document.body.style.overflow = "auto";
    }

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/about", label: "About Us" },
        { to: "/services", label: "Services" },
        { to: "/contact", label: "Contact" },
        { to: "/careers", label: "Careers" },
        { to: "/blog", label: "Blog" },
    ];

    return (
        <header>
            <nav className="nav-wrapper" style={{
                background: "#fff",
                boxShadow: "0 2px 8px rgba(66,128,236,0.10)",
                position: "sticky",
                top: 0,
                zIndex: 1000,
                minHeight: 72,
                display: "flex",
                alignItems: "center",
                borderBottom: "2px solid var(--primary-color)",
                padding: "0 0.5rem"
            }}>
                <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 56, width: "100%" }}>
                    <Link to="/" className="brand-logo" style={{ display: "flex", alignItems: "center", gap: 12, marginRight: 56, textDecoration: "none" }}>
                        <img src={logo} alt="CODE-SNIPPET Logo" style={{ height: 48, width: "auto", borderRadius: 8, boxShadow: "0 1px 4px rgba(66,128,236,0.10)" }} />
                        <span style={{ color: "var(--primary-color)", fontWeight: 800, fontSize: 22, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "Poppins, Roboto, Arial, sans-serif" }}>CODE-SNIPPET</span>
                    </Link>
                    {/* Desktop Navigation */}
                    <ul className="nav-links" style={{ display: "flex", gap: 32, alignItems: "center", listStyle: "none", margin: 0 }}>
                        {navLinks.map(link => (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className="nav-link"
                                    style={({ isActive }) => ({
                                        color: isActive ? "var(--primary-color)" : "#29283f",
                                        fontWeight: 600,
                                        fontSize: 16,
                                        textTransform: "uppercase",
                                        letterSpacing: 0.7,
                                        padding: "10px 18px",
                                        borderRadius: 8,
                                        background: isActive ? "rgba(66,128,236,0.10)" : "none",
                                        boxShadow: isActive ? "0 2px 8px rgba(66,128,236,0.08)" : "none",
                                        transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
                                        position: "relative",
                                        outline: isActive ? "2px solid var(--primary-color)" : "none"
                                    })}
                                    tabIndex={0}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    {/* Hamburger Menu for Mobile */}
                    <button
                        className="sidenav-trigger"
                        aria-label="Open navigation menu"
                        style={{
                            background: "none",
                            border: "none",
                            color: "var(--primary-color)",
                            fontSize: 32,
                            display: "block",
                            cursor: "pointer",
                            marginLeft: 24
                        }}
                        onClick={() => setMobileOpen(true)}
                    >
                        <span className="material-icons">menu</span>
                    </button>
                </div>
                {/* Mobile Sidenav Overlay */}
                {mobileOpen && (
                    <div
                        className="mobile-nav-overlay"
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100vw",
                            height: "100vh",
                            background: "rgba(41,40,63,0.96)",
                            zIndex: 2000,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "opacity 0.3s"
                        }}
                        onClick={() => setMobileOpen(false)}
                    >
                        <button
                            aria-label="Close navigation menu"
                            style={{
                                position: "absolute",
                                top: 24,
                                right: 24,
                                background: "none",
                                border: "none",
                                color: "#fff",
                                fontSize: 32,
                                cursor: "pointer"
                            }}
                            onClick={e => { e.stopPropagation(); setMobileOpen(false); }}
                        >
                            <span className="material-icons">close</span>
                        </button>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 32, alignItems: "center" }}>
                            {navLinks.map(link => (
                                <li key={link.to}>
                                    <NavLink
                                        to={link.to}
                                        style={({ isActive }) => ({
                                            color: "#fff",
                                            fontWeight: 600,
                                            fontSize: 22,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            padding: "12px 24px",
                                            borderRadius: 8,
                                            background: isActive ? "rgba(255,255,255,0.12)" : "none",
                                            transition: "background 0.2s, color 0.2s"
                                        })}
                                        onClick={e => { e.stopPropagation(); setMobileOpen(false); }}
                                        tabIndex={0}
                                    >
                                        {link.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}