import type React from 'react';
import type { FunctionComponent } from 'react';
import { Avatar } from '../avatar';
import { Text } from '../text';
import { GroupSkill, IconTile } from './Skill.style';

interface Props {
  icon: string;
  nameSkill: string;
}

export const Skill: FunctionComponent<Props> = ({ icon, nameSkill }: Props): React.ReactElement => (
  <GroupSkill elevation={0}>
    <IconTile>
      <Avatar width={40} height={40} variant="square" margin={0} altAvatar="" urlAvatar={icon} />
    </IconTile>
    <Text>{nameSkill}</Text>
  </GroupSkill>
);
