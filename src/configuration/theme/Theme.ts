import { createTheme } from '@mui/material/styles';
import { color, type } from './tokens';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: color.primary, contrastText: color.onPrimary },
    secondary: { main: color.secondary, contrastText: color.onSecondary },
    info: { main: color.primary },
    background: { default: color.background, paper: color.surface },
    text: { primary: color.text, secondary: color.textMuted },
    divider: color.hairline
  },
  typography: {
    fontFamily: type.text
  }
});
