import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Card, CardContent, Alert, Chip, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import FAQ from '../components/FAQ';
import contactEngineeringImage from '../assets/hero/contact-engineering.jpg';

const contactHeroImage = contactEngineeringImage;

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service area'),
  message: z.string().min(20, 'Please provide a bit more detail (at least 20 characters)'),
});

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      service: '',
      message: '',
    },
  });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data) => {
    // Build a mailto fallback so users can open their email client with the message pre-filled.
    const subject = `Inquiry from ${data.name || 'Website Visitor'} - ${data.service}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || 'N/A'}`,
      `Service Area: ${data.service}`,
      '',
      data.message,
    ].join('\n');
    const mailto = `mailto:info@gueengineering.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Open user's mail client; this is a graceful fallback when no backend is configured.
    window.location.assign(mailto);
    setSubmitted(true);
    reset();
  };

  return (
    <main>
      {/* Hero */}
  <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', py: { xs: 6, md: 12 }, textAlign: 'center', minHeight: { xs: 420, md: 520 } }}>
        <Container maxWidth="md">
          <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: 'var(--hero-h1-xs)', md: 'var(--hero-h1-md)' }, fontWeight: 900, mb: 2 }}
                    >
                        GET IN TOUCH - GUE ENGINEERING LIMITED
                    </Typography>
           
          <Typography variant="h5" sx={{ fontWeight: 500, opacity: 0.95, mb: 2 }}>Let's build something practical and lasting</Typography>
            <Typography variant="body1" sx={{ maxWidth: 760, mx: 'auto' }}>Tell us about your automotive, mobility, industrial engineering or procurement requirement and our team will respond with next steps.</Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
            <Chip label="Fast response" sx={{ bgcolor: 'primary.main', color: 'var(--chip-text)', fontWeight: 700 }} />
            <Chip label="On-site & Remote" sx={{ bgcolor: 'secondary.main', color: 'var(--chip-text)', fontWeight: 700 }} />
          </Box>

          <Box sx={{ mt: 3.5, borderRadius: 3, overflow: 'hidden', maxWidth: 880, mx: 'auto', border: '1px solid rgba(47,111,159,0.25)' }}>
            <Box component="img" src={contactHeroImage} alt="Engineering team at industrial site" sx={{ width: '100%', height: { xs: 170, md: 230 }, objectFit: 'cover' }} />
          </Box>
        </Container>
      </Box>

      {/* Form & Contact Details */}
  <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 5, md: 8 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} md={7}>
              <Card className="glass-card" sx={{ p: 3, height: '100%', background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 2, color: 'var(--hero-text)' }}>Send Us a Message</Typography>
                  {submitted ? (
                    <Alert severity="success">Your email client should open with a pre-filled message — if it doesn't, please email <a href="mailto:info@gueengineering.com">info@gueengineering.com</a>.</Alert>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                      <TextField
                        label="Full name"
                        fullWidth
                        required
                        sx={{ mb: 2 }}
                        error={Boolean(errors.name)}
                        helperText={errors.name?.message}
                        {...register('name')}
                        InputLabelProps={{ sx: { color: 'var(--hero-text)' } }}
                        InputProps={{ sx: { color: 'var(--hero-text)' } }}
                      />
                      <TextField
                        label="Email address"
                        type="email"
                        fullWidth
                        required
                        sx={{ mb: 2 }}
                        error={Boolean(errors.email)}
                        helperText={errors.email?.message}
                        {...register('email')}
                        InputLabelProps={{ sx: { color: 'var(--hero-text)' } }}
                        InputProps={{ sx: { color: 'var(--hero-text)' } }}
                      />
                      <TextField
                        label="Company (optional)"
                        fullWidth
                        sx={{ mb: 2 }}
                        error={Boolean(errors.company)}
                        helperText={errors.company?.message}
                        {...register('company')}
                        InputLabelProps={{ sx: { color: 'var(--hero-text)' } }}
                        InputProps={{ sx: { color: 'var(--hero-text)' } }}
                      />
                      <TextField
                        select
                        label="Service area"
                        fullWidth
                        required
                        sx={{ mb: 2 }}
                        error={Boolean(errors.service)}
                        helperText={errors.service?.message}
                        defaultValue=""
                        {...register('service')}
                        InputLabelProps={{ sx: { color: 'var(--hero-text)' } }}
                        InputProps={{ sx: { color: 'var(--hero-text)' } }}
                      >
                        <MenuItem value="Automotive Engineering">Automotive Engineering</MenuItem>
                        <MenuItem value="Vehicle Refurbishment">Vehicle Refurbishment</MenuItem>
                        <MenuItem value="Industrial Services">Industrial Services</MenuItem>
                        <MenuItem value="Equipment Procurement">Equipment Procurement</MenuItem>
                        <MenuItem value="GUE Mobility Platform">GUE Mobility Platform</MenuItem>
                        <MenuItem value="GUE Energy Platform">GUE Energy Platform</MenuItem>
                      </TextField>
                      <TextField
                        label="Project brief"
                        fullWidth
                        required
                        multiline
                        rows={6}
                        sx={{ mb: 2 }}
                        error={Boolean(errors.message)}
                        helperText={errors.message?.message}
                        {...register('message')}
                        InputLabelProps={{ sx: { color: 'var(--hero-text)' } }}
                        InputProps={{ sx: { color: 'var(--hero-text)' } }}
                      />
                      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ textTransform: 'none' }}>
                          {isSubmitting ? 'Preparing message...' : 'Open Email Client'}
                        </Button>
                      </Box>
                    </form>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={5}>
              <Card className="glass-card" sx={{ p: 3, height: '100%', background: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 2, color: 'var(--hero-text)' }}>Contact Information</Typography>
                  <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)' }}>Email: <a href="mailto:info@gueengineering.com">info@gueengineering.com</a></Typography>
                  <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)' }}>WhatsApp: <a href="https://wa.me/2347046952003?text=Hello%20GUE%20Engineering%20Limited" target="_blank" rel="noopener noreferrer">+234 704 695 2003</a></Typography>
                  <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)' }}>Response time: Typically within 24 hours</Typography>
                  <Typography variant="body1" sx={{ mb: 2, color: 'var(--hero-text)' }}>Operating model: Remote-first; on-site services available where required</Typography>

                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
                    <Button component="a" href="mailto:info@gueengineering.com" variant="outlined" sx={{ textTransform: 'none' }}>Email Us</Button>
                    <Button component="a" href="https://wa.me/2347046952003" target="_blank" rel="noopener noreferrer" variant="contained" sx={{ textTransform: 'none' }}>WhatsApp</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} sx={{ py: { xs: 4, md: 6 }, background: 'var(--section-bg)' }}>
        <Container maxWidth="md">
          <FAQ />
        </Container>
      </Box>
    </main>
  );
}