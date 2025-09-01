import React, { useState } from "react";
import { Box, Typography, Container, Grid, Paper, Button, Card, CardContent, Chip, Alert, Divider } from "@mui/material";
import { Link } from "react-router-dom";

const openings = [
    {
        title: "Software Engineer - Full Stack",
        type: "Remote",
        level: "Mid to Senior",
        description: "Build scalable web applications and enterprise solutions using modern technologies.",
        skills: ["React", "Node.js", "Python", "PostgreSQL", "AWS"]
    },
    {
        title: "Cybersecurity Analyst",
        type: "Remote",
        level: "Senior",
        description: "Protect our clients' digital infrastructure with advanced security strategies.",
        skills: ["Security Frameworks", "Risk Assessment", "Penetration Testing", "SIEM"]
    },
    {
        title: "Technical Consultant - Cloud Solutions",
        type: "Global",
        level: "Expert",
        description: "Guide enterprise clients through digital transformation and cloud migration.",
        skills: ["AWS", "Azure", "DevOps", "Architecture Design", "Client Relations"]
    },
    {
        title: "Data Scientist - AI & ML",
        type: "Remote",
        level: "Mid to Senior",
        description: "Develop AI-powered solutions and machine learning models for automation.",
        skills: ["Python", "TensorFlow", "PyTorch", "Statistics", "Data Visualization"]
    },
    {
        title: "Product Manager",
        type: "Hybrid",
        level: "Senior",
        description: "Drive product strategy and roadmap for our software solutions portfolio.",
        skills: ["Product Strategy", "Agile", "Market Research", "Stakeholder Management"]
    }
];

