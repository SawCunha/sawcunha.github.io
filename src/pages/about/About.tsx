import type React from 'react';
import type { FunctionComponent } from 'react';
import { Divider } from '../../components/divider';
import { Title, Text } from '../../components/text';
import { about } from '../../model/About';
import { SocialLinks } from '../../components/socialLinks';
import { Container, GrouText, SocialGroup } from './About.style';

export const About: FunctionComponent = (): React.ReactElement => (
  <Container id="AboutMe">
    <Title component="h2">{about.title}</Title>
    <GrouText>
      <Divider
        marginRight={2}
        marginLeft={0}
        width={'0.25rem'}
        borderRadius={5}
        orientation={'vertical'}
      />
      <Text>{about.description}</Text>
    </GrouText>
    <SocialGroup>
      <SocialLinks />
    </SocialGroup>
  </Container>
);
