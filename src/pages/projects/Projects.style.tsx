import { Box, Link, styled } from '@mui/material';
import { color, type } from '../../configuration/theme';

const Container = styled('section')`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
`;

const GridFeatured = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: 1rem;
  width: 100%;
  margin-bottom: 1rem;
`;

const GridProjects = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
  width: 100%;
`;

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  background: ${color.primarySoft};
  color: ${color.onPrimary};
  font-family: ${type.text};
  font-size: 1rem;
  font-weight: 700;
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border-radius: 0.375rem;

  &:hover {
    background: ${color.primary};
  }
`;

export { Container, GridFeatured, GridProjects, Button };
