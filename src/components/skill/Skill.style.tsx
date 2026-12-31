import { Box, Card, styled } from '@mui/material';
import { color } from '../../configuration/theme';

const GroupSkill = styled(Card)`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: transparent;
  border: 1px solid ${color.hairline};
  border-radius: 0.75rem;
  padding: 0.75rem 0.5rem;
`;

const IconTile = styled(Box)`
  padding: 0.375rem;
  border-radius: 0.625rem;
  margin-bottom: 0.375rem;
  background: ${color.iconTile};
`;

export { GroupSkill, IconTile };
