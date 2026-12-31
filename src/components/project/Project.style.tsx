import { Box, Card, styled, Chip as ChipMUI, Link as LinkMUI } from '@mui/material';
import { color, type } from '../../configuration/theme';

const ProjectCard = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: ${color.surface};
  border: 1px solid ${color.hairline};
  border-radius: 0.75rem;
  padding: 1.25rem;
`;

const GroupChip = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-top: auto;
  padding-top: 0.5rem;
`;

const Chip = styled(ChipMUI)`
  background: ${color.surfaceRaised};
  color: ${color.primary};
  font-family: ${type.text};
  font-size: 0.8125rem;
  font-weight: 500;
  border-radius: 0.375rem;
  height: 1.625rem;
`;

const Link = styled(LinkMUI)`
  color: ${color.text};
`;

const Title = styled(Box)`
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
`;

export { ProjectCard, GroupChip, Chip, Link, Title };
