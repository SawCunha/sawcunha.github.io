import type React from 'react';
import type { FunctionComponent } from 'react';
import type { FeaturedProject as FeaturedProjectM } from '../../model/Project';
import { Chip, GroupChip } from '../project/Project.style';
import { SubTitle, Text } from '../text';
import {
  Actions,
  Body,
  CodeLink,
  FeaturedCard,
  OpenLink,
  Preview,
  Screen
} from './FeaturedProject.style';

interface Props {
  project: FeaturedProjectM;
}

export const FeaturedProject: FunctionComponent<Props> = ({
  project
}: Props): React.ReactElement => (
  <FeaturedCard elevation={0}>
    <Preview>
      <Screen
        src={project.image}
        alt={project.imageAlt}
        $wide={project.wideImage === true}
        loading="lazy"
      />
    </Preview>
    <Body>
      <div>
        <SubTitle component="h4">{project.name}</SubTitle>
        <Text color="primary">{project.tagline}</Text>
      </div>
      <Text color="textSecondary">{project.description}</Text>
      <GroupChip>
        {project.technologies.map((technology) => (
          <Chip key={technology} label={technology} />
        ))}
      </GroupChip>
      <Actions>
        <OpenLink
          href={project.site}
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          aria-label={`${project.action}: ${project.name}`}>
          {project.action}
        </OpenLink>
        <CodeLink
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          aria-label={`Ver código: ${project.name} no GitHub`}>
          Ver código
        </CodeLink>
      </Actions>
    </Body>
  </FeaturedCard>
);
