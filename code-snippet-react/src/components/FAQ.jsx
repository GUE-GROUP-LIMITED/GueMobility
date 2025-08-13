import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  {
    question: "What services does CODE-SNIPPET LIMITED offer?",
    answer:
      "CODE-SNIPPET LIMITED specializes in Software Development, Web Design, and Intranet Development. We provide tailored solutions to help businesses innovate, optimize operations, and secure their digital infrastructure.",
  },
  {
    question: "How can I request a consultation or project quote?",
    answer:
      "To request a consultation or a personalized project quote, simply fill out our contact form or email us at info@codesnippet.com. Our team will get back to you within 24 hours to discuss your requirements.",
  },
  {
    question: "Does CODE-SNIPPET LIMITED offer training programs?",
    answer:
      "Yes, we offer comprehensive IT training programs designed to upskill your team in areas such as cybersecurity, DevOps, cloud engineering, and automation. Our training programs are tailored to meet the specific needs of your organization.",
  },
  {
    question: "Is CODE-SNIPPET LIMITED a remote-first company?",
    answer:
      "Yes, we are a remote-first, globally distributed company. Our team operates across multiple time zones, ensuring seamless collaboration and support for clients worldwide.",
  },
  {
    question: "How does CODE-SNIPPET LIMITED ensure data security?",
    answer:
      "We prioritize data security by implementing industry-leading practices, including encryption, secure access controls, and regular security audits. Our solutions are designed to protect your digital assets and ensure compliance with global standards.",
  },
];

const FAQ = () => (
  <section style={{ padding: "2rem 0" }}>
    <Typography variant="h4" component="h2" gutterBottom>
      Frequently Asked Questions
    </Typography>
    {faqs.map((faq, idx) => (
      <Accordion key={idx}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="subtitle1" fontWeight={600}>{faq.question}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="body1">{faq.answer}</Typography>
        </AccordionDetails>
      </Accordion>
    ))}
  </section>
);

export default FAQ;
