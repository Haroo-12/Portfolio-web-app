import React from 'react';
import LazySection from '../Components/LazySection';
import { LazyAboutComponent } from '../Routers/lazySections';

const About = () => {
  return (
    <section id="about" aria-label="About Me" className="scroll-mt-24">
      <LazySection>
        <LazyAboutComponent />
      </LazySection>
    </section>
  );
};

export default About;
