import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/HeroModel/HeroExperience";
import { AnimatedCounter } from "../components/AnimatedCounter";
import SolarExperience from "../components/models/solarModel/SolarExperience";
import DragonExperience from "../components/models/DragonModel/DragonExperience";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 0, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  const handleMouseDown = (e) => {
    e.currentTarget.classList.add("cursor-grabbing");
    e.currentTarget.classList.remove("cursor-grab");
  };

  const handleMouseUp = (e) => {
    e.currentTarget.classList.add("cursor-grab");
    e.currentTarget.classList.remove("cursor-grabbing");
  };

  return (
    <section id="hero" className="relative animate-gradient-x my-bg overflow-hidden">
      <div className="absolute h-dvh w-dvw top-0 left-0 z-10">
        <img
          src="/images/bg.png"
          alt="background stars"
          className="object-cover w-full h-full opacity-80"
        />
      </div>

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Crafting
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>into Functional Solutions</h1>
              <h1>that Drive Real Results</h1>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              Hi, I’m Harshit — a developer based in India, focused on building
              clean, efficient,
              <br /> and user-first applications.
            </p>

            <Button
              text="Check out my work"
              className="md:w-80 md:h-16 w-60 h-12"
              id="button"
            />
          </div>
        </header>

        {/* RIGHT: 3D Model or Visual */}
        <figure>
          <div
            className="hero-3d-layout cursor-grab"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
          >
            <DragonExperience />
            {/* <HeroExperience /> */}
            {/* <SolarExperience/> */}
          </div>
        </figure>
      </div>
      <AnimatedCounter />
    </section>
  );
};

export default Hero;
