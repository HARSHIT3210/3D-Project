import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div id="work" ref={sectionRef} className="app-showcase">
        <div className="w-full">
          <div className="flex flex-col items-center gap-5">
            <div>
              <h1 className="font-semibold md:text-5xl text-3xl text-center">
                My Projects
              </h1>
            </div>
          </div>
          <div className="showcaselayout">
            <div ref={rydeRef} className="first-project-wrapper">
              <div className="image-wrapper">
                <img src="/images/GrowFit.png" alt="Ryde App Interface" />
              </div>
              <div className="font-sans text-content">
                <h2>
                  Growfit:{" "}
                  <span className="font-normal">Gym Management Solution</span>
                </h2>
                <p className="text-white-50 md:text-xl">
                  A comprehensive Gym Management Web App with personalized
                  workout plans, nutrition tracking and handling of gym members
                  including various other features.
                </p>
              </div>
            </div>

            <div className="project-list-wrapper overflow-hidden">
              <div className="project" ref={libraryRef}>
                <div className="image-wrapper bg-[#FFEFDB]">
                  <img
                    src="/images/logos/Poct_Logo.png"
                    alt="Library Management Platform"
                  />
                </div>
                <h2>
                  PocketOps:{" "}
                  <span className="font-normal">The HRMS Solution</span>
                </h2>
                <p className="text-white-50 md:text-xl">
                  A comprehensive HRMS web application designed for corporate
                  organizations.
                </p>
              </div>

              <div className="project" ref={ycDirectoryRef}>
                <div className="image-wrapper bg-[#FFE7EB]">
                  <img src="/images/project3.png" alt="YC Directory App" />
                </div>
                <h2>YC Directory - A Startup Showcase App</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
