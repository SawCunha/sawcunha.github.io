import type React from 'react';
import { theme } from './configuration/theme';
import { Home } from './pages/home';
import { CssBaseline, ThemeProvider } from '@mui/material';
import './tokens.css';
import './fonts.css';
import './App.css';

function App(): React.ReactElement {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  );
}

export default App;
