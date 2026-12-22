import React from 'react';
import LazySection from '../Components/LazySection';
import { LazyContactComponent } from '../Routers/lazySections';

const Contact = () => {
  return (
    <section id="contact" aria-label="Contact" className="scroll-mt-24">
      <LazySection>
        <LazyContactComponent />
      </LazySection>
    </section>
  );
};

export default Contact;
