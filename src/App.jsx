import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Activities from './components/Activities';
import Statistics from './components/Statistics';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-layout">
      {/* 1. Fixed / Sticky Navigation Bar */}
      <Navbar />

      {/* Main Single-Page Content Flow */}
      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About / Introduction Section */}
        <About />

        {/* 4. Activities / 5 Core Sessions Section */}
        <Activities />

        {/* 5. Statistics Counter Section */}
        <Statistics />

        {/* 6. Gallery & Lightbox Section */}
        <Gallery />

        {/* 7. Testimonials Section */}
        <Testimonials />

        {/* 8. Call To Action Section */}
        <CTA />

        {/* 9. Contact / Coordinator Inquiries Section */}
        <Contact />
      </main>

      {/* 10. Corporate Footer */}
      <Footer />
    </div>
  );
}
