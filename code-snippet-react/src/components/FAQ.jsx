import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Card, CardContent } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  {
    question: "What services does GUE Engineering offer?",
    answer:
      "GUE Engineering provides Engineering & Technology services, Manufacturing and MSME support, Systems Integration and Automation, Software development, and Professional technical training. We deliver practical, ESG-aligned solutions for industry and IT.",
    icon: "engineering"
  },
  {
    question: "How can I request a consultation or project quote?",
    answer:
      "To request a consultation or a personalized project quote, simply fill out our contact form or email us at info@gueengineering.com. Our team will get back to you within 24 hours to discuss your requirements and provide a detailed proposal.",
    icon: "request_quote"
  },
  {
    question: "Does GUE Engineering offer training programs?",
    answer:
      "Yes, we offer instructor-led and hands-on technical training in systems engineering, automation, software development, and operational best practices. Programs are tailored for professionals and MSMEs to build internal capability.",
    icon: "school"
  },
  {
    question: "Is GUE Engineering a remote-first company?",
    answer:
      "Yes, we are a remote-first, globally distributed company. Our team operates across multiple time zones, ensuring seamless collaboration and 24/7 support for clients worldwide. This approach allows us to access global talent and provide cost-effective solutions.",
    icon: "public"
  },
  {
    question: "How does GUE Engineering ensure data security?",
    answer:
      "We prioritize data and operational security by implementing industry-leading practices, secure access controls, regular audits, and compliance with applicable standards. Our engineering and cybersecurity practices are designed to protect both digital and operational assets.",
    icon: "security"
  },
  {
    question: "What makes GUE Engineering different from other firms?",
    answer:
      "Our multidisciplinary approach — combining engineering, automation, software, and professional training — plus a strong focus on MSME support and ESG alignment sets us apart. We deliver practical, measurable outcomes for industry and IT.",
    icon: "star"
  }
];

const FAQ = () => (
  <Box>
        <Card sx={{ mb: 4, background: 'var(--card-bg)', boxShadow: 3 }}>
      <CardContent sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={700} gutterBottom color="primary" sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          mb: 2
        }}>
          <span className="material-icons" style={{ fontSize: '2.5rem' }}>help_center</span>
          Frequently Asked Questions
        </Typography>
        <Typography variant="body1" sx={{ color: 'var(--muted-text)', fontSize: '1.1rem', maxWidth: 600, mx: 'auto' }}>
          Find answers to common questions about our services, processes, and company. Can't find what you're looking for? Feel free to contact us directly.
        </Typography>
      </CardContent>
    </Card>

    <Box sx={{ '& .MuiAccordion-root': { mb: 2, borderRadius: 2, boxShadow: 2 } }}>
      {faqs.map((faq, idx) => (
        <Accordion
          key={idx}
          sx={{
            '&:before': { display: 'none' },
            borderRadius: '12px !important',
            background: 'var(--card-bg)',
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: 'var(--accent-1)', fontSize: '1.8rem' }} />}
            sx={{
              borderRadius: '12px',
              '&:hover': {
                bgcolor: 'rgba(25, 118, 210, 0.04)'
              },
              '& .MuiAccordionSummary-content': {
                alignItems: 'center',
                gap: 2
              }
            }}
          >
            <span className="material-icons" style={{
              color: 'var(--accent-1)',
              fontSize: '24px',
              marginRight: '8px'
            }}>
              {faq.icon}
            </span>
            <Typography variant="h6" fontWeight={600} sx={{ color: 'var(--hero-text)', fontSize: '1.1rem' }}>
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0, pb: 3, px: 3 }}>
            <Box sx={{ ml: 5 }}>
              <Typography variant="body1" sx={{
                color: 'var(--muted-text)',
                fontSize: '1.05rem',
                lineHeight: 1.7,
                pl: 1,
                borderLeft: 3,
                borderLeftColor: 'var(--accent-1)'
              }}>
                {faq.answer}
              </Typography>
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  </Box>
);

export default FAQ;
