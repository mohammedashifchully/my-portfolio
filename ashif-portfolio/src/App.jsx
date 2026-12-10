

import { useLayoutEffect, useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

import useSmoothScroll from "./hooks/useSmoothScroll";
import { initializeScrollAnimations } from "./animations/scrollAnimations";

function App() {
  const appRef = useRef(null);

  useSmoothScroll();

  useLayoutEffect(() => {
    const cleanup = initializeScrollAnimations(appRef.current);

    return cleanup;
  }, []);

  return (
    <div ref={appRef}>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        
        <Contact />
      </main>
    </div>
  );
}

export default App;
