import { Box, styled } from '@mui/material';
import { color } from '../../configuration/theme';

const Container = styled('section')`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
`;

const GrouText = styled(Box)`
  display: flex;
`;

const SocialGroup = styled(Box)`
  color: ${color.primaryText};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

export { Container, GrouText, SocialGroup };
