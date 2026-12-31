import { Box } from '@mui/material';
import type React from 'react';
import type { FunctionComponent } from 'react';
import { Container } from './PresentationImage.style';

export const PresentationImage: FunctionComponent = (): React.ReactElement => (
  <Container elevation={0}>
    <Box
      component="img"
      sx={{
        height: 200,
        width: 200,
        borderRadius: 50,
        margin: 0
      }}
      alt="Foto de Samuel Cunha"
      src={'/avatar/perfil.jpg'}
    />
  </Container>
);
