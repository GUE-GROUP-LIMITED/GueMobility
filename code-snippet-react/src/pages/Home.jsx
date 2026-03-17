import { Typography, Card, CardContent, Grid, Box, Button, Container, Stack, Chip } from "@mui/material";
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import RouteIcon from '@mui/icons-material/Route';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';
import homeEngineeringImage from '../assets/hero/home-engineering.jpg';
import homeMobilityImage from '../assets/hero/home-mobility.jpg';
import homeEnergyImage from '../assets/hero/home-energy.jpg';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';

const roadmapData = [
    { phase: 'Q2', mobility: 32, energy: 18 },
    { phase: 'Q3', mobility: 45, energy: 28 },
    { phase: 'Q4', mobility: 58, energy: 36 },
    { phase: 'Q1', mobility: 71, energy: 48 },
    { phase: 'Q2+', mobility: 84, energy: 63 },
];

const heroImages = {
    engineering: homeEngineeringImage,
    mobility: homeMobilityImage,
    energy: homeEnergyImage,
};

export default function Home() {
    return (
        <main>
            {/* Hero */}
            <Box component={motion.section} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 10 }, minHeight: { xs: 420, md: 560 } }}>
                <Container maxWidth="lg">
                    <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                                <Typography
                                    variant="h1"
                                    className="reveal-up"
                                    sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                                >
                                    GUE ENGINEERING LIMITED
                                </Typography>
                                <Typography className="reveal-up" variant="h5" sx={{ fontWeight: 500, mb: 3, animationDelay: '120ms' }}>Engineering, Mobility and Industrial Technical Services</Typography>
                                <Typography className="reveal-up" variant="body1" sx={{ maxWidth: 760, mx: { xs: 'auto', md: 0 }, mb: 4, opacity: 0.95, animationDelay: '200ms' }}>We focus on engineering and mobility capabilities that improve industrial reliability, modernize transport assets, and support production and technical operations.</Typography>

                                <Stack className="reveal-up" direction="row" spacing={1.5} justifyContent={{ xs: 'center', md: 'flex-start' }} sx={{ mb: 4, flexWrap: 'wrap', animationDelay: '260ms' }}>
                                    <Chip label="Fleet Reliability" sx={{ bgcolor: 'var(--chip-bg)', color: 'var(--chip-text)' }} />
                                    <Chip label="Mobility Systems" sx={{ bgcolor: 'var(--chip-bg)', color: 'var(--chip-text)' }} />
                                    <Chip label="Clean Energy Platforms" sx={{ bgcolor: 'var(--chip-bg)', color: 'var(--chip-text)' }} />
                                </Stack>

                                <Box className="reveal-up" sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' }, flexWrap: 'wrap', animationDelay: '320ms' }}>
                                    <Button component={Link} to="/services" variant="contained" size="large" sx={{ textTransform: 'none', px: 4, background: 'var(--btn-grad)', color: 'var(--chip-text)' }}>Explore Services</Button>
                                    <Button component={Link} to="/contact" variant="outlined" size="large" sx={{ color: 'var(--hero-text)', borderColor: 'var(--outline-weak)', textTransform: 'none' }}>Request Consultation</Button>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Stack spacing={2} className="reveal-up">
                                <Box sx={{ position: 'relative', borderRadius: 4, overflow: 'hidden', minHeight: { xs: 210, md: 270 }, border: '1px solid rgba(47,111,159,0.25)' }}>
                                    <Box component="img" src={heroImages.engineering} alt="Engineering team in industrial operations" sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: { xs: 210, md: 270 } }} />
                                    <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: 1.5, background: 'linear-gradient(to top, rgba(12,25,32,0.65), rgba(12,25,32,0))' }}>
                                        <Typography variant="subtitle2" sx={{ color: '#f4fbff', fontWeight: 700 }}>Industrial Engineering Operations</Typography>
                                    </Box>
                                </Box>
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', minHeight: { xs: 120, md: 140 }, border: '1px solid rgba(47,111,159,0.25)' }}>
                                            <Box component="img" src={heroImages.mobility} alt="Commercial transport and fleet logistics" sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: { xs: 120, md: 140 } }} />
                                        </Box>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', minHeight: { xs: 120, md: 140 }, border: '1px solid rgba(47,111,159,0.25)' }}>
                                            <Box component="img" src={heroImages.energy} alt="Solar and clean energy infrastructure" sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: { xs: 120, md: 140 } }} />
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Quick Facts / Differentiators */}
            <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 4, md: 6 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={3} sx={{ textAlign: 'center', justifyContent: 'center' }}>
                        {[
                            ['Automotive Engineering', 'Diagnostics, performance optimization and fleet engineering support.'],
                            ['Vehicle Refurbishment', 'Upgrading transport assets for reliability and longer lifecycle.'],
                            ['Industrial Support', 'Technical services that improve uptime and production continuity.']
                        ].map((item, i) => (
                            <Grid item xs={12} md={4} key={i}>
                                <Box className="reveal-up" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
                                    <Typography variant="h5" fontWeight={800} sx={{ color: 'var(--link-color)', mb: 0.5 }}>{item[0]}</Typography>
                                    <Typography variant="body2" sx={{ mt: 1, color: 'var(--hero-text)', maxWidth: 360 }}>{item[1]}</Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Featured Services (compact) */}
            <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 4 }}>Featured Services</Typography>

                            <Grid container spacing={3}>
                        {[
                            { title: 'Automotive Engineering', desc: 'Engineering services for vehicle systems, performance, diagnostics and reliability improvements.', href: '/services#automotive-engineering' },
                            { title: 'Vehicle Refurbishment & Upgrading', desc: 'End-to-end refurbishment programs that restore, upgrade and extend transport asset value.', href: '/services#vehicle-refurbishment' },
                            { title: 'Industrial Engineering Services', desc: 'Plant and production technical support to strengthen reliability, safety and efficiency.', href: '/services#industrial-services' }
                        ].map((s, idx) => (
                            <Grid item xs={12} md={4} key={idx}>
                                <Card component={Link} to={s.href} className="glass-card reveal-up" sx={{ p: 2.5, height: '100%', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                                    <CardContent sx={{ p: 0 }}>
                                        <Typography variant="h6" fontWeight={700} sx={{ color: 'var(--hero-text)' }}>{s.title}</Typography>
                                        <Typography variant="body2" sx={{ mt: 1, color: 'var(--hero-text)' }}>{s.desc}</Typography>
                                    </CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                        <Button component={Link} to={s.href} variant="text" sx={{ textTransform: 'none' }}>View</Button>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ textAlign: 'center', mt: 4 }}>
                        <Button component={Link} to="/services" variant="contained" sx={{ textTransform: 'none', px: 4, background: 'var(--btn-grad)', color: 'var(--chip-text)' }}>View All Services</Button>
                    </Box>
                </Container>
            </Box>

            {/* Future Platforms */}
            <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2 }}>Future Platforms</Typography>
                    <Typography variant="body1" sx={{ textAlign: 'center', maxWidth: 900, mx: 'auto', mb: 4 }}>
                        Building next-generation mobility and energy platforms for transport, logistics, and clean technology development across Africa.
                    </Typography>

                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Card component={Link} to="/services" className="glass-card reveal-up" sx={{ p: 3, height: '100%', textDecoration: 'none', color: 'inherit', background: 'var(--card-bg)', border: '1px solid rgba(47,179,172,0.45)' }}>
                                <CardContent sx={{ p: 0 }}>
                                    <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
                                        <RouteIcon sx={{ color: 'var(--link-color)' }} />
                                        <Typography variant="h5" fontWeight={700} sx={{ color: 'var(--link-color)' }}>GUE Mobility</Typography>
                                    </Stack>
                                    <Typography variant="subtitle1" fontWeight={600} sx={{ color: 'var(--hero-text)', mb: 1 }}>Transportation and Fleet Solutions</Typography>
                                    <Typography variant="body2" sx={{ color: 'var(--hero-text)', mb: 2 }}>Fleet management platforms, vehicle refurbishment programs, commercial transport solutions, and smart mobility systems.</Typography>
                                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                                        <Chip size="small" label="Fleet Mgmt" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)' }} />
                                        <Chip size="small" label="Commercial Transport" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)' }} />
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Card component={Link} to="/services" className="glass-card reveal-up" sx={{ p: 3, height: '100%', textDecoration: 'none', color: 'inherit', background: 'var(--card-bg)', border: '1px solid rgba(200,168,106,0.45)' }}>
                                <CardContent sx={{ p: 0 }}>
                                    <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
                                        <ElectricBoltIcon sx={{ color: 'var(--accent-2)' }} />
                                        <Typography variant="h5" fontWeight={700} sx={{ color: 'var(--accent-2)' }}>GUE Energy</Typography>
                                    </Stack>
                                    <Typography variant="subtitle1" fontWeight={600} sx={{ color: 'var(--hero-text)', mb: 1 }}>Energy Technologies</Typography>
                                    <Typography variant="body2" sx={{ color: 'var(--hero-text)', mb: 2 }}>Future electric mobility infrastructure, battery systems, and clean energy technology platforms.</Typography>
                                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                                        <Chip size="small" label="Battery Systems" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)' }} />
                                        <Chip size="small" label="E-Mobility Infra" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)' }} />
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Platform Progress */}
            <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2 }}>Mobility & Energy Roadmap</Typography>
                    <Typography variant="body1" sx={{ textAlign: 'center', maxWidth: 860, mx: 'auto', mb: 4, color: 'var(--muted-text)' }}>
                        A forward view of platform build-out milestones for GUE Mobility and GUE Energy initiatives.
                    </Typography>

                    <Grid container spacing={3} alignItems="stretch">
                        <Grid item xs={12} md={8}>
                            <Card className="glass-card" sx={{ p: { xs: 2, md: 3 }, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)', height: '100%' }}>
                                <Box sx={{ width: '100%', height: { xs: 260, md: 320 } }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={roadmapData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="4 4" stroke="rgba(32,57,74,0.16)" />
                                            <XAxis dataKey="phase" stroke="rgba(31,52,64,0.8)" />
                                            <YAxis stroke="rgba(31,52,64,0.8)" />
                                            <Tooltip
                                                contentStyle={{
                                                    background: '#ffffff',
                                                    border: '1px solid rgba(47,111,159,0.25)',
                                                    color: '#1f3440',
                                                }}
                                            />
                                            <Legend />
                                            <Area type="monotone" dataKey="mobility" stroke="#2f6f9f" fill="rgba(47,111,159,0.24)" strokeWidth={2.5} name="Mobility Track" />
                                            <Area type="monotone" dataKey="energy" stroke="#e39d3e" fill="rgba(227,157,62,0.24)" strokeWidth={2.5} name="Energy Track" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </Box>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Card className="glass-card" sx={{ p: 3, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)', height: '100%' }}>
                                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Execution Signals</Typography>
                                <Stack spacing={1.2}>
                                    <Chip label="2 Platform Tracks" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)', justifyContent: 'flex-start' }} />
                                    <Chip label="5 Milestone Phases" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)', justifyContent: 'flex-start' }} />
                                    <Chip label="63% Energy Track Target" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)', justifyContent: 'flex-start' }} />
                                    <Chip label="84% Mobility Track Target" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)', justifyContent: 'flex-start' }} />
                                </Stack>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* CTA */}
            <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)', color: 'var(--hero-text)', textAlign: 'center' }}>
                <Container maxWidth="md">
                    <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>Ready to modernize your operations?</Typography>
                    <Typography variant="body1" sx={{ mb: 3, opacity: 0.95 }}>Talk to our team about engineering services today and future mobility or energy platform partnerships.</Typography>
                    <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ mb: 2 }}>
                        <PrecisionManufacturingIcon sx={{ color: 'var(--accent-1)' }} />
                        <Typography variant="body2" sx={{ color: 'var(--muted-text)' }}>Project scoping in 24 hours</Typography>
                    </Stack>
                    <Button component={Link} to="/contact" variant="contained" size="large" sx={{ textTransform: 'none', px: 5, background: 'var(--btn-grad)', color: 'var(--chip-text)' }}>Contact Us</Button>
                </Container>
            </Box>
        </main>
    );
}
