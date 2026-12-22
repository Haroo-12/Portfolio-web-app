import React from 'react';
import LazySection from '../Components/LazySection';
import { LazySkillsComponent } from '../Routers/lazySections';

const Skills = () => {
  return (
    <section id="skills" aria-label="Technical Skills" className="scroll-mt-24">
      <LazySection>
        <LazySkillsComponent />
      </LazySection>
    </section>
  );
};

export default Skills;
