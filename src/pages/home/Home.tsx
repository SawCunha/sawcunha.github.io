import type React from 'react';
import type { FunctionComponent } from 'react';
import { Footer } from '../../components/footer';
import { Header } from '../../components/header';
import { About } from '../about';
import { Presentation } from '../presentation';
import { Projects } from '../projects';
import { Skills } from '../skills';
import { Experiences } from '../experiences';
import { Container, Sections } from './Home.style';

export const Home: FunctionComponent = (): React.ReactElement => (
  <Container>
    <Header />
    <Presentation />
    <Sections>
      <About />
      <Experiences />
      <Projects />
      <Skills />
    </Sections>
    <Footer />
  </Container>
);
