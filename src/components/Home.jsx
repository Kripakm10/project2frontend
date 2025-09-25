import React from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  createTheme,
  ThemeProvider,
  CssBaseline,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

// 🧑‍🎨 Reusing same theme as login/signup
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#009688', // Teal
    },
    secondary: {
      main: '#ff7043', // Coral
    },
    background: {
      default: '#f0f4f8',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

const Home = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* 🌆 Navigation Bar */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Smart City Portal
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">
            Login
          </Button>
          <Button color="inherit" component={RouterLink} to="/r">
            Register
          </Button>
        </Toolbar>
      </AppBar>

      {/* 🏙️ Hero Section with City Background */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '90vh',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542315192-1f61a1791f4c?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textAlign: 'center',
          px: 3,
        }}
      >
        <Box
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            p: 4,
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant="h3" color="primary" gutterBottom>
            Welcome to Smart City
          </Typography>
          <Typography
            variant="h6"
            color="textSecondary"
            gutterBottom
            sx={{ maxWidth: 600, mx: 'auto' }}
          >
            A unified platform to manage urban infrastructure, services, and data. Powered by technology, driven by people.
          </Typography>

          <Button
            variant="contained"
            color="secondary"
            size="large"
            component={RouterLink}
            to="/s"
            sx={{ mt: 3, px: 4, py: 1 }}
          >
            Get Started
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Home;
