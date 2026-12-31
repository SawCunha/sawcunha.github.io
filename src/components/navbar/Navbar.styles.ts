import { Link as LinkMUI, styled } from '@mui/material';
import { color, type } from '../../configuration/theme';

const Container = styled('nav')`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 clamp(0.75rem, 3vw, 1.75rem);
`;

const Link = styled(LinkMUI)`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: ${color.text};
  font-family: ${type.text};
  font-size: ${type.body};
  font-weight: 500;
`;

export { Container, Link };
