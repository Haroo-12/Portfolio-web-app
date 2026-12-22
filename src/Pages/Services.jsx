import React from 'react';
import LazySection from '../Components/LazySection';
import { LazyServicesComponent } from '../Routers/lazySections';

const Services = () => {
  return (
    <section id="services" aria-label="Services" className="scroll-mt-24">
      <LazySection>
        <LazyServicesComponent />
      </LazySection>
    </section>
  );
};

export default Services;
