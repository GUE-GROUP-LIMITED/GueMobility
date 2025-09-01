import { Typography, Card, CardContent, Grid, Box } from "@mui/material";
import { Link } from "react-router-dom";

const serviceLinkStyle = {
  color: "var(--primary-color)",
  fontWeight: 600,
  textTransform: "uppercase",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: "1rem",
  transition: "color 0.3s",
};

export default function Services() {
  return (
    <main>
      {/* Hero Section */}
      {/* Professional Hero Section using Material UI */}
      <section className="hero" style={{ padding: 0, margin: 0 }}>
        <div style={{
          background: "radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)",
          color: "#fff",
          padding: "4.5rem 0 3.5rem 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -80, left: -120, width: 400, height: 400, background: "linear-gradient(135deg, #43a047 0%, #1976d2 100%)", opacity: 0.13, borderRadius: "50%", zIndex: 0, filter: "blur(8px)" }} />
          <div style={{ position: "absolute", bottom: -100, right: -100, width: 320, height: 320, background: "linear-gradient(135deg, #1976d2 0%, #43a047 100%)", opacity: 0.10, borderRadius: "50%", zIndex: 0, filter: "blur(8px)" }} />
          <div style={{ maxWidth: 900, margin: "0 auto", zIndex: 2, position: "relative" }}>
            <h1 style={{ fontSize: "2.7rem", fontWeight: 800, letterSpacing: 1.5, marginBottom: 18, textShadow: "0 2px 16px rgba(25,118,210,0.10)", lineHeight: 1.1 }}>
              Our Core Services
            </h1>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 500, marginBottom: 28, color: "#e3f2fd", letterSpacing: 0.5 }}>
              Software Development, Web Design And Intranet Development
            </h2>
            <p style={{ color: "#e3f2fd", fontSize: "1.15rem", lineHeight: 1.7, maxWidth: 700, margin: "0 auto 36px", fontWeight: 400 }}>
              We deliver robust software, beautiful and functional websites, and secure intranet solutions to help your business thrive in the digital age. Our team combines technical expertise with creative design and a focus on your business goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <Box sx={{ py: 6, background: 'linear-gradient(120deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <Grid container spacing={4} sx={{ maxWidth: 1200, mx: 'auto', px: 3 }}>
          {/* Software Development */}
          <Grid item xs={12} md={4} id="software-development">
            <Card sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 3,
              borderRadius: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: 6
              }
            }}>
              <CardContent sx={{ p: 4, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <span className="material-icons" style={{
                    fontSize: 48,
                    color: '#1976d2',
                    marginRight: 12
                  }}>
                    developer_mode
                  </span>
                  <Typography variant="h4" fontWeight={700} color="primary">
                    Software Development
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{
                  fontSize: '1.1rem',
                  lineHeight: 1.7,
                  color: '#555',
                  mb: 2
                }}>
                  We build robust, scalable, and secure software solutions tailored to your business needs. Our expertise covers web and desktop applications, enterprise systems, automation tools, and custom platforms.
                </Typography>
                <Typography variant="body1" sx={{
                  fontSize: '1.05rem',
                  lineHeight: 1.7,
                  color: '#666',
                  fontStyle: 'italic'
                }}>
                  We use modern technologies and best practices to deliver reliable, high-performance software that drives your business forward.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Web Design */}
          <Grid item xs={12} md={4} id="web-design">
            <Card sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 3,
              borderRadius: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: 6
              }
            }}>
              <CardContent sx={{ p: 4, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <span className="material-icons" style={{
                    fontSize: 48,
                    color: '#1976d2',
                    marginRight: 12
                  }}>
                    web
                  </span>
                  <Typography variant="h4" fontWeight={700} color="primary">
                    Web Design
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{
                  fontSize: '1.1rem',
                  lineHeight: 1.7,
                  color: '#555',
                  mb: 2
                }}>
                  We create visually stunning, user-friendly, and responsive websites that reflect your brand and engage your audience. Our web design services include UI/UX design, landing pages, corporate sites, e-commerce, and web portals.
                </Typography>
                <Typography variant="body1" sx={{
                  fontSize: '1.05rem',
                  lineHeight: 1.7,
                  color: '#666',
                  fontStyle: 'italic'
                }}>
                  We focus on accessibility, performance, and seamless user experience across all devices.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Intranet Development */}
          <Grid item xs={12} md={4} id="intranet-development">
            <Card sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 3,
              borderRadius: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: 6
              }
            }}>
              <CardContent sx={{ p: 4, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <span className="material-icons" style={{
                    fontSize: 48,
                    color: '#1976d2',
                    marginRight: 12
                  }}>
                    lan
                  </span>
                  <Typography variant="h4" fontWeight={700} color="primary">
                    Intranet Development
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{
                  fontSize: '1.1rem',
                  lineHeight: 1.7,
                  color: '#555',
                  mb: 2
                }}>
                  We design and implement secure, efficient intranet solutions to streamline your internal communications and workflows. Our intranet development covers document management, employee portals, and collaboration tools.
                </Typography>
                <Typography variant="body1" sx={{
                  fontSize: '1.05rem',
                  lineHeight: 1.7,
                  color: '#666',
                  fontStyle: 'italic'
                }}>
                  Custom integrations empower your team to work smarter and stay connected.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </main>
  );
}