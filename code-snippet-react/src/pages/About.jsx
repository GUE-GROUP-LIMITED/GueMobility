import { Link } from "react-router-dom";

import { Typography, Card, CardContent, CardMedia, Grid, Box, Button, Divider } from "@mui/material";
import logo from "../assets/logo.png";

export default function About() {
    return (
        <main>
            <Box sx={{ background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff', py: 8, textAlign: 'center' }}>
                <Typography variant="h2" fontWeight={800} letterSpacing={2} mb={2} sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
                    About CODE-SNIPPET LIMITED
                </Typography>
                <Typography variant="h5" fontWeight={500} color="#e3f2fd" mb={3}>
                    Innovating with Code, Securing with Intelligence
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 700, mx: 'auto', mb: 4, color: '#e3f2fd', fontSize: '1.18rem' }}>
                    CODE-SNIPPET began as <b>CODE-SNIPPET ENTERPRISE</b> (RC 3167539), registered on August 24, 2020. In 2025, we upgraded to <b>CODE-SNIPPET LIMITED</b> (RC 8342226), a private company limited by shares, registered on March 17, 2025. Our nature of business is <b>Software Development, Web Design And Intranet Development</b>. Operating as a fully remote organization, we leverage global talent and cutting-edge technology to deliver exceptional results. Our mission is to empower businesses with innovative technology and secure their digital future.
                </Typography>
            </Box>
            <Box sx={{ py: 6, background: 'linear-gradient(120deg, #232526 0%, #414345 100%)' }}>
                <Grid container spacing={4} justifyContent="center" alignItems="stretch" sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3 }}>
                            <CardMedia
                                component="img"
                                image={logo}
                                alt="About Us"
                                sx={{ objectFit: 'contain', maxHeight: 180, p: 3, background: '#fff' }}
                            />
                            <CardContent>
                                <Typography variant="h5" fontWeight={700} gutterBottom>Who We Are</Typography>
                                <Typography variant="body1" sx={{ mb: 2 }}>
                                    Founded in 2020, CODE-SNIPPET LIMITED has quickly earned a reputation for delivering cutting-edge software solutions and robust cybersecurity expertise. With a strong commitment to innovation, security, and excellence, we help businesses across the globe embrace technology with confidence.
                                </Typography>
                                <Typography variant="body1">
                                    Operating as a fully remote organization, we leverage global talent and cutting-edge technology to deliver exceptional results for our clients. Our distributed team model enables us to provide 24/7 support, access world-class expertise, and maintain cost-effective operations while delivering enterprise-grade software solutions and cybersecurity services worldwide.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3 }}>
                            <CardContent>
                                <Typography variant="h5" fontWeight={700} gutterBottom>Our Mission</Typography>
                                <Typography variant="body1" sx={{ mb: 2 }}>
                                    To empower businesses with innovative, scalable technology solutions and ensure their digital security through comprehensive cybersecurity strategies. We work hand-in-hand with clients to ensure their digital infrastructure is secure, resilient, and future-proof.
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="h5" fontWeight={700} gutterBottom>Our Vision</Typography>
                                <Typography variant="body1" sx={{ mb: 2 }}>
                                    To be recognized as a global leader in software and cybersecurity, driving technological advancement while fostering a secure, interconnected world.
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="h5" fontWeight={700} gutterBottom>Milestones</Typography>
                                <ul style={{ paddingLeft: 18, margin: 0, color: '#333', fontSize: '1rem', fontWeight: 500, lineHeight: 1.6 }}>
                                    <li style={{ marginBottom: 8 }}>🔹 <b>2020:</b> Registered as <b>CODE-SNIPPET ENTERPRISE</b> (RC 3167539) on August 24, 2020.</li>
                                    <li style={{ marginBottom: 8 }}>🔹 <b>2025:</b> Upgraded to <b>CODE-SNIPPET LIMITED</b> (RC 8342226), registered on March 17, 2025.</li>
                                    <li style={{ marginBottom: 8 }}>🔹 <b>Nature of Business:</b> Software Development, Web Design And Intranet Development.</li>
                                    <li style={{ marginBottom: 8 }}>🔹 Global Reach – Serving clients across diverse industries worldwide.</li>
                                    <li style={{ marginBottom: 8 }}>🔹 Industry Recognition – Consistently recognized for excellence in software solutions and cybersecurity.</li>
                                    <li style={{ marginBottom: 8 }}>🔹 Training Excellence – Delivering cutting-edge training programs to empower organizations to secure their digital assets.</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
            <Box sx={{ py: 5, background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff', textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={700} mb={2}>Join Us in Shaping the Future</Typography>
                <Typography variant="body1" sx={{ mb: 3, fontSize: '1.15rem', color: '#e3f2fd' }}>
                    Partner with CODE-SNIPPET to innovate, secure, and grow your business. Let’s achieve your goals together.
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
                    Contact Us
                </Button>
            </Box>
        </main>

    );
}
