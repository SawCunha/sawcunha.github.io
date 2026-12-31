import { styled } from '@mui/material';
import { color, pageWidth } from '../../configuration/theme';

const Bar = styled('header')`
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: ${color.lead};
  color: ${color.onLead};
`;

const Container = styled('div')`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 4rem;
  width: ${pageWidth};
  margin: 0 auto;
`;

export { Bar, Container };
