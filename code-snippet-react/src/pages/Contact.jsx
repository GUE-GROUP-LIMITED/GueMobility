import React, { useState } from "react";
import { Box, Typography, Container, TextField, Button, Grid, Card, CardContent, Alert, Divider, Chip } from "@mui/material";
import FAQ from "../components/FAQ";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Here you would handle sending the form data
    };

    return (
        <main>
            {/* Hero Section */}
            <Box sx={{
                background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)',
                color: '#fff',
                py: 8,
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Abstract background shapes */}
                <div style={{
                    position: "absolute",
                    top: -50,
                    left: -80,
                    width: 300,
                    height: 300,
                    background: "linear-gradient(135deg, #43a047 0%, #1976d2 100%)",
                    opacity: 0.08,
                    borderRadius: "50%",
                    filter: "blur(6px)"
                }} />
                <div style={{
                    position: "absolute",
                    bottom: -70,
                    right: -70,
                    width: 250,
                    height: 250,
                    background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)",
                    opacity: 0.06,
                    borderRadius: "50%",
                    filter: "blur(6px)"
                }} />

                <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
                    <Typography variant="h2" fontWeight={800} letterSpacing={2} mb={2} sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
                        Get in <span style={{ color: '#90caf9' }}>Touch</span>
                    </Typography>
                    <Typography variant="h5" fontWeight={500} color="#e3f2fd" mb={3} sx={{ letterSpacing: 0.5 }}>
                        Let's Build Something Amazing Together
                    </Typography>
                    <Typography variant="body1" sx={{
                        maxWidth: 750,
                        mx: 'auto',
                        mb: 4,
                        color: '#e3f2fd',
                        fontSize: '1.18rem',
                        lineHeight: 1.7
                    }}>
                        Ready to start your next project or have questions about our services? Our global team is here to help you achieve your business goals with innovative software solutions.
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                        <Chip
                            label="24/7 Global Support"
                            sx={{
                                bgcolor: '#43a047',
                                color: '#fff',
                                fontWeight: 600
                            }}
                            icon={<span className="material-icons" style={{ fontSize: '18px', color: '#fff' }}>support</span>}
                        />
                        <Chip
                            label="Fast Response"
                            sx={{
                                bgcolor: '#1976d2',
                                color: '#fff',
                                fontWeight: 600
                            }}
                            icon={<span className="material-icons" style={{ fontSize: '18px', color: '#fff' }}>bolt</span>}
                        />
                    </Box>
                </Container>
            </Box>

            {/* Contact Form & Details Section */}
            <Box sx={{ py: 6, background: 'linear-gradient(120deg, #232526 0%, #414345 100%)' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4}>
                        {/* Contact Form */}
                        <Grid item xs={12} md={7}>
                            <Card sx={{
                                boxShadow: 3,
                                background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                height: '100%'
                            }}>
                                <CardContent sx={{ p: 5 }}>
                                    <Typography variant="h4" fontWeight={700} gutterBottom color="primary" sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        mb: 3
                                    }}>
                                        <span className="material-icons">mail</span>
                                        Send Us a Message
                                    </Typography>
                                    {submitted ? (
                                        <Alert severity="success" sx={{ p: 3, fontSize: '1.1rem' }}>
                                            <Typography variant="h6" fontWeight={600} gutterBottom>
                                                Thank You!
                                            </Typography>
                                            <Typography variant="body1">
                                                Your message has been sent successfully. We'll get back to you within 24 hours.
                                            </Typography>
                                        </Alert>
                                    ) : (
                                        <form onSubmit={handleSubmit}>
                                            <TextField
                                                label="Full Name"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                fullWidth
                                                required
                                                margin="normal"
                                                sx={{ mb: 3 }}
                                                variant="outlined"
                                            />
                                            <TextField
                                                label="Email Address"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                fullWidth
                                                required
                                                margin="normal"
                                                sx={{ mb: 3 }}
                                                variant="outlined"
                                            />
                                            <TextField
                                                label="Your Message"
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                fullWidth
                                                required
                                                margin="normal"
                                                multiline
                                                rows={5}
                                                sx={{ mb: 4 }}
                                                variant="outlined"
                                                placeholder="Tell us about your project, questions, or how we can help you..."
                                            />
                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                fullWidth
                                                sx={{
                                                    fontWeight: 600,
                                                    fontSize: "1.1rem",
                                                    background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                                                    color: "#fff",
                                                    borderRadius: 2,
                                                    py: 1.5,
                                                    textTransform: "none",
                                                    '&:hover': {
                                                        background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                                                    }
                                                }}
                                                endIcon={<span className="material-icons">send</span>}
                                            >
                                                Send Message
                                            </Button>
                                        </form>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Contact Information */}
                        <Grid item xs={12} md={5}>
                            <Card sx={{
                                boxShadow: 3,
                                background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                height: '100%'
                            }}>
                                <CardContent sx={{ p: 5 }}>
                                    <Typography variant="h4" fontWeight={700} gutterBottom color="primary" sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        mb: 3
                                    }}>
                                        <span className="material-icons">contact_support</span>
                                        Contact Information
                                    </Typography>

                                    <Typography variant="body1" sx={{ mb: 4, color: '#555', fontSize: '1.05rem', lineHeight: 1.7 }}>
                                        Founded in 2020, <b>CODE-SNIPPET LIMITED</b> operates as a remote-first, globally distributed company. Our team spans multiple time zones, ensuring seamless support and collaboration for clients worldwide.
                                    </Typography>

                                    {/* Email */}
                                    <Box sx={{
                                        p: 3,
                                        bgcolor: '#f8f9fa',
                                        borderRadius: 2,
                                        borderLeft: 4,
                                        borderLeftColor: '#1976d2',
                                        mb: 3,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <span className="material-icons" style={{ color: '#1976d2', fontSize: '28px' }}>
                                            email
                                        </span>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
                                                Email Us
                                            </Typography>
                                            <Typography variant="body1" color="#666">
                                                <a href="mailto:info@codesnippet.com" style={{
                                                    color: '#1976d2',
                                                    textDecoration: 'none',
                                                    fontWeight: 600
                                                }}>
                                                    info@codesnippet.com
                                                </a>
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* WhatsApp */}
                                    <Box sx={{
                                        p: 3,
                                        bgcolor: '#f8f9fa',
                                        borderRadius: 2,
                                        borderLeft: 4,
                                        borderLeftColor: '#25d366',
                                        mb: 3,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <span className="material-icons" style={{ color: '#25d366', fontSize: '28px' }}>
                                            chat
                                        </span>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
                                                WhatsApp
                                            </Typography>
                                            <Typography variant="body1" color="#666">
                                                <a href="https://wa.me/2347046952003?text=Hello%20CODE-SNIPPET%20LIMITED,%20I%20would%20like%20to%20discuss%20a%20project%20with%20you." target="_blank" rel="noopener noreferrer" style={{
                                                    color: '#25d366',
                                                    textDecoration: 'none',
                                                    fontWeight: 600,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px'
                                                }}>
                                                    <span className="material-icons" style={{ fontSize: '18px' }}>call</span>
                                                    Chat on WhatsApp
                                                </a>
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Global Presence */}
                                    <Box sx={{
                                        p: 3,
                                        bgcolor: '#f8f9fa',
                                        borderRadius: 2,
                                        borderLeft: 4,
                                        borderLeftColor: '#43a047',
                                        mb: 3,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <span className="material-icons" style={{ color: '#43a047', fontSize: '28px' }}>
                                            public
                                        </span>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
                                                Global Presence
                                            </Typography>
                                            <Typography variant="body2" color="#666">
                                                Remote-first company serving clients worldwide
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Response Time */}
                                    <Box sx={{
                                        p: 3,
                                        bgcolor: '#f8f9fa',
                                        borderRadius: 2,
                                        borderLeft: 4,
                                        borderLeftColor: '#ff9800',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <span className="material-icons" style={{ color: '#ff9800', fontSize: '28px' }}>
                                            schedule
                                        </span>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
                                                Response Time
                                            </Typography>
                                            <Typography variant="body2" color="#666">
                                                We typically respond within 24 hours
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* FAQ Section */}
            <Box sx={{ py: 6, background: 'linear-gradient(120deg, #f8f9fa 0%, #e9ecef 100%)' }}>
                <Container maxWidth="md">
                    <FAQ />
                </Container>
            </Box>
        </main>
    );
}