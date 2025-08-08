import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Values from './components/Values';
import Services from './components/Services';
import References from './components/References';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('etusivu');

  // Handle smooth scrolling when section changes
  useEffect(() => {
    if (activeSection !== 'etusivu') {
      const element = document.getElementById(activeSection);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-white">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {activeSection === 'yhteystiedot' ? (
        <main>
          <section id="yhteystiedot">
            <ContactPage />
          </section>
        </main>
      ) : (
        <main>
          {/* Hero Section - Etusivu */}
          <section id="etusivu">
            <Hero />
          </section>

          {/* Experience Section */}
          <section id="experience">
            <Experience />
          </section>

          {/* Services Section - Palvelut */}
          <section id="palvelut">
            <Services />
          </section>

          {/* References Section - Referenssit */}
          <section id="referenssit">
            <References />
          </section>

          {/* Values Section */}
          <section id="values">
            <Values />
          </section>

          {/* Contact Section - CTA */}
          <section id="contact-cta">
            <Contact />
          </section>
        </main>
      )}

      <Footer />
    </div>
  );
}

export default App;