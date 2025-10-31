import { Typography, Card, CardContent, Grid, Box, Container, Button, Divider } from "@mui/material";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <main>
      {/* Hero */}
  <Box sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 10 }, textAlign: 'center' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Our Core Services</Typography>
          <Typography variant="h6" sx={{ opacity: 0.95, mb: 2 }}>Engineering, Systems Integration, Automation & Training</Typography>
          <Typography variant="body1" sx={{ maxWidth: 900, mx: 'auto' }}>GUE Engineering delivers end-to-end engineering and technology services focused on industrial automation, manufacturing support, and capacity building. We design practical systems, integrate controls and software, and train teams to operate and maintain them.</Typography>
        </Container>
      </Box>

      {/* Detailed Services */}
  <Box sx={{ py: { xs: 6, md: 8 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6} id="systems-integration">
              <Card sx={{ p: 3, height: '100%' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Systems Integration & Automation</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>PLC programming, SCADA design, industrial IoT and control system integration to automate processes, improve safety and increase throughput.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>Deliverables</Typography>
                  <ul style={{ marginTop: 8, color: '#555' }}>
                    <li>Control system design & PLC programming</li>
                    <li>SCADA & HMI development</li>
                    <li>Sensor networks & IIoT telemetry</li>
                    <li>Commissioning, FAT/SAT and site support</li>
                  </ul>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="manufacturing-support">
              <Card sx={{ p: 3, height: '100%' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Engineering & Manufacturing Support</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>Process engineering, prototyping, production optimization and shop-floor improvements focused on quality, yield and cost-efficiency.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>Deliverables</Typography>
                  <ul style={{ marginTop: 8, color: '#555' }}>
                    <li>Process audits & root-cause analysis</li>
                    <li>Prototype development & testing</li>
                    <li>Production line balancing & OEE improvement</li>
                    <li>Maintenance strategy & spares planning</li>
                  </ul>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="software-systems">
              <Card sx={{ p: 3, height: '100%' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Software & Systems Development</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>Custom applications, embedded software and data platforms that connect operational technology (OT) with IT for better visibility and decision-making.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>Deliverables</Typography>
                  <ul style={{ marginTop: 8, color: '#555' }}>
                    <li>Custom dashboards & analytics</li>
                    <li>Embedded firmware and edge compute</li>
                    <li>APIs, integrations and cloud telemetry</li>
                    <li>Data pipelines, reporting & ML prototypes</li>
                  </ul>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6} id="training">
              <Card sx={{ p: 3, height: '100%' }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Technical Training & Capacity Building</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>Hands-on instructor-led programs and bespoke workshops to upskill engineers, technicians and operations staff.</Typography>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>Deliverables</Typography>
                  <ul style={{ marginTop: 8, color: '#555' }}>
                    <li>On-site training & train-the-trainer programs</li>
                    <li>Practical lab exercises and course materials</li>
                    <li>Certification pathways & competency assessments</li>
                    <li>Long-term mentoring and support</li>
                  </ul>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 5 }}>
            <Button component={Link} to="/contact" variant="contained" sx={{ textTransform: 'none', px: 4, py: 1.5 }}>Talk to an Engineer</Button>
          </Box>
        </Container>
      </Box>
    </main>
  );
}