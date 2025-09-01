import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Card, CardContent } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  {
    question: "What services does CODE-SNIPPET LIMITED offer?",
    answer:
      "CODE-SNIPPET LIMITED specializes in Software Development, Web Design, and Intranet Development. We provide tailored solutions to help businesses innovate, optimize operations, and secure their digital infrastructure with cutting-edge technology.",
    icon: "code"
  },
  {
    question: "How can I request a consultation or project quote?",
    answer:
      "To request a consultation or a personalized project quote, simply fill out our contact form or email us at info@codesnippet.com. Our team will get back to you within 24 hours to discuss your requirements and provide a detailed proposal.",
    icon: "request_quote"
  },
  {
    question: "Does CODE-SNIPPET LIMITED offer training programs?",
    answer:
      "Yes, we offer comprehensive IT training programs designed to upskill your team in areas such as cybersecurity, DevOps, cloud engineering, and automation. Our training programs are tailored to meet the specific needs of your organization and delivered by industry experts.",
    icon: "school"
  },
  {
    question: "Is CODE-SNIPPET LIMITED a remote-first company?",
    answer:
      "Yes, we are a remote-first, globally distributed company. Our team operates across multiple time zones, ensuring seamless collaboration and 24/7 support for clients worldwide. This approach allows us to access global talent and provide cost-effective solutions.",
    icon: "public"
  },
  {
    question: "How does CODE-SNIPPET LIMITED ensure data security?",
    answer:
      "We prioritize data security by implementing industry-leading practices, including end-to-end encryption, secure access controls, regular security audits, and compliance with global standards like GDPR. Our cybersecurity expertise ensures your digital assets are protected at all times.",
    icon: "security"
  },
  {
    question: "What makes CODE-SNIPPET LIMITED different from other tech companies?",
    answer:
      "Our unique combination of remote-first operations, global talent, and focus on Software Development, Web Design, and Intranet Development sets us apart. We offer personalized solutions, 24/7 support, and a commitment to innovation that drives real business results for our clients.",
    icon: "star"
  }
];

const FAQ = () => (
  <Box>
    <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)', boxShadow: 3 }}>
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
        <Typography variant="body1" sx={{ color: '#666', fontSize: '1.1rem', maxWidth: 600, mx: 'auto' }}>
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
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#1976d2', fontSize: '1.8rem' }} />}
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
              color: '#1976d2',
              fontSize: '24px',
              marginRight: '8px'
            }}>
              {faq.icon}
            </span>
            <Typography variant="h6" fontWeight={600} sx={{ color: '#333', fontSize: '1.1rem' }}>
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0, pb: 3, px: 3 }}>
            <Box sx={{ ml: 5 }}>
              <Typography variant="body1" sx={{
                color: '#555',
                fontSize: '1.05rem',
                lineHeight: 1.7,
                pl: 1,
                borderLeft: 3,
                borderLeftColor: '#e3f2fd'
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
