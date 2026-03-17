import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent, CardActions, Button, Chip } from '@mui/material';
import blogNairobiImage from '../assets/hero/blog-nairobi.jpg';

const blogHeroImage = blogNairobiImage;

const blogPosts = [
  {
    title: 'Fleet Reliability Playbook: Reducing Vehicle Downtime',
    summary: 'A practical guide to diagnostics, preventive maintenance and refurbishment planning that helps fleets reduce breakdowns and increase operational availability.',
    link: '#',
    date: '2025-08-10',
    tags: ['Automotive Engineering', 'Reliability']
  },
  {
    title: 'How to Scope a Vehicle Refurbishment and Upgrade Project',
    summary: 'Learn how to assess asset condition, define upgrade priorities, and execute refurbishment programs that extend service life and improve safety.',
    link: '#',
    date: '2025-03-22',
    tags: ['Refurbishment', 'Mobility']
  }
];

export default function Blog() {
  return (
    <main>
      <Box sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 12 }, textAlign: 'center', minHeight: { xs: 420, md: 520 } }}>
        <Container maxWidth="lg">
          <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                    >
                       INSIGHTS & ARTICLES FROM GUE ENGINEERING LIMITED
                    </Typography>
          
               <Typography variant="h5" sx={{ fontWeight: 500, opacity: 0.95, mb: 2 }}>Insights on automotive engineering, mobility assets and industrial operations</Typography>
               <Typography variant="body1" sx={{ maxWidth: 900, mx: 'auto' }}>Our team publishes practical articles, case studies and field guides to help operators improve reliability, modernize assets and strengthen technical delivery.</Typography>
          <Box sx={{ mt: 3 }}>
            <Button href="mailto:info@gueengineering.com?subject=Subscribe%20to%20GUE%20Engineering%20updates" variant="outlined" sx={{ textTransform: 'none' }}>Subscribe</Button>
          </Box>
          <Box sx={{ mt: 3, borderRadius: 3, overflow: 'hidden', maxWidth: 980, mx: 'auto', border: '1px solid rgba(47,111,159,0.25)' }}>
            <Box component="img" src={blogHeroImage} alt="Nairobi city view from Uhuru Park" sx={{ width: '100%', height: { xs: 170, md: 250 }, objectFit: 'cover' }} />
          </Box>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h4" fontWeight={700} mb={4} textAlign="center" sx={{ color: 'var(--hero-text)' }}>Field Insights & Case Studies</Typography>
        <Grid container spacing={4}>
          {blogPosts.map((post, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Card elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--card-bg)' }}>
                <CardContent sx={{ flex: '1 0 auto', textAlign: 'center', color: 'var(--hero-text)' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom sx={{ color: 'var(--link-color)' }}>{post.title}</Typography>
                  <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'var(--muted-text)' }}>{new Date(post.date).toLocaleDateString()}</Typography>
                  <Typography variant="body1" sx={{ color: 'var(--hero-text)', mx: 'auto', maxWidth: 600 }}>{post.summary}</Typography>
                </CardContent>
                <CardActions sx={{ mt: 'auto', p: 2, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                    {post.tags.map((t) => <Chip key={t} label={t} size="small" sx={{ bgcolor: 'var(--link-color)', color: 'var(--chip-text)' }} />)}
                  </Box>
                  <Box sx={{ flex: 1 }} />
                  <Button size="small" href={post.link} variant="outlined" sx={{ ml: 'auto' }}>Read More</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </main>
  );
}
