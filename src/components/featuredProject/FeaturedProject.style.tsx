import { Box, Card, Link as LinkMUI, styled } from '@mui/material';
import { color, type } from '../../configuration/theme';

const FeaturedCard = styled(Card)`
  display: flex;
  flex-direction: column;
  background: ${color.surface};
  border: 1px solid ${color.hairline};
  border-radius: 0.75rem;
`;

/** Janela marinho que mostra o topo da tela do app. */
const Preview = styled(Box)`
  display: flex;
  justify-content: center;
  height: 17rem;
  padding: 1.5rem 1.5rem 0;
  overflow: hidden;
  background: ${color.lead};
`;

const Screen = styled('img')<{ $wide: boolean }>`
  display: block;
  width: ${({ $wide }) => ($wide ? '100%' : '15rem')};
  max-width: 100%;
  height: ${({ $wide }) => ($wide ? '100%' : 'auto')};
  align-self: flex-start;
  object-fit: cover;
  object-position: top left;
  border-radius: 0.75rem 0.75rem 0 0;
`;

const Body = styled(Box)`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
`;

const Actions = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
`;

const OpenLink = styled(LinkMUI)`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border-radius: 0.375rem;
  background: ${color.primarySoft};
  color: ${color.onPrimary};
  font-family: ${type.text};
  font-size: 1rem;
  font-weight: 700;

  &:hover {
    background: ${color.primary};
  }
`;

const CodeLink = styled(LinkMUI)`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: ${color.primary};
  font-family: ${type.text};
  font-size: 1rem;
`;

export { Actions, Body, CodeLink, FeaturedCard, OpenLink, Preview, Screen };
