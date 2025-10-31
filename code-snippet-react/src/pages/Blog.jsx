import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent, CardActions, Button, Chip } from '@mui/material';

const blogPosts = [
  {
    title: 'How AI is Transforming Engineering Workflows',
    summary: 'AI is enabling smarter predictive maintenance, automated inspection and faster design iteration. We explore practical use-cases for manufacturers and engineering teams.',
    link: '#',
    date: '2025-08-10',
    tags: ['AI', 'Manufacturing']
  },
  {
    title: 'Practical Steps to Industrial Automation for MSMEs',
    summary: 'A hands-on guide for small and medium manufacturers looking to introduce PLCs, sensors and SCADA on a budget and with measurable ROI.',
    link: '#',
    date: '2025-03-22',
    tags: ['Automation', 'MSME']
  }
];

export default function Blog() {
  return (
    <main>
  <Box sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 10 }, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight={800} sx={{ mb: 1 }}>Latest Insights & Innovations</Typography>
          <Typography variant="h6" sx={{ opacity: 0.95 }}>Practical thinking for engineering teams</Typography>
          <Typography variant="body1" sx={{ maxWidth: 760, mx: 'auto', mt: 2 }}>Our blog shares practical guides, case studies and technical insights about systems integration, manufacturing optimisation and software for engineering operations.</Typography>
          <Box sx={{ mt: 3 }}>
            <Button href="/contact" variant="contained" sx={{ textTransform: 'none', mr: 2 }}>Work With Us</Button>
            <Button href="mailto:info@gueengineering.com?subject=Subscribe%20to%20GUE%20Engineering%20updates" variant="outlined" sx={{ textTransform: 'none' }}>Subscribe</Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">Trends, Insights & Case Studies</Typography>
        <Grid container spacing={4}>
          {blogPosts.map((post, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Card elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: '1 0 auto' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>{post.title}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>{new Date(post.date).toLocaleDateString()}</Typography>
                  <Typography variant="body1" color="text.secondary">{post.summary}</Typography>
                </CardContent>
                <CardActions sx={{ mt: 'auto', p: 2 }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                    {post.tags.map((t) => <Chip key={t} label={t} size="small" />)}
                  </Box>
                  <Box sx={{ flex: 1 }} />
                  <Button size="small" href={post.link} variant="outlined">Read More</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </main>
  );
}
