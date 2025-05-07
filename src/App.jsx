import LogoShowcase from "./components/LogoSection";
import Navbar from "./components/Navbar";
import Experience from "./sections/Experience";
import FeatureCards from "./sections/FeatureCards";
import Hero from "./sections/Hero";
import AppShowcase from "./sections/Showcase";

export default function App() {
  return (
    <main className="my-bg">
      <Navbar />
      <Hero />
      <AppShowcase />
      <LogoShowcase />
      <FeatureCards />
      <Experience/>
    </main>
  );
}
