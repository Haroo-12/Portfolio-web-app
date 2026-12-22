import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

export default MainLayout;
