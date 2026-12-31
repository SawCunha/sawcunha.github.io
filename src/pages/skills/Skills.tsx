import type React from 'react';
import type { FunctionComponent } from 'react';
import { Skill as SkillUI } from '../../components/skill';
import { SubTitle, Title } from '../../components/text';
import { type Skill, skillCategories, skills } from '../../model/Skill';
import { CategoryGroup, Container, GridSkills } from './Skills.style';

export const Skills: FunctionComponent = (): React.ReactElement => (
  <Container id="Skills">
    <Title component="h2">Skills</Title>
    {skillCategories.map((category) => {
      const categorySkills = skills.filter((skill: Skill) => skill.category === category);
      if (categorySkills.length === 0) return null;

      return (
        <CategoryGroup key={category}>
          <SubTitle component="h3">{category}</SubTitle>
          <GridSkills>
            {categorySkills.map((skill: Skill) => (
              <SkillUI key={skill.name} icon={skill.icon} nameSkill={skill.name} />
            ))}
          </GridSkills>
        </CategoryGroup>
      );
    })}
  </Container>
);
