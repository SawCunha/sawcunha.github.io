import { Box, Chip, styled } from '@mui/material';
import { color } from '../../configuration/theme';

const Container = styled('section')`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2rem;
`;

const GrouText = styled(Box)`
  display: flex;
`;

const CurrentBadge = styled(Chip)`
  background: ${color.secondary};
  color: ${color.onSecondary};
  height: 1.375rem;
  font-size: 0.8125rem;
  font-weight: 700;
  border-radius: 0.25rem;
`;

const Header = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.75rem;
  margin-bottom: 0.25rem;
`;

const TextGroup = styled(Box)`
  display: grid;
  gap: 0.75rem 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 19rem 1fr;
  }
`;

export { Container, GrouText, CurrentBadge, Header, TextGroup };
