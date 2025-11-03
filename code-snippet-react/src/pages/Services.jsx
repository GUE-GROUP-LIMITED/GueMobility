import { Typography, Card, CardContent, Grid, Box, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <main>
      {/* Hero */}
  <Box sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 12 }, textAlign: 'center', minHeight: { xs: 420, md: 520 } }}>
        <Container maxWidth="lg">
          <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                    >
                        OUR CORE SERVICES
                    </Typography>
         
          <Typography variant="h5" sx={{ fontWeight: 500, mb: 2, opacity: 0.95 }}>Engineering, Systems Integration, Automation & Training</Typography>
          <Typography variant="body1" sx={{ maxWidth: 900, mx: 'auto' }}>GUE Engineering delivers end-to-end engineering and technology services focused on industrial automation, manufacturing support, and capacity building. We design practical systems, integrate controls and software, and train teams to operate and maintain them.</Typography>
        </Container>
      </Box>

      {/* Detailed Services */}
  <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center">
            {/** Service card helper - keeps layout consistent and responsive */}
            <Grid item xs={12} md={6} id="systems-integration">
              <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Systems Integration & Automation</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>PLC programming, SCADA design, industrial IoT and control system integration to automate processes, improve safety and increase throughput.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Control system design & PLC programming</li>
                    <li>SCADA & HMI development</li>
                    <li>Sensor networks & IIoT telemetry</li>
                    <li>Commissioning, FAT/SAT and site support</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="manufacturing-support">
              <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Engineering & Manufacturing Support</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Process engineering, prototyping, production optimization and shop-floor improvements focused on quality, yield and cost-efficiency.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Process audits & root-cause analysis</li>
                    <li>Prototype development & testing</li>
                    <li>Production line balancing & OEE improvement</li>
                    <li>Maintenance strategy & spares planning</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="software-systems">
              <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Software & Systems Development</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Custom applications, embedded software and data platforms that connect operational technology (OT) with IT for better visibility and decision-making.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>Custom dashboards & analytics</li>
                    <li>Embedded firmware and edge compute</li>
                    <li>APIs, integrations and cloud telemetry</li>
                    <li>Data pipelines, reporting & ML prototypes</li>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="training">
              <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'center' }, textAlign: { xs: 'left', md: 'center' }, boxShadow: 3, borderRadius: 2, background: 'var(--card-bg)' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'var(--link-color)' }}>Technical Training & Capacity Building</Typography>
                  <Typography variant="body1" sx={{ mb: 2, maxWidth: { md: 520 }, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Hands-on instructor-led programs and bespoke workshops to upskill engineers, technicians and operations staff.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 1, color: 'var(--hero-text)', fontSize: { xs: '0.95rem', md: '1rem' } }}>Deliverables</Typography>
                  <Box component="ul" sx={{ mt: 1, pl: 3, color: 'var(--hero-text)', fontSize: { xs: '0.9rem', md: '0.98rem' }, listStyleType: 'disc', '& li': { marginBottom: 0.6 } }}>
                    <li>On-site training & train-the-trainer programs</li>
                    <li>Practical lab exercises and course materials</li>
                    <li>Certification pathways & competency assessments</li>
                    <li>Long-term mentoring and support</li>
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
    </main>
  );
}