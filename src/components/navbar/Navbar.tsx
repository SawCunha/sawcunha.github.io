import type React from 'react';
import type { FunctionComponent } from 'react';
import { Container, Link } from './Navbar.styles';

export const Navbar: FunctionComponent = (): React.ReactElement => (
  <Container>
    <Link href="#AboutMe" underline="hover">
      About
    </Link>
    <Link href="#Experiences" underline="hover">
      Experiences
    </Link>
    <Link href="#Projects" underline="hover">
      Projects
    </Link>
    <Link href="#Skills" underline="hover">
      Skills
    </Link>
  </Container>
);
