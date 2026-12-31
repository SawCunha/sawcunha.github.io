import type React from 'react';
import type { FunctionComponent } from 'react';
import { FeaturedProject } from '../../components/featuredProject';
import { Project } from '../../components/project';
import { SubTitle, Title } from '../../components/text';
import { featuredProjects, type Project as ProjectM, projects } from '../../model/Project';
import { Container, GridFeatured, GridProjects, Button } from './Projects.style';

export const Projects: FunctionComponent = (): React.ReactElement => (
  <Container id="Projects">
    <Title component="h2">Projects</Title>
    <SubTitle component="h3">Em destaque</SubTitle>
    <GridFeatured>
      {featuredProjects.map((project) => (
        <FeaturedProject key={project.name} project={project} />
      ))}
    </GridFeatured>
    <SubTitle component="h3">Outros projetos</SubTitle>
    <GridProjects>
      {projects.map((project: ProjectM) => (
        <Project
          key={project.name}
          technologies={project.technologies}
          nameProject={project.name}
          description={project.description}
          url={project.url}
        />
      ))}
    </GridProjects>
    <Button
      href="https://github.com/SawCunha?tab=repositories"
      target="_blank"
      rel="noopener noreferrer"
      underline="none">
      SEE ALL PROJECTS
    </Button>
  </Container>
);
