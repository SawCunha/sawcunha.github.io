import { styled } from '@mui/material';
import { color, pageWidth } from '../../configuration/theme';

const Container = styled('div')`
  background-color: ${color.background};
`;

const Sections = styled('main')`
  > section {
    width: ${pageWidth};
    margin: 0 auto;
    padding: 3rem 0;
  }

  > section + section {
    border-top: 1px solid ${color.hairline};
  }
`;

export { Container, Sections };
