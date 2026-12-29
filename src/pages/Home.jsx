import { useEffect, useRef } from "react";
import About from "../components/About/About";
import Contact from "../components/Contact/Contact";
import Counters from "../components/Counters/Counters";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Portfolio from "../components/Portfolio/Portfolio";
import Services from "../components/Services/Services";
import Skills from "../components/Skills/Skills";

/** The one-page site. New sections go inside <main>, with the id used in config/navigation.js. */
function Home() {
  const main = useRef(null);

  // Links such as /#about: keep that section in place while the ones above it load, until the visitor takes over.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return undefined;
    const observer = new ResizeObserver(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    const stop = () => observer.disconnect();
    const takeover = ["wheel", "touchstart", "pointerdown", "keydown"];
    observer.observe(main.current);
    takeover.forEach((event) => window.addEventListener(event, stop, { once: true, passive: true }));
    const timer = setTimeout(stop, 5000);
    return () => {
      stop();
      clearTimeout(timer);
      takeover.forEach((event) => window.removeEventListener(event, stop));
    };
  }, []);

  return (
    <>
      <Header />
      <main ref={main}>
        <Hero />
        <Services />
        <About />
        <Skills />
        <Portfolio />
        <Counters />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default Home;
