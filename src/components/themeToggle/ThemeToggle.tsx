import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';
import { IconButton } from '@mui/material';
import type React from 'react';
import type { FunctionComponent } from 'react';
import { useThemeMode } from './useThemeMode';

export const ThemeToggle: FunctionComponent = (): React.ReactElement => {
  const { mode, toggle } = useThemeMode();
  const label = mode === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';

  return (
    <IconButton
      onClick={toggle}
      aria-label={label}
      title={label}
      color="inherit"
      sx={{ width: 44, height: 44, marginRight: '-0.625rem' }}>
      {mode === 'dark' ? <LightModeIcon aria-hidden /> : <DarkModeIcon aria-hidden />}
    </IconButton>
  );
};