export default function Careers() {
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
                        Careers at <span style={{ color: '#90caf9' }}>CODE-SNIPPET</span>
                    </Typography>
                    <Typography variant="h5" fontWeight={500} color="#e3f2fd" mb={3} sx={{ letterSpacing: 0.5 }}>
                        Join Our Fully Distributed Team
                    </Typography>
                    <Typography variant="body1" sx={{
                        maxWidth: 750,
                        mx: 'auto',
                        mb: 4,
                        color: '#e3f2fd',
                        fontSize: '1.18rem',
                        lineHeight: 1.7
                    }}>
                        Build the future of software development, web design, and intranet solutions with a global team that values innovation, integrity, and collaboration. Experience true work-life balance in our remote-first environment.
                    </Typography>
                    <Alert severity="info" sx={{
                        maxWidth: 600,
                        mx: 'auto',
                        mb: 3,
                        bgcolor: 'rgba(255,255,255,0.15)',
                        color: '#fff',
                        '& .MuiAlert-icon': { color: '#90caf9' }
                    }}>
                        <Typography variant="body1" fontWeight={600}>
                            🔒 Applications Currently Closed - Stay tuned for future opportunities!
                        </Typography>
                    </Alert>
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
                        Get Notified About Openings
                    </Button>
                </Container>
            </Box>

            {/* Why Work With Us Section */}
            <Box sx={{ py: 6, background: 'linear-gradient(120deg, #232526 0%, #414345 100%)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" fontWeight={700} textAlign="center" mb={6} color="#fff">
                        Why Choose CODE-SNIPPET?
                    </Typography>
                    <Grid container spacing={4}>
                        {[
                            {
                                icon: "public",
                                title: "Global Collaboration",
                                desc: "Work with passionate professionals from around the world, bringing diverse perspectives to every project."
                            },
                            {
                                icon: "rocket_launch",
                                title: "Cutting-Edge Projects",
                                desc: "Build innovative solutions using the latest technologies in AI, cloud computing, and cybersecurity."
                            },
                            {
                                icon: "school",
                                title: "Continuous Learning",
                                desc: "Access global mentorship, training programs, and opportunities to grow your expertise."
                            },
                            {
                                icon: "home_work",
                                title: "Remote-First Culture",
                                desc: "Enjoy ultimate flexibility with our distributed work model and work-life balance focus."
                            },
                            {
                                icon: "diversity_3",
                                title: "Inclusive Environment",
                                desc: "Join a team committed to diversity, equity, and inclusion where everyone's voice matters."
                            },
                            {
                                icon: "trending_up",
                                title: "Career Growth",
                                desc: "Advance your career with competitive benefits, wellness programs, and leadership opportunities."
                            }
                        ].map((benefit, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                    boxShadow: 3,
                                    transition: 'transform 0.3s ease',
                                    '&:hover': { transform: 'translateY(-4px)' }
                                }}>
                                    <CardContent sx={{ p: 4, textAlign: 'center' }}>
                                        <span className="material-icons" style={{
                                            fontSize: 48,
                                            color: '#1976d2',
                                            marginBottom: 16,
                                            display: 'block'
                                        }}>
                                            {benefit.icon}
                                        </span>
                                        <Typography variant="h5" fontWeight={700} gutterBottom color="primary">
                                            {benefit.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{
                                            color: '#555',
                                            fontSize: '1.05rem',
                                            lineHeight: 1.6
                                        }}>
                                            {benefit.desc}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Current Openings Section */}
            <Box sx={{ py: 6, background: 'linear-gradient(120deg, #f8f9fa 0%, #e9ecef 100%)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" fontWeight={700} textAlign="center" mb={2}>
                        Current Opportunities
                    </Typography>
                    <Typography variant="body1" textAlign="center" mb={6} color="#666" sx={{ fontSize: '1.1rem' }}>
                        While applications are currently closed, here are the types of roles we typically hire for:
                    </Typography>
                    <Grid container spacing={4}>
                        {openings.map((job, index) => (
                            <Grid item xs={12} md={6} key={index}>
                                <Card sx={{
                                    height: '100%',
                                    boxShadow: 3,
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 6
                                    },
                                    opacity: 0.7
                                }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                            <Typography variant="h5" fontWeight={700} color="primary" sx={{ flex: 1 }}>
                                                {job.title}
                                            </Typography>
                                            <Chip
                                                label="Closed"
                                                size="small"
                                                sx={{
                                                    bgcolor: '#f44336',
                                                    color: '#fff',
                                                    fontWeight: 600
                                                }}
                                            />
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                            <Chip label={job.type} size="small" color="primary" variant="outlined" />
                                            <Chip label={job.level} size="small" color="secondary" variant="outlined" />
                                        </Box>
                                        <Typography variant="body1" sx={{ mb: 3, color: '#555', lineHeight: 1.6 }}>
                                            {job.description}
                                        </Typography>
                                        <Divider sx={{ my: 2 }} />
                                        <Typography variant="subtitle2" fontWeight={600} mb={1} color="primary">
                                            Key Skills:
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                            {job.skills.map((skill, skillIndex) => (
                                                <Chip
                                                    key={skillIndex}
                                                    label={skill}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: '#e3f2fd',
                                                        color: '#1976d2',
                                                        fontSize: '0.85rem'
                                                    }}
                                                />
                                            ))}
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Work Culture Section */}
            <Box sx={{ py: 6, background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff' }}>
                <Container maxWidth="md">
                    <Card sx={{ p: 6, textAlign: 'center', background: 'rgba(255,255,255,0.95)' }}>
                        <Typography variant="h3" fontWeight={700} mb={4} color="primary">
                            Our Work Culture
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 3, color: '#555', fontSize: '1.1rem', lineHeight: 1.7 }}>
                            At <b>CODE-SNIPPET</b>, we believe in the power of collaboration, creativity, and mutual respect. Our global team works seamlessly together, bringing diverse perspectives that fuel innovation. Whether you're working remotely or from a co-working space, we foster an inclusive environment that encourages new ideas, creative solutions, and teamwork.
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 4, color: '#555', fontSize: '1.1rem', lineHeight: 1.7 }}>
                            We support our team members in achieving both their professional and personal goals, offering competitive benefits, wellness programs, and opportunities to grow within the company.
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
                                px: 4,
                                py: 1.5,
                                textTransform: "none",
                                '&:hover': {
                                    background: "linear-gradient(90deg, #1565c0 60%, #388e3c 100%)"
                                }
                            }}
                            endIcon={<span className="material-icons">notifications</span>}
                        >
                            Stay Updated on Opportunities
                        </Button>
                    </Card>
                </Container>
            </Box>
        </main>
    );
}