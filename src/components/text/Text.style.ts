import { styled, Typography } from '@mui/material';
import type { ElementType } from 'react';
import { color, type } from '../../configuration/theme';

const Title = styled(Typography)<{ component?: ElementType }>`
  font-family: ${type.title};
  font-weight: 700;
  font-size: ${type.h2};
  line-height: 1.21;
  color: ${color.primaryText};
`;

const SubTitle = styled(Typography)<{ component?: ElementType }>`
  font-family: ${type.title};
  font-weight: 700;
  font-size: ${type.lead};
  line-height: 1.21;
`;

const Text = styled(Typography)`
  font-family: ${type.text};
  font-weight: 400;
  font-size: ${type.body};
  line-height: 1.5;
  max-width: ${type.measure};
  text-wrap: pretty;
`;

export { Title, SubTitle, Text };
