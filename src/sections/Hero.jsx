import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Button from "../components/Button";
import { words } from "../constants";
import { AnimatedCounter } from "../components/AnimatedCounter";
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
    <section id="hero" className="relative overflow-hidden">
      <div className="hero-layout">
        <div className="absolute items-center w-full h-full flex ">
          <img src="/images/bg.png" alt="" className="w-[40%] h-[70%]" />
        </div>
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
            <div className="flex gap-3">
              <Button
                text="see my work"
                className="md:w-80 md:h-16 w-60 h-12"
                id="button"
              />
              <a
              href="/Harshit_Resume.pdf"
                className="bg-white-50 w-80 rounded-xl text-center place-content-center h-15 uppercase md:text-lg cursor-pointer text-black transition-all duration-500
        group-hover:text-white-50 group-hover:-translate-x-5 xl:translate-x-0 -translate-x-5;"
              >
                Download CV
              </a>
            </div>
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
          </div>
        </figure>
      </div>
      <AnimatedCounter />
    </section>
  );
};

export default Hero;
