import React, { useState } from "react";
import { Box, Typography, Container, TextField, Button, Grid, Paper, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PublicIcon from "@mui/icons-material/Public";
import SendIcon from "@mui/icons-material/Send";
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
            <Box sx={{ background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff', py: 8, textAlign: 'center' }}>
                <Container maxWidth="md">
                    <Typography variant="h2" fontWeight={800} letterSpacing={2} mb={2} sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
                        Contact Us
                    </Typography>
                    <Typography variant="h6" sx={{ maxWidth: 600, mx: 'auto', mb: 2 }}>
                        Ready to start your next project or have questions about our services? Fill out the form below or reach out to us directly. Our team is here to help you achieve your business goals with innovative software solutions.
                    </Typography>
                </Container>
            </Box>

            {/* Contact Form & Details Section */}
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={3} sx={{ p: 4 }}>
                            <Typography variant="h5" fontWeight={700} mb={2}>
                                Send Us a Message
                            </Typography>
                            {submitted ? (
                                <Typography color="success.main" variant="body1">Thank you for reaching out! We'll get back to you soon.</Typography>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <TextField
                                        label="Name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        margin="normal"
                                    />
                                    <TextField
                                        label="Email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        margin="normal"
                                    />
                                    <TextField
                                        label="Message"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        margin="normal"
                                        multiline
                                        rows={5}
                                    />
                                    <Box textAlign="center" mt={2}>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            size="large"
                                            endIcon={<SendIcon />}
                                        >
                                            Send Message
                                        </Button>
                                    </Box>
                                </form>
                            )}
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={3} sx={{ p: 4, height: '100%' }}>
                            <Typography variant="h5" fontWeight={700} mb={2}>
                                Our Global Contact Details
                            </Typography>
                            <Typography variant="body1" mb={2}>
                                Founded in 2020, CODE-SNIPPET LIMITED has evolved into a remote-first, globally distributed company. Our team operates across multiple time zones, ensuring seamless support and collaboration for clients worldwide. Reach out to us through the following channels:
                            </Typography>
                                            <List>
                                                <ListItem>
                                                    <ListItemIcon><EmailIcon color="primary" /></ListItemIcon>
                                                    <ListItemText primary="Email" secondary={<a href="mailto:info@codesnippet.com">info@codesnippet.com</a>} />
                                                </ListItem>
                                            </List>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>


            {/* FAQ Section */}
            <Container maxWidth="md" sx={{ py: 6 }}>
                <FAQ />
            </Container>
        </main>
    );
}