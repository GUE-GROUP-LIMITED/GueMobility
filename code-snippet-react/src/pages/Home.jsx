import { Typography, Card, CardContent, Grid, Box, Button, Container, Chip } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <Box sx={{
                background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)",
                color: "#fff",
                py: { xs: 6, md: 12 },
                textAlign: "center",
                minHeight: { xs: 350, md: 500 },
                width: "100%",
                overflow: "hidden"
            }}>
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
                    <Typography variant="h1" sx={{
                        fontSize: { xs: "2.5rem", md: "4rem" },
                        fontWeight: 900,
                        mb: 3
                    }}>
                        CODE-SNIPPET LIMITED
                    </Typography>

                    <Typography variant="h4" sx={{
                        fontSize: { xs: "1.2rem", md: "1.8rem" },
                        fontWeight: 400,
                        mb: 4,
                        opacity: 0.9
                    }}>
                        Transforming Businesses Through Innovation
                    </Typography>

                    <Typography variant="body1" sx={{
                        fontSize: { xs: "1rem", md: "1.2rem" },
                        mb: 6,
                        maxWidth: 600,
                        mx: "auto"
                    }}>
                        We specialize in Software Development, Web Design, and Intranet Development -
                        helping global businesses accelerate their digital transformation.
                    </Typography>

                    <Box sx={{
                        display: "flex",
                        gap: { xs: 1, sm: 2 },
                        justifyContent: "center",
                        flexWrap: "wrap",
                        px: { xs: 1, sm: 0 }
                    }}>
                        <Button
                            component={Link}
                            to="/services"
                            variant="contained"
                            size="large"
                            sx={{
                                fontWeight: 600,
                                fontSize: "1.1rem",
                                background: "#fff",
                                color: "#1976d2",
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    background: "#f5f5f5"
                                }
                            }}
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
                                borderColor: "rgba(255,255,255,0.5)",
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    borderColor: "#fff",
                                    bgcolor: "rgba(255,255,255,0.1)"
                                }
                            }}
                        >
                            Get Free Consultation
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Services Section */}
            <Box sx={{
                py: { xs: 6, md: 8 },
                background: '#f8f9fa',
                width: "100%",
                overflow: "hidden"
            }}>
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
                    <Typography variant="h2" sx={{
                        textAlign: "center",
                        fontWeight: 700,
                        color: "#1976d2",
                        mb: 6,
                        fontSize: { xs: "2rem", md: "2.5rem" }
                    }}>
                        Our Services
                    </Typography>

                    <Grid container spacing={{ xs: 2, md: 4 }} sx={{ width: "100%", m: 0 }}>
                        {[
                            {
                                title: "Software Development",
                                description: "Custom applications and enterprise systems built with modern technologies.",
                                icon: "💻",
                                link: "/services#software-development"
                            },
                            {
                                title: "Web Design",
                                description: "Stunning, responsive websites that engage users and drive results.",
                                icon: "🌐",
                                link: "/services#web-design"
                            },
                            {
                                title: "Intranet Development",
                                description: "Secure internal systems for streamlined communication and workflow.",
                                icon: "🔗",
                                link: "/services#intranet-development"
                            }
                        ].map((service, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Card
                                    component={Link}
                                    to={service.link}
                                    sx={{
                                        height: '100%',
                                        p: { xs: 2, md: 3 },
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'block',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        cursor: 'pointer',
                                        maxWidth: '100%',
                                        overflow: 'hidden',
                                        wordWrap: 'break-word',
                                        '&:hover': {
                                            transform: 'translateY(-6px)',
                                            boxShadow: 4,
                                            textDecoration: 'none',
                                            color: 'inherit'
                                        }
                                    }}
                                >
                                    <CardContent sx={{ overflow: 'hidden' }}>
                                        <Box sx={{ fontSize: 48, mb: 2 }}>
                                            {service.icon}
                                        </Box>
                                        <Typography variant="h5" fontWeight={600} gutterBottom color="primary">
                                            {service.title}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                            {service.description}
                                        </Typography>
                                        <Box sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 1,
                                            color: 'primary.main',
                                            fontWeight: 600,
                                            fontSize: '0.95rem'
                                        }}>
                                            Learn More
                                            <Box component="span" sx={{ fontSize: '1.2rem' }}>→</Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Client Portfolio Section */}
            <Box sx={{
                py: { xs: 6, md: 8 },
                background: 'linear-gradient(120deg, #232526 0%, #414345 100%)',
                width: "100%",
                overflow: "hidden"
            }}>
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
                    <Typography variant="h2" sx={{
                        textAlign: "center",
                        fontWeight: 800,
                        color: "#fff",
                        mb: 2,
                        fontSize: { xs: "2rem", md: "2.5rem" }
                    }}>
                        Our Global Clients
                    </Typography>
                    <Typography variant="body1" sx={{
                        textAlign: "center",
                        color: "#b0bec5",
                        fontSize: "1.2rem",
                        mb: 6,
                        maxWidth: 600,
                        mx: "auto"
                    }}>
                        Trusted by leading organizations worldwide to deliver exceptional digital solutions
                    </Typography>

                    <Grid container spacing={{ xs: 2, md: 3 }} sx={{ width: "100%", m: 0 }}>
                        {[
                            {
                                name: "Eloheem Suites",
                                url: "https://eloheemsuites.com",
                                status: "ACTIVE",
                                description: "Luxury hotel in Kwali, Abuja. Experience comfort, creativity, and perfection.",
                                industry: "Hospitality"
                            },
                            {
                                name: "Eloheem Suites Jalingo",
                                url: "https://eloheemsuites.com.ng",
                                status: "ACTIVE",
                                description: "Sister hotel to Eloheem Suites Abuja, located in Jalingo. Same brand, same excellence.",
                                industry: "Hospitality"
                            },
                            {
                                name: "Aloter",
                                url: "https://aloter.com.ng/",
                                status: "ACTIVE",
                                description: "Modern e-commerce platform for a seamless online shopping experience.",
                                industry: "E-commerce"
                            },
                            {
                                name: "THE B-I-G Spa",
                                url: "https://thebig.com.ng",
                                status: "ACTIVE",
                                description: "Abuja's premier spa for massages, facials, and holistic wellness.",
                                industry: "Wellness"
                            },
                            {
                                name: "PBC Youth Transformation Foundation",
                                url: "https://youthtransformation.org",
                                status: "ACTIVE",
                                description: "Empowering youth in Nigeria through education, skills, and community projects.",
                                industry: "Non-profit"
                            },
                            {
                                name: "Brains Estate Agency",
                                url: "https://brainsestate.com",
                                status: "ACTIVE",
                                description: "Nigeria's trusted real estate partner for affordable housing and secure investments.",
                                industry: "Real Estate"
                            },
                            {
                                name: "Eyah Hotel & Suites Makurdi",
                                url: "https://eyahshotel.com/",
                                status: "ACTIVE",
                                description: "Makurdi's top hotel for luxury rooms, event halls, gym, and fine dining.",
                                industry: "Hospitality"
                            }
                        ].map((client, index) => (
                            <Grid item xs={12} sm={6} lg={4} key={index}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'rgba(255,255,255,0.05)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 3,
                                    transition: 'all 0.3s ease',
                                    maxWidth: '100%',
                                    overflow: 'hidden',
                                    wordWrap: 'break-word',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        background: 'rgba(255,255,255,0.08)',
                                        borderColor: 'rgba(25,118,210,0.3)',
                                        boxShadow: '0 8px 32px rgba(25,118,210,0.15)'
                                    }
                                }}>
                                    <CardContent sx={{
                                        p: { xs: 2, md: 3 },
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        overflow: 'hidden'
                                    }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                            <Typography variant="h6" fontWeight={700} sx={{ color: '#fff', flex: 1, fontSize: '1.1rem' }}>
                                                {client.name}
                                            </Typography>
                                            <Chip
                                                label={client.status}
                                                size="small"
                                                sx={{
                                                    bgcolor: client.status === "ACTIVE" ? '#1b5e20' : '#424242',
                                                    color: client.status === "ACTIVE" ? '#4caf50' : '#bdbdbd',
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem'
                                                }}
                                            />
                                        </Box>

                                        <Chip
                                            label={client.industry}
                                            size="small"
                                            sx={{
                                                alignSelf: 'flex-start',
                                                bgcolor: 'rgba(25,118,210,0.2)',
                                                color: '#90caf9',
                                                fontWeight: 500,
                                                mb: 2,
                                                fontSize: '0.8rem'
                                            }}
                                        />

                                        <Typography variant="body2" sx={{
                                            color: '#e0e0e0',
                                            lineHeight: 1.6,
                                            mb: 3,
                                            flex: 1,
                                            fontSize: '0.95rem'
                                        }}>
                                            {client.description}
                                        </Typography>

                                        <Button
                                            href={client.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            variant="outlined"
                                            size="small"
                                            sx={{
                                                borderColor: 'rgba(25,118,210,0.5)',
                                                color: '#90caf9',
                                                fontWeight: 600,
                                                textTransform: 'none',
                                                borderRadius: 2,
                                                alignSelf: 'flex-start',
                                                '&:hover': {
                                                    borderColor: '#1976d2',
                                                    bgcolor: 'rgba(25,118,210,0.1)',
                                                    color: '#fff'
                                                }
                                            }}
                                        >
                                            🌐 Visit Site
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Statistics or Call to Action */}
                    <Box sx={{ textAlign: "center", mt: 6 }}>
                        <Typography variant="h6" sx={{ color: '#b0bec5', mb: 3, fontStyle: 'italic' }}>
                            Join our growing list of satisfied clients across multiple industries
                        </Typography>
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
                                borderRadius: 3,
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)",
                                    transform: "translateY(-2px)"
                                },
                                transition: "all 0.3s ease"
                            }}
                        >
                            🚀 Start Your Project
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box sx={{
                background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
                color: "#fff",
                py: { xs: 6, md: 8 },
                textAlign: "center",
                width: "100%",
                overflow: "hidden"
            }}>
                <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
                    <Typography variant="h3" sx={{
                        fontSize: { xs: "1.8rem", md: "2.5rem" },
                        fontWeight: 700,
                        mb: 3
                    }}>
                        Ready to Transform Your Business?
                    </Typography>

                    <Typography variant="h6" sx={{
                        mb: 4,
                        opacity: 0.9
                    }}>
                        Let's discuss your project and bring your vision to life.
                    </Typography>

                    <Button
                        component={Link}
                        to="/contact"
                        variant="contained"
                        size="large"
                        sx={{
                            fontWeight: 600,
                            fontSize: "1.2rem",
                            background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                            color: "#fff",
                            px: 5,
                            py: 2,
                            textTransform: "none",
                            '&:hover': {
                                background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                            }
                        }}
                    >
                        Start Your Project
                    </Button>
                </Container>
            </Box>
        </main>
    );
}
