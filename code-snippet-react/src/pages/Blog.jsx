import React from "react";
import { Box, Typography, Container, Grid, Card, CardContent, CardActions, Button } from "@mui/material";

const blogPosts = [
  {
    title: "How AI is Transforming Software Development",
    summary: "Discover how artificial intelligence is revolutionizing the way we build, test, and deploy software. From automated code reviews to intelligent bug detection, AI is making development faster and more reliable.",
    link: "#"
  },
  {
    title: "Top Cybersecurity Trends in 2025",
    summary: "Stay ahead of the curve with the latest trends in cybersecurity. Learn about zero trust, AI-driven threat detection, and how to protect your business from emerging threats.",
    link: "#"
  }
];

export default function Blog() {
  return (
    <main>
      {/* Hero Section */}
      <Box sx={{ background: 'radial-gradient(ellipse at 60% 40%, #1976d2 0%, #232526 100%)', color: '#fff', py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight={800} letterSpacing={2} mb={2} sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
            Latest Insights & Innovations
          </Typography>
          <Typography variant="h5" fontWeight={500} mb={2}>
            Sharing Knowledge
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 700, mx: 'auto', mb: 2 }}>
            At CODE-SNIPPET LIMITED, we believe in the power of knowledge sharing. Explore our blog for the latest insights and innovations in coding, cybersecurity, and technology.
          </Typography>
        </Container>
      </Box>

      {/* Blog Posts Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">
          Trends, Insights & Innovations
        </Typography>
        <Grid container spacing={4}>
          {blogPosts.map((post, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Card elevation={3} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent>
                  <Typography variant="h5" fontWeight={700} gutterBottom>
                    {post.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {post.summary}
                  </Typography>
                </CardContent>
                <CardActions sx={{ mt: 'auto' }}>
                  <Button size="small" href={post.link} variant="outlined">
                    Read More
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </main>
  );
}
