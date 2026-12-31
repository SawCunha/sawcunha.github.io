import type React from 'react';
import type { FunctionComponent } from 'react';
import { Divider } from '../../components/divider';
import { allExperiences } from '../../model/Experience';
import { SubTitle, Text, Title } from '../../components/text';
import { Container, CurrentBadge, GrouText, Header, TextGroup } from './Experiences.style';

export const Experiences: FunctionComponent = (): React.ReactElement => (
  <Container id="Experiences">
    <Title component="h2">{allExperiences.title}</Title>

    {allExperiences.experiences.map((experience, index) => (
      <GrouText key={index}>
        <Divider
          marginRight={2}
          marginLeft={0}
          width={'0.25rem'}
          borderRadius={5}
          orientation={'vertical'}
          current={experience.current}
        />
        <TextGroup>
          <div>
            <Header>
              <SubTitle component="h3">{experience.company}</SubTitle>
              {experience.current === true && <CurrentBadge label="Atual" size="small" />}
            </Header>
            {experience.role !== undefined && <Text color="textSecondary">{experience.role}</Text>}
            <Text color="textSecondary">{experience.period}</Text>
          </div>
          <Text>{experience.description}</Text>
        </TextGroup>
      </GrouText>
    ))}
  </Container>
);
