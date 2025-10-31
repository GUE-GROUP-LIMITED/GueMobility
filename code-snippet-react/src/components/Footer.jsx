import { Link } from 'react-router-dom';
import { Box, Container, Typography, Stack, IconButton } from '@mui/material';

export default function Footer() {
    return (
        <Box component="footer" sx={{ bgcolor: 'var(--new-brown)', color: 'var(--bg-grey)', borderTop: '1px solid var(--new-grey)', mt: 6 }}>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} justifyContent="space-between" alignItems="center">
                    {/* Brand */}
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'var(--bg-grey)', letterSpacing: 1 }}>GUE ENGINEERING LIMITED</Typography>
                        <Typography variant="caption" sx={{ color: 'var(--new-grey)', display: 'block' }}>Engineering • Systems Integration • Manufacturing Support</Typography>
                    </Box>

                    {/* Links */}
                    <Stack direction="row" spacing={2} component="nav" sx={{ display: { xs: 'none', md: 'flex' } }}>
                        <Link to="/" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>Home</Link>
                        <Link to="/services" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>Services</Link>
                        <Link to="/about" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>About</Link>
                        <Link to="/blog" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>Blog</Link>
                        <Link to="/careers" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>Careers</Link>
                        <Link to="/contact" style={{ color: 'var(--bg-grey)', textDecoration: 'none' }}>Contact</Link>
                    </Stack>

                    {/* Contact & Social */}
                    <Stack direction="row" spacing={1} alignItems="center">
                        <a href="mailto:info@gueengineering.com" style={{ color: 'var(--bg-grey)', textDecoration: 'none', fontWeight: 600 }}>info@gueengineering.com</a>
                        <IconButton component="a" href="https://www.linkedin.com/company/codnippet/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" sx={{ color: 'var(--bg-grey)' }}>
                            <span className="material-icons">business_center</span>
                        </IconButton>
                        <IconButton component="a" href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" sx={{ color: 'var(--bg-grey)' }}>
                            <span className="material-icons">code</span>
                        </IconButton>
                    </Stack>
                </Stack>
            </Container>

            <Box sx={{ bgcolor: 'rgba(0,0,0,0.06)', py: 1 }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'var(--new-grey)' }}>&copy; {new Date().getFullYear()} GUE ENGINEERING LIMITED — All rights reserved.</Typography>
                </Container>
            </Box>
        </Box>
    );
}