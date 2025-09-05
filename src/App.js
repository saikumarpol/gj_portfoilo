import React, { useState, useEffect, createContext } from "react";
import { ScreenFitText } from "./components/Bootingpage";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const BootingContext = createContext();

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (booting) {
    return <ScreenFitText />;
  }

  return (
    <BootingContext.Provider value={{ setBooting }}>
      <div className="bg-white text-black transition-colors duration-300">
        {/* Global reset to remove unwanted gaps */}
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          html, body {
            margin: 0;
            padding: 0;
          }
          section {
            margin: 0 !important;
            padding: 0 !important;
          }
        `}</style>

        <Navbar />

        <section id="home">
          <Home />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="achievements">
          <Achievements />
        </section>
        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </div>
    </BootingContext.Provider>
  );
}
