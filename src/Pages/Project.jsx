import React from 'react';
import LazySection from '../Components/LazySection';
import { LazyProjectComponent } from '../Routers/lazySections';

const Project = () => {
  return (
    <section id="projects" aria-label="Featured Projects" className="scroll-mt-24">
      <LazySection>
        <LazyProjectComponent />
      </LazySection>
    </section>
  );
};

export default Project;
