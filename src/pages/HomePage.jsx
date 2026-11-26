import React from 'react';
import { Container, Box, Typography, Button, Grid } from '@mui/material';
import { AnimatedCounter } from '../components/UIComponents';
import { HeroIllustration } from '../components/HeroIllustration';
import { calculateExperience } from '../theme/theme';
import { useLightbox } from '../context/LightboxContext';

export const HomePage = () => {
  const yearsOfExperience = calculateExperience("2021-08-01");
  const { handleOpenLightbox } = useLightbox();

  return (
    <Box id="home">
      {/* Home Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: '#f8fafc',
          backgroundImage: `
            radial-gradient(circle at 18% 25%, rgba(197, 155, 39, 0.08) 0%, transparent 45%),
            radial-gradient(circle at 82% 70%, rgba(15, 44, 89, 0.07) 0%, transparent 50%),
            radial-gradient(circle at 50% 40%, rgba(255, 255, 255, 0.85) 0%, transparent 70%)
          `,
          pt: { xs: 12, md: 8 },
          pb: { xs: 6, md: 4 }
        }}
      >
        <Container maxWidth="xl" sx={{ zIndex: 2, position: 'relative', px: { xs: 2.5, sm: 4, md: 6, lg: 8 }, py: { xs: 4, md: 6 } }}>
          <Grid container spacing={{ xs: 5, md: 4, lg: 6 }} alignItems="center">
            {/* Left Column: Intro text & actions */}
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                {/* Main Monogram Logo Badge */}
                <Box
                  sx={{
                    display: 'inline-flex',
                    mb: { xs: 2.5, md: 3 },
                    animation: 'nameFloat 4s ease-in-out infinite'
                  }}
                >
                  <Box
                    component="img"
                    src="images/murali_logo.png"
                    alt="Murali Monogram Brand Logo"
                    onClick={() => handleOpenLightbox('images/murali_logo.png')}
                    sx={{
                      width: { xs: '90px', sm: '110px', md: '125px' },
                      height: { xs: '90px', sm: '110px', md: '125px' },
                      borderRadius: '22px',
                      border: '3px solid rgba(197, 155, 39, 0.25)',
                      boxShadow: '0 16px 36px rgba(15, 44, 89, 0.08)',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                      cursor: 'zoom-in',
                      backgroundColor: '#ffffff',
                      '&:hover': {
                        transform: 'scale(1.06) rotate(2deg)',
                        boxShadow: '0 25px 50px rgba(15, 44, 89, 0.18)',
                        borderColor: '#0F2C59'
                      }
                    }}
                  />
                </Box>

                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '34px', sm: '46px', md: '54px', lg: '62px' },
                    lineHeight: 1.15,
                    mb: 2,
                    fontWeight: 800,
                    letterSpacing: '-1.5px',
                    color: '#051d24',
                    textShadow: '0 2px 10px rgba(15, 44, 89, 0.05)'
                  }}
                >
                  Hello! I'm{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(120deg, #0F2C59 0%, #1A365D 25%, #D4AF37 50%, #C59B27 75%, #0F2C59 100%)',
                      backgroundSize: '200% auto',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'gradientShift 6s linear infinite, nameFloat 4s ease-in-out infinite',
                      display: 'inline-block',
                      transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'scale(1.04) rotate(1deg)',
                        textShadow: '0 0 30px rgba(15, 44, 89, 0.35)',
                      }
                    }}
                  >
                    Murali Palanisamy
                  </Box>
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '15px', sm: '19px', md: '21px', lg: '23px' },
                    color: '#C59B27',
                    mb: 2.5,
                    fontWeight: 600,
                    fontFamily: "'Fira Code', 'Space Mono', 'Courier New', monospace",
                    letterSpacing: '-0.5px',
                    display: 'inline-block',
                    animation: 'slideUpFade 0.8s ease-out',
                    whiteSpace: 'normal',
                    textAlign: { xs: 'center', md: 'left' }
                  }}
                >
                  Software Engineer | Full Stack Developer | Mobile App Developer
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '15px', sm: '17px', md: '18px' },
                    color: 'rgba(5, 29, 36, 0.78)',
                    maxWidth: { xs: '100%', md: '580px' },
                    mb: { xs: 3.5, md: 4.5 },
                    lineHeight: 1.8,
                    mx: { xs: 'auto', md: 0 }
                  }}
                >
                  I build modern, scalable web and mobile applications with a passion for clean architectures, seamless APIs, and high performance.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' }, flexWrap: 'wrap' }}>
                  <Button
                    component="a"
                    href="static/files/cv.pdf"
                    download="MuraliPalanisamy_CV.pdf"
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #0F2C59 0%, #0B203E 100%)',
                      color: '#ffffff',
                      fontSize: '15px',
                      fontWeight: 700,
                      px: 3.5,
                      py: 1.3,
                      borderRadius: '30px',
                      boxShadow: '0 4px 15px rgba(15, 44, 89, 0.3)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #0d9cb0 0%, #076d7b 100%)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    📄 Download CV
                  </Button>

                  <Button
                    onClick={() => {
                      const element = document.getElementById('personal-projects');
                      if (element) {
                        const yOffset = -70;
                        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                      }
                    }}
                    variant="outlined"
                    sx={{
                      color: '#0F2C59',
                      borderColor: '#0F2C59',
                      fontSize: '15px',
                      fontWeight: 700,
                      px: 3.5,
                      py: 1.3,
                      borderRadius: '30px',
                      backgroundColor: 'rgba(255, 255, 255, 0.6)',
                      '&:hover': {
                        backgroundColor: 'rgba(15, 44, 89, 0.08)',
                        borderColor: '#0F2C59'
                      }
                    }}
                  >
                    🚀 Explore Innovations
                  </Button>
                </Box>
              </Box>
            </Grid>

            {/* Right Column: Hero Illustration */}
            <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
              <HeroIllustration />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Counter Section */}
      <Box
        sx={{
          backgroundColor: '#eaedf2',
          py: 5,
          borderTop: '1px solid rgba(15, 44, 89, 0.12)',
          borderBottom: '1px solid rgba(15, 44, 89, 0.12)',
          position: 'relative',
          zIndex: 3
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center" alignItems="center">
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ color: '#0F2C59', fontWeight: 800, fontSize: { xs: '40px', md: '50px' } }}>
                  <AnimatedCounter endValue="10" />+
                </Typography>
                <Typography variant="subtitle1" sx={{ color: 'text.secondary', fontWeight: 600, mt: 0.5 }}>
                  Projects Completed
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ color: '#0F2C59', fontWeight: 800, fontSize: { xs: '40px', md: '50px' } }}>
                  <AnimatedCounter endValue="25" />+
                </Typography>
                <Typography variant="subtitle1" sx={{ color: 'text.secondary', fontWeight: 600, mt: 0.5 }}>
                  Happy Clients
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ color: '#0F2C59', fontWeight: 800, fontSize: { xs: '40px', md: '50px' } }}>
                  <AnimatedCounter endValue={yearsOfExperience} />+
                </Typography>
                <Typography variant="subtitle1" sx={{ color: 'text.secondary', fontWeight: 600, mt: 0.5 }}>
                  Years Experience
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
