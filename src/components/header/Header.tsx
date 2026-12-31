import React, { type FunctionComponent } from 'react';
import { Avatar } from '../avatar';
import { Navbar } from '../navbar';
import { Bar, Container } from './Header.style';

export const Header: FunctionComponent = (): React.ReactElement => (
  <Bar>
    <Container>
      <Avatar altAvatar="Avatar Samuel Cunha" urlAvatar="/avatar/avatar.svg" />
      <Navbar />
    </Container>
  </Bar>
);
