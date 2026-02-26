import React from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';
import './index.css';

function App() {
  useScrollReveal();

  return (
    <div className="app-container">
      {/* Dynamic Background */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <Navbar />

      <main>
        <Hero />
        <Experience />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

export default App;
