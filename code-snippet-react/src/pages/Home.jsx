import { Typography, Card, CardContent, Grid, Box, Button, Container } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <Box sx={{
                background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)",
                color: "#fff",
                py: { xs: 8, md: 12 },
                textAlign: "center",
                minHeight: { xs: 400, md: 500 }
            }}>
                <Container maxWidth="lg">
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

                    <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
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
            <Box sx={{ py: 8, background: '#f8f9fa' }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{
                        textAlign: "center",
                        fontWeight: 700,
                        color: "#1976d2",
                        mb: 6,
                        fontSize: { xs: "2rem", md: "2.5rem" }
                    }}>
                        Our Services
                    </Typography>

                    <Grid container spacing={4}>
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
                                        p: 3,
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'block',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        cursor: 'pointer',
                                        '&:hover': {
                                            transform: 'translateY(-6px)',
                                            boxShadow: 4,
                                            textDecoration: 'none',
                                            color: 'inherit'
                                        }
                                    }}
                                >
                                    <CardContent>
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

            {/* CTA Section */}
            <Box sx={{
                background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
                color: "#fff",
                py: 8,
                textAlign: "center"
            }}>
                <Container maxWidth="md">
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
