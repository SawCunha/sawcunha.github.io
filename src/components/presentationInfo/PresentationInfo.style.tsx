import { Paper, styled, Typography } from '@mui/material';
import type { ElementType } from 'react';
import { color, type } from '../../configuration/theme';

const Container = styled(Paper)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  max-width: 30rem;

  background: transparent;
`;

const Name = styled(Typography)<{ component?: ElementType }>`
  font-family: ${type.title};
  font-weight: 700;
  font-size: ${type.display};
  line-height: 1.1;
  color: ${color.text};
`;

const Office = styled(Typography)`
  font-family: ${type.text};
  font-weight: 500;
  font-size: ${type.lead};
  line-height: 1.45;
  color: ${color.primary};
  margin-bottom: 0.75rem;
`;

const Nickname = styled(Typography)`
  font-family: ${type.text};
  font-size: ${type.caption};
  color: ${color.textMuted};
  margin-top: 0.75rem;
`;

export { Container, Name, Office, Nickname };
