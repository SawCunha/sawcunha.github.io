import { Box, styled } from '@mui/material';

const Container = styled('section')`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.75rem;
`;

const CategoryGroup = styled(Box)`
  width: 100%;
`;

const GridSkills = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(7.5rem, 1fr));
  gap: 0.75rem;
  margin-top: 0.75rem;
`;

export { CategoryGroup, Container, GridSkills };
