import { Typography, Card, CardContent, Grid, Box, Container, Button, Chip, Stack } from "@mui/material";
import RouteIcon from '@mui/icons-material/Route';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';
import servicesIndustrialImage from '../assets/hero/services-industrial.jpg';
import homeMobilityImage from '../assets/hero/home-mobility.jpg';
import homeEnergyImage from '../assets/hero/home-energy.jpg';

const serviceHeroImages = [
  {
    src: servicesIndustrialImage,
    alt: 'Industrial machinery and gears',
    label: 'Industrial Systems',
  },
  {
    src: homeMobilityImage,
    alt: 'Transport trucks for fleet operations',
    label: 'Fleet Mobility',
  },
  {
    src: homeEnergyImage,
    alt: 'Solar panels for clean energy technology',
    label: 'Energy Transition',
  },
];

export default function Services() {
  return (
    <main>
      {/* Hero */}
  <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 12 }, textAlign: 'center', minHeight: { xs: 420, md: 520 } }}>
        <Container maxWidth="lg">
          <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                    >
                        OUR CORE SERVICES
                    </Typography>
         
          <Typography variant="h5" sx={{ fontWeight: 500, mb: 2, opacity: 0.95 }}>Engineering, Mobility and Industrial Technical Services</Typography>
          <Typography variant="body1" sx={{ maxWidth: 900, mx: 'auto' }}>GUE Engineering delivers practical services focused on industrial reliability, transport asset modernization, and technical operations support. We execute projects that keep assets dependable and production moving.</Typography>
          <Grid container spacing={2} sx={{ mt: 3 }}>
            {serviceHeroImages.map((image) => (
              <Grid item xs={12} sm={4} key={image.label}>
                <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', minHeight: { xs: 160, md: 185 }, border: '1px solid rgba(47,111,159,0.25)' }}>
                  <Box component="img" src={image.src} alt={image.alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: { xs: 160, md: 185 } }} />
                  <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: 1.2, background: 'linear-gradient(to top, rgba(12,25,32,0.68), rgba(12,25,32,0))' }}>
                    <Typography variant="subtitle2" sx={{ color: '#f4fbff', fontWeight: 700 }}>{image.label}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Detailed Services */}
  <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center">
            {/** Service card helper - keeps layout consistent and responsive */}
            <Grid item xs={12} md={6} id="automotive-engineering">
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Automotive Engineering</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Engineering support for vehicle systems, diagnostics and performance optimization to improve fleet reliability and service life.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Vehicle diagnostics and root-cause analysis</li>
                    <li>Powertrain and mechanical systems optimization</li>
                    <li>Preventive maintenance planning</li>
                    <li>Reliability and lifecycle improvement programs</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="vehicle-refurbishment">
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Vehicle Refurbishment and Upgrading</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Structured refurbishment and upgrade services that restore functionality, improve safety and modernize transport assets for demanding operations.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Asset condition assessment and work scoping</li>
                    <li>Mechanical and electrical refurbishment</li>
                    <li>Subsystem upgrades and retrofits</li>
                    <li>Post-refurbishment validation and handover</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="industrial-services">
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Industrial Engineering Services</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Technical engineering support for industrial facilities to strengthen uptime, improve process reliability and maintain safe operations.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Plant technical audits and reliability plans</li>
                    <li>Maintenance engineering and downtime reduction</li>
                    <li>Production support and process stabilization</li>
                    <li>Safety-centered technical interventions</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="equipment-procurement">
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Equipment and Technical Procurement</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Technical procurement services that ensure the right equipment, components and spares are specified, sourced and delivered for operational continuity.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Technical specifications and vendor evaluation</li>
                    <li>Sourcing support for equipment and spares</li>
                    <li>Quality checks and compliance verification</li>
                    <li>Procurement documentation and delivery tracking</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 5 }}>
            <Button component={Link} to="/contact" variant="contained" sx={{ textTransform: 'none', px: 4, py: 1.5, width: { xs: '100%', sm: 'auto' } }}>Talk to an Engineer</Button>
          </Box>
        </Container>
      </Box>

      {/* Future Platforms */}
      <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: 'var(--hero-text)' }}>Future Platforms</Typography>
            <Typography variant="body1" sx={{ maxWidth: 900, mx: 'auto', color: 'var(--hero-text)' }}>
              We are building technology platforms to advance mobility, logistics, and energy transition solutions across Africa.
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            <Grid item xs={12} md={6}>
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', background: 'var(--card-bg)', boxShadow: 3, borderRadius: 2, border: '1px solid rgba(47,179,172,0.45)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
                    <RouteIcon sx={{ color: 'var(--link-color)' }} />
                    <Typography variant="h5" fontWeight={700} sx={{ color: 'var(--link-color)' }}>GUE Mobility</Typography>
                  </Stack>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1, color: 'var(--hero-text)' }}>Transportation and Fleet Solutions</Typography>
                  <Typography variant="body2" sx={{ mb: 2, color: 'var(--hero-text)' }}>
                    Development of mobility systems and transport solutions that enhance logistics, commercial operations, and public transportation across Africa.
                  </Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Fleet management platforms</li>
                    <li>Vehicle refurbishment programs</li>
                    <li>Commercial transport solutions</li>
                    <li>Smart mobility systems</li>
                  </Box>
                  <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap' }}>
                    <Chip size="small" label="Fleet" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)' }} />
                    <Chip size="small" label="Public Transport" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)' }} />
                    <Chip size="small" label="Smart Ops" sx={{ bgcolor: '#2f6f9f', color: 'var(--chip-text)' }} />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card className="glass-card reveal-up" sx={{ p: 3, height: '100%', background: 'var(--card-bg)', boxShadow: 3, borderRadius: 2, border: '1px solid rgba(200,168,106,0.45)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
                    <ElectricBoltIcon sx={{ color: 'var(--accent-2)' }} />
                    <Typography variant="h5" fontWeight={700} sx={{ color: 'var(--accent-2)' }}>GUE Energy</Typography>
                  </Stack>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1, color: 'var(--hero-text)' }}>Energy Technologies</Typography>
                  <Typography variant="body2" sx={{ mb: 2, color: 'var(--hero-text)' }}>
                    Future development of energy technologies including electric mobility infrastructure, battery systems, and clean energy platforms.
                  </Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Electric mobility infrastructure</li>
                    <li>Battery systems</li>
                    <li>Clean energy technology platforms</li>
                  </Box>
                  <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap' }}>
                    <Chip size="small" label="Infrastructure" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)' }} />
                    <Chip size="small" label="Battery Tech" sx={{ bgcolor: '#9a6724', color: 'var(--chip-text)' }} />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </main>
  );
}