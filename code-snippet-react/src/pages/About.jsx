import { Link } from "react-router-dom";
import { Typography, Card, CardContent, Grid, Box, Button, Container, Divider } from "@mui/material";
import logo from "../assets/logo.png";
import aboutCityImage from '../assets/hero/about-city.jpg';
import aboutTerrainImage from '../assets/hero/about-terrain.jpg';

const aboutHeroImages = [
    {
        src: aboutCityImage,
        alt: 'Nairobi skyline with green landscape',
        label: 'Urban Mobility Context',
    },
    {
        src: aboutTerrainImage,
        alt: 'Blyde River Canyon landscape in South Africa',
        label: 'African Operations Terrain',
    },
];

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
                                Engineering, Mobility and Industrial Technical Services
                            </Typography>
                        </Box>
                    </Box>

                    <Typography variant="body1" sx={{ mt: 4, maxWidth: 900, mx: 'auto', color: 'var(--hero-text)', fontSize: '1.05rem' }}>
                        We combine engineering expertise with practical mobility and industrial experience to help clients improve reliability, modernize transport assets, and strengthen production operations. Our teams deliver solutions that reduce downtime, improve safety, and extend equipment life.
                    </Typography>

                    <Grid container spacing={2} sx={{ mt: 2 }}>
                        {aboutHeroImages.map((image) => (
                            <Grid item xs={12} md={6} key={image.label}>
                                <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', minHeight: { xs: 170, md: 220 }, border: '1px solid rgba(47,111,159,0.25)' }}>
                                    <Box component="img" src={image.src} alt={image.alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: { xs: 170, md: 220 } }} />
                                    <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: 1.2, background: 'linear-gradient(to top, rgba(12,25,32,0.68), rgba(12,25,32,0))' }}>
                                        <Typography variant="subtitle2" sx={{ color: '#f4fbff', fontWeight: 700 }}>{image.label}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Capabilities */}
            <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 4, color: 'var(--hero-text)' }}>What We Do</Typography>

                    <Grid container spacing={3} justifyContent="center">
                        {[{
                            title: 'Automotive Engineering',
                            body: 'Vehicle diagnostics, systems engineering, performance improvement and reliability services for transport and fleet assets.'
                        }, {
                            title: 'Vehicle Refurbishment & Upgrading',
                            body: 'Refurbishment and modernization programs that restore transport assets and improve operational readiness.'
                        }, {
                            title: 'Industrial Engineering Services',
                            body: 'Technical production support, reliability improvement and maintenance-focused engineering for industrial operations.'
                        }, {
                            title: 'Equipment & Technical Procurement',
                            body: 'Specification, sourcing and technical procurement support for equipment, spares and operational tools.'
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
                                <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)', maxWidth: 560, mx: 'auto' }}>Industrial manufacturing, transport fleets, logistics operations, utilities and production environments. We design practical and maintainable solutions optimized for local operating conditions.</Typography>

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
                                                ['Design', 'Practical engineering and refurbishment planning.'],
                                                ['Implement', 'On-site execution, upgrades and commissioning.'],
                                                ['Support', 'Maintenance guidance, operations support and procurement continuity.']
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
                    <Typography variant="body2" sx={{ maxWidth: 900, mx: 'auto', mb: 3 }}>Started as a small engineering practice, we expanded into mobility and industrial technical services and now support clients with asset modernization, reliability improvement and procurement support.</Typography>

                    <Grid container spacing={2} justifyContent="center" sx={{ mb: 4 }}>
                        {[['2020', 'Company founded with focus on practical engineering services'], ['2022', 'Expanded into transport asset refurbishment and upgrades'], ['2024', 'Scaled industrial engineering and technical procurement support']].map((m, i) => (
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
