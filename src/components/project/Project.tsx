import type React from 'react';
import type { FunctionComponent } from 'react';
import { SubTitle, Text } from '../text';
import { ProjectCard, GroupChip, Chip, Link, Title } from './Project.style';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

interface Props {
  technologies: string[];
  nameProject: string;
  description: string;
  url: string;
}

export const Project: FunctionComponent<Props> = ({
  technologies,
  nameProject,
  description,
  url
}: Props): React.ReactElement => (
  <ProjectCard elevation={0}>
    <Title>
      <Link href={url} underline="hover" target="_blank" rel="noopener noreferrer">
        <SubTitle component="h4">{nameProject}</SubTitle>
      </Link>

      <Link
        href={url}
        underline="hover"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${nameProject} no GitHub`}>
        <OpenInNewIcon aria-hidden color="primary" />
      </Link>
    </Title>
    <Text color="textSecondary">{description}</Text>
    <GroupChip>
      {technologies.length > 0 &&
        technologies.map((technology) => <Chip key={technology} label={technology} />)}
    </GroupChip>
  </ProjectCard>
);
