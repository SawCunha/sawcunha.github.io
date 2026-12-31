import { createTheme } from '@mui/material/styles';
import { color, type } from './tokens';

const fill = (main: string, contrastText: string): Record<string, string> => ({
  main,
  light: main,
  dark: main,
  contrastText
});

/** As cores são variáveis CSS: trocar data-theme no <html> troca o tema sem renderizar de novo. */
export const theme = createTheme({
  cssVariables: { nativeColor: true },
  palette: {
    primary: { ...fill(color.primaryText, color.background), main: color.primaryText },
    secondary: { ...fill(color.secondary, color.onFill), main: color.secondary },
    background: { default: color.background, paper: color.card },
    text: { primary: color.text, secondary: color.textMuted },
    divider: color.hairline
  },
  typography: {
    fontFamily: type.text
  }
});
