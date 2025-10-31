import { Typography, Card, CardContent, Grid, Box, Button, Container } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <Box sx={{
                background: 'var(--hero-bg)',
                color: 'var(--hero-text)',
                py: { xs: 8, md: 12 },
                textAlign: "center",
                minHeight: { xs: 400, md: 500 }
            }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 3 }}
                    >
                        GUE ENGINEERING LIMITED
                    </Typography>

                    <Typography variant="h4" sx={{
                        fontSize: { xs: "1.2rem", md: "1.8rem" },
                        fontWeight: 400,
                        mb: 4,
                        opacity: 0.9
                    }}>
                        Engineering Solutions for Industry and Technology
                    </Typography>

                    <Typography variant="body1" sx={{
                        fontSize: { xs: "1rem", md: "1.2rem" },
                        mb: 6,
                        maxWidth: 600,
                        mx: "auto"
                    }}>
                        We deliver engineering, systems integration, automation, manufacturing support, and professional IT training to help businesses grow sustainably.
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
                                background: "var(--card-bg)",
                                color: 'var(--accent-1)',
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    background: 'var(--btn-outline-hover-bg)'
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
                                color: 'var(--chip-text)',
                                borderColor: 'var(--outline-weak)',
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    borderColor: 'var(--chip-text)',
                                    bgcolor: 'var(--btn-outline-hover-bg)'
                                }
                            }}
                        >
                            Get Free Consultation
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Services Section */}
                    <Box sx={{ py: 8, background: 'var(--section-bg)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{
                        textAlign: "center",
                        fontWeight: 700,
                                color: 'var(--accent-1)',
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
                                icon: "💻"
                            },
                            {
                                title: "Web Design",
                                description: "Stunning, responsive websites that engage users and drive results.",
                                icon: "🌐"
                            },
                            {
                                title: "Intranet Development",
                                description: "Secure internal systems for streamlined communication and workflow.",
                                icon: "🔗"
                            }
                        ].map((service, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Card sx={{
                                    height: '100%',
                                    p: 3,
                                    textAlign: 'center',
                                    transition: 'transform 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 3
                                    }
                                }}>
                                    <CardContent>
                                        <Box sx={{ fontSize: 48, mb: 2 }}>
                                            {service.icon}
                                        </Box>
                                        <Typography variant="h5" fontWeight={600} gutterBottom color="primary">
                                            {service.title}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary">
                                            {service.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box sx={{
                background: 'var(--section-bg)',
                color: 'var(--hero-text)',
                py: 8,
                textAlign: "center"
            }}>
                <Container maxWidth="md">
                    <Typography variant="h3" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 3 }}>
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
                            background: 'var(--btn-grad)',
                            color: 'var(--chip-text)',
                            px: 5,
                            py: 2,
                            textTransform: "none",
                            '&:hover': {
                                background: 'var(--btn-grad-hover)'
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
