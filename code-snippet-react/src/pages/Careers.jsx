import React, { useState } from "react";
import { Box, Typography, Container, Grid, Paper, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import SendIcon from "@mui/icons-material/Send";

const openings = [
    "Software Engineer - Full Stack (Remote)",
    "Cybersecurity Analyst (Remote, EU and US-based preferred)",
    "Technical Consultant - Cloud Solutions (Global)",
    "Data Scientist - AI and Machine Learning (Remote)",
    "Product Manager (Hybrid, Global)"
];

export default function Careers() {
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", job: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Here you would handle sending the form data
    };

    const handleClose = () => {
        setModalOpen(false);
        setSubmitted(false);
        setForm({ name: "", email: "", job: "", message: "" });
    };

    return (
        <main>
            {/* Hero Section */}
            <Box sx={{ background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff', py: 8, textAlign: 'center' }}>
                <Container maxWidth="md">
                    <Typography variant="h2" fontWeight={800} letterSpacing={2} mb={2} sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
                        Careers at CODE-SNIPPET LIMITED
                    </Typography>
                    <Typography variant="h5" fontWeight={500} mb={2}>
                        Fully Distributed Workplace
                    </Typography>
                    <Typography variant="h6" sx={{ maxWidth: 700, mx: 'auto', mb: 2 }}>
                        Join our remote-first team and help build the future of software development, web design, and intranet solutions. We value innovation, integrity, and collaboration.
                    </Typography>
                                <Button variant="contained" size="large" endIcon={<SendIcon />} disabled>
                                    Applications Closed
                                </Button>
                </Container>
            </Box>

            {/* Why Work With Us & Openings */}
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={3} sx={{ p: 4, height: '100%' }}>
                            <Typography variant="h5" fontWeight={700} mb={2}>
                                Why Work With Us?
                            </Typography>
                            <List>
                                <ListItem>
                                    <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                    <ListItemText primary="Collaborate with passionate professionals worldwide." />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                    <ListItemText primary="Innovative, cutting-edge projects in tech." />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                    <ListItemText primary="Continuous learning and global mentorship." />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                    <ListItemText primary="Flexible, remote work environment." />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                    <ListItemText primary="Commitment to diversity, equity, and inclusion." />
                                </ListItem>
                            </List>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={3} sx={{ p: 4, height: '100%' }}>
                            <Typography variant="h5" fontWeight={700} mb={2}>
                                Current Openings
                            </Typography>
                            <List>
                                {openings.map((job) => (
                                    <ListItem key={job}>
                                        <ListItemIcon><WorkOutlineIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={job} />
                                    </ListItem>
                                ))}
                            </List>
                                            <Box textAlign="center" mt={2}>
                                                <Button variant="outlined" endIcon={<SendIcon />} disabled>
                                                    Applications Closed
                                                </Button>
                                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            {/* Application Modal removed: applications are closed */}

            {/* Work Culture Section */}
            <Container maxWidth="md" sx={{ py: 6 }}>
                <Paper elevation={2} sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={700} mb={2}>
                        Our Work Culture
                    </Typography>
                    <Typography variant="body1" mb={2}>
                        At CODE-SNIPPET, we believe in the power of collaboration, creativity, and mutual respect. Our global team works seamlessly together, bringing diverse perspectives that fuel innovation. Whether you're working remotely or from a co-working space, we foster an inclusive environment that encourages new ideas, creative solutions, and teamwork.
                    </Typography>
                    <Typography variant="body1">
                        We support our team members in achieving both their professional and personal goals, offering competitive benefits, wellness programs, and opportunities to grow within the company.
                    </Typography>
                </Paper>
            </Container>
        </main>
    );
}