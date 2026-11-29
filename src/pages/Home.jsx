import Navbar from "../components/navigation/Navbar";
import Hero from "../components/sections/Hero";
import TechMarquee from "../components/sections/TechMarquee";
import Projects from "../components/sections/Projects";
import AboutPreview from "../components/sections/AboutPreview";
import ContactCTA from "../components/sections/ContactCTA";
import Footer from "../components/sections/Footer";
import Experience from "../components/sections/Experience";
import Skills from "../components/sections/Skills";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <AboutPreview />
        <Experience />
        <Skills />
        <ContactCTA />
      </main>
      <Footer />

      {/* Footer will be added next */}
    </>
  );
}

export default Home;