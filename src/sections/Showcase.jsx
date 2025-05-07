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
    <section className="relative my-bg animate-graident-x overflow-hidden">
      <div className="absolute h-dvh w-dvw top-0 left-0 z-10">
        <img
          src="/images/bg.png"
          alt="background stars"
          className="object-cover w-full h-full opacity-80"
        />
      </div>
      <div id="work" ref={sectionRef} className="app-showcase">
        <div className="w-full">
          <div className="showcaselayout">
            <div ref={rydeRef} className="first-project-wrapper">
              <div className="image-wrapper">
                <img src="/images/pexels-andres-ayrton-6551434.jpg" alt="Ryde App Interface" />
              </div>
              <div className="font-serif text-content">
                <h2>
                  Growfit: <span className="font-normal">A Fitness & Nutrition App</span>
                </h2>
                <p className="text-white-50 md:text-xl">
                  An app built with React Native, Expo, & TailwindCSS for a
                  fast, user-friendly experience.
                </p>
              </div>
            </div>

            <div className="project-list-wrapper overflow-hidden">
              <div className="project" ref={libraryRef}>
                <div className="image-wrapper bg-[#FFEFDB]">
                  <img
                    src="/images/project2.png"
                    alt="Library Management Platform"
                  />
                </div>
                <h2>The Library Management Platform</h2>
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
