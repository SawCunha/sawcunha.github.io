import { Divider as DividerMUI, type DividerProps, styled } from '@mui/material';
import { color } from '../../configuration/theme';
import { DeviceType } from '../../model/types/DeviceType';

interface Props {
  $devicetype: DeviceType;
  $marginTop?: number;
  $current?: boolean;
}

const DividerStyle = styled(DividerMUI)<DividerProps & Props>`
  background: ${({ $current }) => ($current === true ? color.secondary : color.hairline)};
  ${({ $devicetype }) => ($devicetype === DeviceType.MOBILE ? 'margin-left: 0' : '')};
  ${({ $marginTop }) => ($marginTop === undefined ? '' : `margin-top: ${$marginTop}px`)};
`;

export { DividerStyle };
