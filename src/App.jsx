import LogoShowcase from "./components/LogoSection";
import Navbar from "./components/Navbar";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import FeatureCards from "./sections/FeatureCards";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import AppShowcase from "./sections/Showcase";
import TechStack from "./sections/TechStack";
import Testimonials from "./sections/Testimonials";

export default function App() {
  return (
    <main className="my-bg animate-gradient-x">
      <Navbar />
      <Hero />
      <AppShowcase />
      <LogoShowcase />
      <FeatureCards />
      <Experience/>
      <TechStack/>
      {/* <Testimonials/> */}
      <Contact/>
      <Footer/>
    </main>
  );
}
