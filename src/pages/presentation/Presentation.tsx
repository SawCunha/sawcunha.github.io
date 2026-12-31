import type React from 'react';
import type { FunctionComponent } from 'react';
import { PresentationImage } from '../../components/presentationImage';
import { PresentationInfo } from '../../components/presentationInfo';
import { Band, Container } from './Presentation.style';

export const Presentation: FunctionComponent = (): React.ReactElement => (
  <Band>
    <Container id="Presentation">
      <PresentationInfo />
      <PresentationImage />
    </Container>
  </Band>
);
