import { Link as LinkMUI, styled } from '@mui/material';
import { color, type } from '../../configuration/theme';

const Container = styled('nav')`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 clamp(0.625rem, 2.6vw, 1.75rem);
  margin-left: auto;
`;

const Link = styled(LinkMUI)`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: ${color.onLead};
  font-family: ${type.text};
  font-size: clamp(0.9375rem, 0.85rem + 0.4vw, 1.0625rem);
  font-weight: 500;
`;

export { Container, Link };
