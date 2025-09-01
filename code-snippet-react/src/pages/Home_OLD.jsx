import { Typography, Card, CardContent, Grid, Box, Button, Container, Chip, Divider, Avatar } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <>
            {/* Add CSS animations for floating elements */}
            <style>
                {`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                `}
            </style>
            <main>
                {/* Hero Section - Enhanced */}
                <Box sx={{
                    background: "radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)",
                    color: "#fff",
                    py: { xs: 8, md: 12 },
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                    minHeight: { xs: 500, md: 600 }
                }}>
                    {/* Enhanced Abstract Shapes */}
                    <Box sx={{
                        position: "absolute",
                        top: -100,
                        left: -150,
                        width: 500,
                        height: 500,
                        background: "linear-gradient(135deg, #43a047 0%, #1976d2 100%)",
                        opacity: 0.1,
                        borderRadius: "50%",
                        filter: "blur(12px)",
                        animation: "float 6s ease-in-out infinite"
                    }} />
                    <Box sx={{
                        position: "absolute",
                        bottom: -120,
                        right: -120,
                        width: 400,
                        height: 400,
                        background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)",
                        opacity: 0.08,
                        borderRadius: "50%",
                        filter: "blur(10px)",
                        animation: "float 8s ease-in-out infinite reverse"
                    }} />
                    <Box sx={{
                        position: "absolute",
                        top: "20%",
                        right: "10%",
                        width: 200,
                        height: 200,
                        background: "linear-gradient(45deg, #90caf9 0%, #43a047 100%)",
                        opacity: 0.06,
                        borderRadius: "50%",
                        filter: "blur(8px)",
                        animation: "float 10s ease-in-out infinite"
                    }} />

                    <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
                        <Box sx={{ mb: 4 }}>
                            <Chip
                                label="🚀 Remote-First Technology Company"
                                sx={{
                                    bgcolor: 'rgba(255,255,255,0.15)',
                                    color: '#fff',
                                    fontWeight: 600,
                                    fontSize: '0.95rem',
                                    mb: 3
                                }}
                            />
                        </Box>

                        <Typography variant="h1" sx={{
                            fontSize: { xs: "2.5rem", md: "4rem" },
                            fontWeight: 900,
                            letterSpacing: 2,
                            mb: 3,
                            textShadow: "0 4px 20px rgba(25,118,210,0.15)",
                            lineHeight: 1.1
                        }}>
                            <span style={{ color: "#90caf9" }}>CODE-SNIPPET</span>{" "}
                            <Box component="span" sx={{ color: "#43a047", display: "block", mt: 1 }}>
                                LIMITED
                            </Box>
                        </Typography>

                        <Typography variant="h4" sx={{
                            fontSize: { xs: "1.4rem", md: "2rem" },
                            fontWeight: 600,
                            mb: 4,
                            color: "#e3f2fd",
                            letterSpacing: 0.5,
                            maxWidth: 800,
                            mx: "auto"
                        }}>
                            Transforming Businesses Through Innovation
                        </Typography>

                        <Typography variant="body1" sx={{
                            color: "#e3f2fd",
                            fontSize: { xs: "1.1rem", md: "1.3rem" },
                            lineHeight: 1.8,
                            maxWidth: 750,
                            mx: "auto",
                            mb: 6,
                            fontWeight: 400
                        }}>
                            We specialize in <b>Software Development, Web Design, and Intranet Development</b> -
                            helping global businesses accelerate their digital transformation with cutting-edge solutions and 24/7 remote-first support.
                        </Typography>

                        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap", mb: 4 }}>
                            <Button
                                component={Link}
                                to="/services"
                                variant="contained"
                                size="large"
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "1.2rem",
                                    background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                                    color: "#fff",
                                    borderRadius: 3,
                                    boxShadow: "0 8px 24px rgba(25,118,210,0.3)",
                                    px: 4,
                                    py: 2,
                                    letterSpacing: 1,
                                    textTransform: "none",
                                    '&:hover': {
                                        background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)",
                                        transform: "translateY(-2px)",
                                        boxShadow: "0 12px 32px rgba(25,118,210,0.4)"
                                    },
                                    transition: "all 0.3s ease"
                                }}
                                endIcon={<span className="material-icons">rocket_launch</span>}
                            >
                                Explore Our Solutions
                            </Button>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                size="large"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: "1.1rem",
                                    color: "#fff",
                                    borderColor: "rgba(255,255,255,0.3)",
                                    borderRadius: 3,
                                    px: 4,
                                    py: 2,
                                    textTransform: "none",
                                    '&:hover': {
                                        borderColor: "#fff",
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        transform: "translateY(-2px)"
                                    },
                                    transition: "all 0.3s ease"
                                }}
                                startIcon={<span className="material-icons">chat</span>}
                            >
                                Get Free Consultation
                            </Button>
                        </Box>

                        {/* Trust Indicators */}
                        <Box sx={{ display: "flex", gap: 3, justifyContent: "center", flexWrap: "wrap", opacity: 0.9 }}>
                            <Chip
                                label="🌍 Global Clients"
                                variant="outlined"
                                sx={{ color: "#e3f2fd", borderColor: "rgba(255,255,255,0.3)" }}
                            />
                            <Chip
                                label="⚡ 24/7 Support"
                                variant="outlined"
                                sx={{ color: "#e3f2fd", borderColor: "rgba(255,255,255,0.3)" }}
                            />
                            <Chip
                                label="🏆 5+ Years Experience"
                                variant="outlined"
                                sx={{ color: "#e3f2fd", borderColor: "rgba(255,255,255,0.3)" }}
                            />
                        </Box>
                    </Container>
                </Box>

                {/* Value Proposition Section */}
                <Box sx={{ py: 8, background: 'linear-gradient(120deg, #f8f9fa 0%, #e9ecef 100%)' }}>
                    <Container maxWidth="lg">
                        <Typography variant="h2" sx={{
                            textAlign: "center",
                            fontWeight: 800,
                            color: "#1976d2",
                            mb: 2,
                            fontSize: { xs: "2rem", md: "2.5rem" }
                        }}>
                            Why Choose CODE-SNIPPET?
                        </Typography>
                        <Typography variant="body1" sx={{
                            textAlign: "center",
                            color: "#666",
                            fontSize: "1.2rem",
                            mb: 6,
                            maxWidth: 600,
                            mx: "auto"
                        }}>
                            We combine global expertise with local understanding to deliver exceptional results
                        </Typography>

                        <Grid container spacing={4}>
                            {[
                                {
                                    icon: "public",
                                    title: "Remote-First Excellence",
                                    description: "Access global talent and 24/7 support from our distributed team spanning multiple time zones.",
                                    color: "#1976d2"
                                },
                                {
                                    icon: "security",
                                    title: "Enterprise-Grade Security",
                                    description: "GDPR-compliant solutions with industry-leading security practices to protect your digital assets.",
                                    color: "#43a047"
                                },
                                {
                                    icon: "speed",
                                    title: "Rapid Delivery",
                                    description: "Agile development processes ensure quick turnaround times without compromising on quality.",
                                    color: "#ff9800"
                                },
                                {
                                    icon: "trending_up",
                                    title: "Scalable Solutions",
                                    description: "Future-proof architecture that grows with your business needs and adapts to market changes.",
                                    color: "#9c27b0"
                                },
                                {
                                    icon: "support_agent",
                                    title: "Dedicated Support",
                                    description: "Personalized service with direct access to our technical experts and project managers.",
                                    color: "#f44336"
                                },
                                {
                                    icon: "savings",
                                    title: "Cost-Effective",
                                    description: "Competitive pricing with transparent costs and no hidden fees - maximize your ROI.",
                                    color: "#00bcd4"
                                }
                            ].map((feature, index) => (
                                <Grid item xs={12} md={4} key={index}>
                                    <Card sx={{
                                        height: '100%',
                                        textAlign: 'center',
                                        p: 3,
                                        background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                        boxShadow: 3,
                                        borderRadius: 3,
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-8px)',
                                            boxShadow: 6
                                        }
                                    }}>
                                        <Box sx={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: '50%',
                                            backgroundColor: feature.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            mx: 'auto',
                                            mb: 3,
                                            boxShadow: `0 8px 24px ${feature.color}20`
                                        }}>
                                            <span className="material-icons" style={{ fontSize: 36, color: '#fff' }}>
                                                {feature.icon}
                                            </span>
                                        </Box>
                                        <Typography variant="h5" fontWeight={700} gutterBottom color={feature.color}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.7 }}>
                                            {feature.description}
                                        </Typography>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Services Preview Section */}
                <Box sx={{ py: 8, background: 'linear-gradient(120deg, #232526 0%, #414345 100%)' }}>
                    <Container maxWidth="lg">
                        <Typography variant="h2" sx={{
                            textAlign: "center",
                            fontWeight: 800,
                            color: "#fff",
                            mb: 2,
                            fontSize: { xs: "2rem", md: "2.5rem" }
                        }}>
                            Our Core Services
                        </Typography>
                        <Typography variant="body1" sx={{
                            textAlign: "center",
                            color: "#b0bec5",
                            fontSize: "1.2rem",
                            mb: 6,
                            maxWidth: 600,
                            mx: "auto"
                        }}>
                            Comprehensive solutions for your digital transformation journey
                        </Typography>

                        <Grid container spacing={4}>
                            {[
                                {
                                    title: "Software Development",
                                    description: "Custom applications, enterprise systems, and automation tools built with modern technologies.",
                                    icon: "developer_mode",
                                    highlights: ["Web Applications", "Desktop Software", "API Development", "Database Design"]
                                },
                                {
                                    title: "Web Design",
                                    description: "Stunning, responsive websites that engage users and drive business results.",
                                    icon: "web",
                                    highlights: ["UI/UX Design", "E-commerce", "Corporate Sites", "Landing Pages"]
                                },
                                {
                                    title: "Intranet Development",
                                    description: "Secure internal systems for streamlined communication and workflow management.",
                                    icon: "lan",
                                    highlights: ["Employee Portals", "Document Management", "Collaboration Tools", "Custom Integrations"]
                                }
                            ].map((service, index) => (
                                <Grid item xs={12} md={4} key={index}>
                                    <Card sx={{
                                        height: '100%',
                                        background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                        boxShadow: 3,
                                        borderRadius: 3,
                                        overflow: 'hidden',
                                        transition: 'transform 0.3s ease',
                                        '&:hover': { transform: 'translateY(-4px)' }
                                    }}>
                                        <CardContent sx={{ p: 4 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                                <span className="material-icons" style={{
                                                    fontSize: 48,
                                                    color: '#1976d2',
                                                    marginRight: 16
                                                }}>
                                                    {service.icon}
                                                </span>
                                                <Typography variant="h4" fontWeight={700} color="primary">
                                                    {service.title}
                                                </Typography>
                                            </Box>
                                            <Typography variant="body1" sx={{
                                                color: '#555',
                                                fontSize: '1.1rem',
                                                lineHeight: 1.7,
                                                mb: 3
                                            }}>
                                                {service.description}
                                            </Typography>
                                            <Divider sx={{ my: 2 }} />
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                {service.highlights.map((highlight, idx) => (
                                                    <Chip
                                                        key={idx}
                                                        label={highlight}
                                                        size="small"
                                                        sx={{
                                                            bgcolor: '#e3f2fd',
                                                            color: '#1976d2',
                                                            fontWeight: 500
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>

                        <Box sx={{ textAlign: "center", mt: 6 }}>
                            <Button
                                component={Link}
                                to="/services"
                                variant="contained"
                                size="large"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: "1.2rem",
                                    background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                                    color: "#fff",
                                    borderRadius: 3,
                                    px: 5,
                                    py: 2,
                                    textTransform: "none",
                                    '&:hover': {
                                        background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)",
                                        transform: "translateY(-2px)"
                                    },
                                    transition: "all 0.3s ease"
                                }}
                                endIcon={<span className="material-icons">arrow_forward</span>}
                            >
                                View All Services
                            </Button>
                        </Box>
                    </Container>
                </Box>

                {/* Client Success Stories Section */}
                <section className="clients section" style={{
                    padding: "3rem 0 1.5rem 0",
                    background: "linear-gradient(120deg, #232526 0%, #414345 100%)",
                    color: "#fff",
                    position: "relative"
                }}>
                    <div className="container" style={{ maxWidth: 1200, margin: "0 auto" }}>
                        <h3 style={{ textAlign: "center", color: "#fff", fontWeight: 700, fontSize: "2.2rem", marginBottom: 12, letterSpacing: 1 }}>Our Clients</h3>
                        <p style={{ textAlign: "center", color: "#b0bec5", fontSize: "1.1rem", marginBottom: 32, fontWeight: 500 }}>Trusted by leading organizations worldwide.</p>
                        <div className="client-grid" style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center" }}>
                            {[
                                {
                                    name: "Eloheem Suites",
                                    url: "https://eloheemsuites.com",
                                    status: "ACTIVE",
                                    description: "Luxury hotel in Kwali, Abuja. Experience comfort, creativity, and perfection."
                                },
                                {
                                    name: "Eloheem Suites Jalingo",
                                    url: "https://eloheemsuites.com.ng",
                                    status: "ACTIVE",
                                    description: "Sister hotel to Eloheem Suites Abuja, located in Jalingo. Same brand, same excellence. (Site currently unavailable for preview)"
                                },
                                {
                                    name: "Aloter",
                                    url: "https://aloter.com.ng/",
                                    status: "ACTIVE",
                                    description: "Modern e-commerce platform for a seamless online shopping experience."
                                },
                                {
                                    name: "THE B-I-G Spa",
                                    url: "https://thebig.com.ng",
                                    status: "ACTIVE",
                                    description: "Abuja’s premier spa for massages, facials, and holistic wellness."
                                },
                                {
                                    name: "PBC Youth Transformation Foundation",
                                    url: "https://youthtransformation.org",
                                    status: "ACTIVE",
                                    description: "Empowering youth in Nigeria through education, skills, and community projects."
                                },
                                {
                                    name: "Brains Estate Agency",
                                    url: "https://brainsestate.com",
                                    status: "ACTIVE",
                                    description: "Nigeria’s trusted real estate partner for affordable housing and secure investments."
                                },
                                {
                                    name: "Eyah Hotel & Suites Makurdi",
                                    url: "https://eyahshotel.com/",
                                    status: "ACTIVE",
                                    description: "Makurdi’s top hotel for luxury rooms, event halls, gym, and fine dining."
                                }
                            ].map((client, idx) => (
                                <ClientCard key={client.name + idx} {...client} />
                            ))}
                        </div>
                        {/* Get in Touch Button below client cards */}
                        <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
                            <Button
                                component={Link}
                                to="/contact"
                                variant="contained"
                                size="large"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: "1.1rem",
                                    background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                                    color: "#fff",
                                    borderRadius: 2,
                                    boxShadow: "0 2px 12px rgba(25,118,210,0.10)",
                                    px: 4,
                                    py: 1.5,
                                    letterSpacing: 1.1,
                                    textTransform: "none",
                                    '&:hover': {
                                        background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                                    }
                                }}
                                endIcon={<span className="material-icons">contact_mail</span>}
                            >
                                Get in Touch
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}