import { Link } from "react-router-dom";
import { Typography, Card, CardContent, Grid, Box, Button, Container, Divider } from "@mui/material";
import logo from "../assets/logo.png";

export default function About() {
    return (
        <main>
            {/* Hero */}
            <Box sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 12 }, textAlign: 'center', minHeight: { xs: 420, md: 520 } }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
                        <Box component="img" src={logo} alt="GUE Engineering logo" sx={{ width: { xs: 100, md: 120 }, height: 'auto', background: 'transparent', p: 1, borderRadius: 1 }} />
                        <Box>
                            <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                    >
                        GUE ENGINEERING LIMITED
                    </Typography>
                            <Typography variant="h5" sx={{ fontWeight: 500, opacity: 0.95, mt: 1 }}>
                                Engineering & Technology | Manufacturing Support | Systems Integration | Automation | Technical Training
                            </Typography>
                        </Box>
                    </Box>

                    <Typography variant="body1" sx={{ mt: 4, maxWidth: 900, mx: 'auto', color: 'var(--hero-text)', fontSize: '1.05rem' }}>
                        We combine engineering expertise, practical manufacturing experience and software-driven systems to help MSMEs and enterprises modernize, scale and comply with ESG best practices. Our multidisciplinary teams design, implement and support solutions that improve productivity, reduce waste, and build resilient operations.
                    </Typography>
                </Container>
            </Box>

            {/* Capabilities */}
            <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 4, color: 'var(--hero-text)' }}>What We Do</Typography>

                    <Grid container spacing={3} justifyContent="center">
                        {[{
                            title: 'Systems Integration & Automation',
                            body: 'PLC/SCADA, industrial IoT and control systems integration to automate processes and improve operational reliability.'
                        }, {
                            title: 'Engineering & Manufacturing Support',
                            body: 'Process engineering, prototyping, production optimization and hands-on shop-floor support for MSMEs and manufacturers.'
                        }, {
                            title: 'Software & Systems Development',
                            body: 'Custom software, embedded systems and enterprise tooling that connects OT and IT for better decision-making.'
                        }, {
                            title: 'Technical Training & Capacity Building',
                            body: 'Practical training programs for engineers and technicians that drive measurable performance improvements.'
                        }].map((c, idx) => (
                            <Grid item xs={12} md={6} lg={3} key={idx}>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                                    <Card elevation={1} sx={{ width: '100%', maxWidth: 340, display: 'flex', flexDirection: 'column', p: 2, background: 'var(--card-bg)', textAlign: 'center' }}>
                                        <CardContent sx={{ p: 0 }}>
                                            <Typography variant="h6" fontWeight={700} sx={{ mb: 1, color: 'var(--hero-text)' }}>{c.title}</Typography>
                                            <Typography variant="body2" sx={{ color: 'var(--hero-text)' }}>{c.body}</Typography>
                                        </CardContent>
                                    </Card>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ textAlign: 'center', mt: 5 }}>
                        <Button component={Link} to="/services" variant="contained" sx={{ textTransform: 'none', px: 4, py: 1.5 }}>Explore Services</Button>
                    </Box>
                </Container>
            </Box>

            {/* Sectors & ESG */}
            <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center" justifyContent="center">
                        <Grid item xs={12} md={6}>
                            <Box sx={{ textAlign: 'center', mx: 'auto' }}>
                                <Typography variant="h4" fontWeight={700} sx={{ mb: 2, color: 'var(--hero-text)' }}>Sectors We Serve</Typography>
                                <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)', maxWidth: 560, mx: 'auto' }}>Industrial manufacturing, agro-processing, energy, utilities, pharmaceuticals, and MSME value chains. We design solutions that are practical, maintainable and optimised for local conditions.</Typography>

                                <Typography variant="h6" fontWeight={700} sx={{ mt: 3, color: 'var(--hero-text)' }}>ESG & Quality</Typography>
                                <Typography variant="body2" sx={{ color: 'var(--hero-text)', maxWidth: 560, mx: 'auto' }}>We embed resource-efficiency, safety and regulatory compliance into every project. Our solutions help clients reduce emissions, minimize waste, and improve worker safety while achieving performance goals.</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Card sx={{ p: 2, maxWidth: 420, width: '100%' }}>
                                    <CardContent>
                                        <Typography variant="h6" fontWeight={700}>Our Approach</Typography>
                                        <Divider sx={{ my: 2 }} />
                                        <Grid container spacing={1}>
                                            {[
                                                ['Assess', 'Site surveys, data collection and stakeholder alignment.'],
                                                ['Design', 'Practical engineering, controls and software design.'],
                                                ['Implement', 'Commissioning, integration and on-site delivery.'],
                                                ['Train & Support', 'Hands-on training, documentation and long-term support.']
                                            ].map((row, i) => (
                                                <Grid item xs={12} key={i}>
                                                    <Typography variant="subtitle1" fontWeight={700}>{row[0]}</Typography>
                                                    <Typography variant="body2" color="text.secondary">{row[1]}</Typography>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Milestones + CTA */}
            <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>Milestones</Typography>
                    <Typography variant="body2" sx={{ maxWidth: 900, mx: 'auto', mb: 3 }}>Started as a small engineering practice, we expanded into manufacturing and systems integration and today support MSMEs and larger enterprises with end-to-end engineering solutions and training.</Typography>

                    <Grid container spacing={2} justifyContent="center" sx={{ mb: 4 }}>
                        {[['2020', 'Company founded with focus on engineering & software'], ['2022', 'Expanded into manufacturing support & integration'], ['2024', 'Launched technical training programs']].map((m, i) => (
                            <Grid item xs={12} md={4} key={i}>
                                <Card sx={{ p: 2, textAlign: 'left' }}>
                                    <Typography variant="h6" fontWeight={800}>{m[0]}</Typography>
                                    <Typography variant="body2" color="text.secondary">{m[1]}</Typography>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Button component={Link} to="/contact" variant="contained" sx={{ textTransform: 'none', px: 5, py: 1.5 }}>Contact Our Team</Button>
                </Container>
            </Box>
        </main>
    );
}
