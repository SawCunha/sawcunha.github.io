import type React from 'react';
import type { FunctionComponent } from 'react';
import { Avatar } from '../avatar';
import { Navbar } from '../navbar';
import { ThemeToggle } from '../themeToggle';
import { Bar, Container } from './Header.style';

export const Header: FunctionComponent = (): React.ReactElement => (
  <Bar>
    <Container>
      <Avatar
        altAvatar="Avatar Samuel Cunha"
        urlAvatar="/avatar/avatar.svg"
        width={48}
        height={48}
        margin={0}
      />
      <Navbar />
      <ThemeToggle />
    </Container>
  </Bar>
);
