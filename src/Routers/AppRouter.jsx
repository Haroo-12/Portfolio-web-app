import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PortfolioProvider } from '../Context/PortfolioContext';
import MainLayout from '../Layout/MainLayout';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Project from '../Pages/Project';
import Services from '../Pages/Services';
import Skills from '../Pages/Skills';
import Contact from '../Pages/Contact';

const PortfolioLanding = () => (
  <>
    <Home />
    <About />
    <Project />
    <Services />
    <Skills />
    <Contact />
  </>
);

const AppRouter = () => {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<PortfolioLanding />} />
            <Route path="/home" element={<PortfolioLanding />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Project />} />
            <Route path="/services" element={<Services />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </PortfolioProvider>
    </BrowserRouter>
  );
};

export default AppRouter;
