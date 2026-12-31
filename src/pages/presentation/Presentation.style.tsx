import { styled } from '@mui/material';
import { color, pageWidth } from '../../configuration/theme';

const Band = styled('div')`
  background-color: ${color.lead};
`;

const Container = styled('section')`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  width: ${pageWidth};
  margin: 0 auto;
  padding: 2.5rem 0 3.5rem;
`;

export { Band, Container };
