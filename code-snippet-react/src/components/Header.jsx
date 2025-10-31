
import logo from "../assets/logo.png";
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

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
                background: "linear-gradient(120deg, var(--new-brown) 0%, var(--dark-teal) 100%)",
                color: "var(--bg-grey)",
                boxShadow: "0 2px 8px rgba(66,128,236,0.10)",
                position: "sticky",
                top: 0,
                zIndex: 1000,
                minHeight: 72,
                display: "flex",
                alignItems: "center",
                borderBottom: "2px solid var(--new-grey)",
                padding: "0 1rem"
            }}>
                <div className="container" style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: 0
                }}>
                    {/* Logo aligned far left */}
                    <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center" }}>
                        <Link to="/" className="brand-logo" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
                            <img src={logo} alt="GUE Engineering Logo" style={{
                                height: isMobile ? 40 : 48,
                                width: "auto",
                                borderRadius: 8,
                                boxShadow: "0 1px 4px rgba(66,128,236,0.10)"
                            }} />
                            <div style={{ color: 'var(--bg-grey)', fontWeight: 800, letterSpacing: 1, fontSize: isMobile ? 14 : 16 }}>
                                GUE ENGINEERING
                            </div>
                        </Link>
                    </div>
                    {/* Nav links centered/right with space */}
                    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
                        <ul className="nav-links" style={{
                            display: isMobile ? "none" : "flex",
                            gap: 20,
                            alignItems: "center",
                            listStyle: "none",
                            margin: 0
                        }}>
                            {navLinks.map(link => (
                                <li key={link.to}>
                                    <NavLink
                                        to={link.to}
                                        className="nav-link"
                                        style={({ isActive }) => ({
                                            color: isActive ? "var(--bg-grey)" : "var(--bg-grey)",
                                            fontWeight: 600,
                                            fontSize: 14,
                                            textTransform: "uppercase",
                                            letterSpacing: 0.7,
                                            padding: "8px 12px",
                                            borderRadius: 8,
                                            background: isActive ? 'var(--btn-outline-hover-bg)' : 'none',
                                            boxShadow: isActive ? "0 2px 8px rgba(0,0,0,0.12)" : "none",
                                            transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
                                            position: "relative",
                                            outline: isActive ? "2px solid var(--bg-grey)" : "none",
                                            whiteSpace: "nowrap",
                                            textDecoration: "none"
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
                                fontSize: 28,
                                display: isMobile ? "block" : "none",
                                cursor: "pointer",
                                marginLeft: 16,
                                padding: "8px"
                            }}
                            onClick={() => setMobileOpen(true)}
                        >
                            <span className="material-icons">menu</span>
                        </button>
                    </div>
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
                                        color: 'var(--chip-text)',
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
                                            color: 'var(--chip-text)',
                                            fontWeight: 600,
                                            fontSize: 22,
                                            textTransform: "uppercase",
                                            letterSpacing: 1,
                                            padding: "12px 24px",
                                            borderRadius: 8,
                                            background: isActive ? 'var(--chip-bg)' : 'none',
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