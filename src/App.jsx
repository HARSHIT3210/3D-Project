import { useEffect, useState } from "react";

const Arrow = ({ diagonal = false }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={diagonal ? "M6 18 18 6M8 6h10v10" : "M4 12h16m-6-6 6 6-6 6"} />
  </svg>
);

const projects = [
  {
    number: "01",
    title: "GrowFit",
    type: "SaaS platform",
    services: "frontend, product engineering, architecture",
    description:
      "A multi-tenant fitness platform serving 20+ gyms and 10,000+ daily users.",
    image: "/projects/growfit.png",
    className: "project-green",
    stats: ["Next.js", "Spring Boot", "RBAC"],
  },
  {
    number: "02",
    title: "PocketOps",
    type: "HRMS / ERP",
    services: "full-stack, dashboards, api integration",
    description:
      "A connected HR workspace for payroll, leave, people, and task management.",
    image: "/projects/pocketops.png",
    className: "project-peach",
    stats: ["Angular", "Express.js", "MongoDB"],
  },
  {
    number: "03",
    title: "Resulyzer",
    type: "AI product",
    services: "product design, development, applied ai",
    description:
      "An AI resume analyzer that turns a static résumé into practical, tailored feedback.",
    image: "/projects/resulyzer.png",
    className: "project-lilac",
    stats: ["React", "AI", "UX"],
  },
];

const services = [
  {
    number: "01",
    title: "Product engineering",
    description:
      "I turn product requirements into responsive, maintainable frontend systems that feel considered from the first click to the final workflow.",
    tags: "React & Next.js, reusable components, state architecture, design systems",
  },
  {
    number: "02",
    title: "Full-stack delivery",
    description:
      "I connect interfaces to real systems—APIs, authentication, role-based access, data synchronization, and production debugging.",
    tags: "Spring Boot, Node.js, REST APIs, PostgreSQL, AWS",
  },
  {
    number: "03",
    title: "AI workflows",
    description:
      "I design and evaluate agentic RAG and MCP workflows, testing where models fail and turning quality findings into reliable product behavior.",
    tags: "agent evaluation, prompt design, RAG, LLM validation, failure analysis",
  },
];

const experience = [
  {
    date: "Mar 2026 — now",
    company: "AirDawg Labs",
    role: "AI Agents / Software Engineer",
    text: "Building and validating benchmark tasks for frontier models across agentic RAG and MCP workflows.",
  },
  {
    date: "Dec 2025 — Mar 2026",
    company: "Xelron AI",
    role: "AI Agents / Software Engineer",
    text: "Authored prompts and evaluated model outputs for correctness, instruction-following, and quality.",
  },
  {
    date: "Aug 2023 — Feb 2025",
    company: "eCreatorsTech",
    role: "Software Engineer",
    text: "Shipped multi-tenant SaaS products, integrated Spring Boot APIs, and resolved production issues from logs to UI.",
  },
];

const faqs = [
  {
    question: "What kind of products do you build?",
    answer:
      "My strongest work is in multi-tenant SaaS, internal tools, dashboards, and AI-enabled web products. I’m equally comfortable joining an existing codebase or building a focused product from the ground up.",
  },
  {
    question: "Can you work across frontend and backend?",
    answer:
      "Yes. I lead with React, Next.js, and TypeScript, and regularly work with Spring Boot, Node.js, REST APIs, PostgreSQL, MongoDB, and cloud deployments.",
  },
  {
    question: "Do you have production SaaS experience?",
    answer:
      "Yes. I have built tenant-isolated applications, role-based interfaces, authentication flows, and dashboards used by thousands of daily users.",
  },
  {
    question: "Are you available for freelance or remote work?",
    answer:
      "Yes. I’m open to thoughtful freelance collaborations, remote product engineering roles, and applied-AI work with clear goals and a strong team.",
  },
  {
    question: "Where are you based?",
    answer:
      "I’m based in Kangra, Himachal Pradesh, and work remotely with teams around the world. I’m comfortable with asynchronous communication and clear ownership.",
  },
];

const SectionLabel = ({ children }) => (
  <div className="section-label">
    <span>//</span>
    {children}
  </div>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date()) + " (ist)",
      );
    };
    updateTime();
    const timer = window.setInterval(updateTime, 1000);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("harshitmehta7.info@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Harshit Mehta, home">
          Harshit Mehta<span>.</span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>work</a>
          <a href="#about" onClick={closeMenu}>about</a>
          <a href="#experience" onClick={closeMenu}>experience</a>
          <a href="#skills" onClick={closeMenu}>services</a>
          <a href="#contact" onClick={closeMenu}>contact</a>
        </nav>
        <a href="mailto:harshitmehta7.info@gmail.com" className="nav-cta">
          Let's talk <span>●</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          {menuOpen ? "close" : "menu"}
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-art" aria-hidden="true">
            <div className="art-plane art-plane-one" />
            <div className="art-plane art-plane-two" />
            <div className="art-glow" />
          </div>
          <div className="hero-content">
            <h1>
              Digital products that
              <span>move you forward.</span>
            </h1>
            <div className="hero-bottom">
              <p>
                Full-stack engineering, thoughtful interfaces, and applied AI
                for products that need to work beautifully in the real world.
              </p>
              <a className="scroll-note" href="#work">
                <span>//</span> scroll to explore <i>↓</i>
              </a>
            </div>
          </div>
          <div className="hero-meta">
            <span>based in himachal pradesh, working worldwide</span>
            <span>available for select projects</span>
          </div>
        </section>

        <section className="intro section-pad reveal">
          <p>
            I build products for teams with ambitious ideas. Their challenge:
            making complex systems feel clear, fast, and genuinely useful.{" "}
            <strong>I can help with that.</strong>
          </p>
          <div className="intro-line">
            <SectionLabel>selected work</SectionLabel>
            <span>2023—2026</span>
          </div>
        </section>

        <section className="work-section" id="work" aria-label="Selected work">
          {projects.map((project) => (
            <article className="project reveal" key={project.title}>
              <div className={`project-visual ${project.className}`}>
                <span className="project-number">{project.number}</span>
                <div className="project-noise" />
                {project.title === "PocketOps" ? (
                  <div className="pocketops-showcase" aria-label="PocketOps project preview">
                    <div className="mock-sidebar">
                      <img src={project.image} alt="" />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="mock-main">
                      <div className="mock-topbar">
                        <div>
                          <small>People operations</small>
                          <strong>Good morning, Team</strong>
                        </div>
                        <div className="mock-avatar">HM</div>
                      </div>
                      <div className="mock-stats">
                        <div><small>Employees</small><strong>124</strong></div>
                        <div><small>On leave</small><strong>08</strong></div>
                        <div><small>Open tasks</small><strong>19</strong></div>
                      </div>
                      <div className="mock-panel">
                        <span>Upcoming payroll</span>
                        <div className="mock-chart">
                          <i /><i /><i /><i /><i /><i />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={`browser-frame ${project.title === "Resulyzer" ? "browser-frame-small" : ""}`}>
                    <div className="browser-bar" aria-hidden="true">
                      <span /><span /><span />
                      <small>{project.title.toLowerCase()}.app</small>
                    </div>
                    <img src={project.image} alt={`${project.title} project preview`} />
                  </div>
                )}
                <div className="project-overlay">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <a
                    href="https://drive.google.com/file/d/1v36HPD3bq0PPDJUESPMqzm80HzAGkrPX/view?usp=drive_link"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    click here for a demo <Arrow diagonal />
                  </a>
                </div>
              </div>
              <div className="project-caption">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.type}</p>
                </div>
                <p>{project.services}</p>
                <div className="project-tags">
                  {project.stats.map((stat) => <span key={stat}>{stat}</span>)}
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="about section-pad" id="about">
          <div className="section-rule" />
          <div className="section-heading reveal">
            <SectionLabel>about me</SectionLabel>
            <h2>Engineer by craft.<br />Curious by nature.</h2>
          </div>
          <div className="about-grid reveal">
            <div className="about-copy">
              <p>
                I'm Harshit, a full-stack software engineer who cares about
                the small decisions that make a product feel reliable.
              </p>
              <p>
                I started in frontend engineering, moved deeper into product
                architecture and APIs, and now build at the intersection of
                SaaS and applied AI.
              </p>
              <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">
                read my résumé <Arrow diagonal />
              </a>
            </div>
            <div className="about-mosaic">
              <div className="mosaic-card mosaic-one">
                <span>02</span>
                <p>years building production software</p>
              </div>
              <div className="mosaic-card mosaic-two">
                <span>20+</span>
                <p>gyms served by one connected SaaS</p>
              </div>
              <div className="mosaic-card mosaic-three">
                <span>10K+</span>
                <p>daily users supported by my interfaces</p>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-rule" />
          <div className="section-heading reveal">
            <SectionLabel>career</SectionLabel>
            <h2>Experience</h2>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item reveal" key={item.company}>
                <span>{item.date}</span>
                <div>
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <p className="experience-text">{item.text}</p>
                <span className="experience-arrow"><Arrow diagonal /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="services section-pad" id="skills">
          <div className="section-rule" />
          <div className="section-heading reveal">
            <h2>What I do</h2>
            <SectionLabel>expertise</SectionLabel>
          </div>
          <div className="services-list">
            {services.map((service) => (
              <article className="service reveal" key={service.title}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">
                  <span>{service.tags}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="principles section-pad reveal">
          <div className="section-rule" />
          <SectionLabel>working principles</SectionLabel>
          <div className="principles-grid">
            <p>Built for users</p>
            <p>Clear by default</p>
            <p>Ready for scale</p>
            <p>Owned end to end</p>
          </div>
        </section>

        <section className="faq section-pad">
          <div className="section-rule" />
          <div className="faq-grid">
            <div className="faq-aside reveal">
              <div className="portrait-mark">HM</div>
              <p>Have something different in mind?</p>
              <a className="button-pill" href="mailto:harshitmehta7.info@gmail.com">
                Let's talk <Arrow />
              </a>
            </div>
            <div className="faq-main reveal">
              <h2>Good questions</h2>
              <div className="faq-list">
                {faqs.map((faq, index) => {
                  const expanded = openFaq === index;
                  return (
                    <div className={expanded ? "faq-item active" : "faq-item"} key={faq.question}>
                      <button type="button" onClick={() => setOpenFaq(expanded ? -1 : index)}>
                        <span>{faq.question}</span>
                        <i>{expanded ? "−" : "+"}</i>
                      </button>
                      <div className="faq-answer" aria-hidden={!expanded}>
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-glow" />
          <div className="contact-inner reveal">
            <SectionLabel>next chapter</SectionLabel>
            <h2>
              Building something
              <span>that matters?</span>
            </h2>
            <div className="contact-row">
              <div className="availability">
                <span className="availability-dot" />
                <p>available for freelance & remote roles</p>
              </div>
              <a className="button-pill large" href="mailto:harshitmehta7.info@gmail.com">
                Start a conversation <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-pad">
        <div className="footer-top">
          <div>
            <a className="brand" href="#top">Harshit Mehta<span>.</span></a>
            <p>Kangra, Himachal Pradesh</p>
            <p className="clock">{time}</p>
          </div>
          <div className="footer-links">
            <div>
              <a href="#work">work</a>
              <a href="#about">about</a>
              <a href="#experience">experience</a>
              <a href="#skills">services</a>
            </div>
            <div>
              <a href="https://www.linkedin.com/in/harshit-mehta-97294a32a" target="_blank" rel="noreferrer">linkedin</a>
              <a href="https://github.com/HARSHIT3210" target="_blank" rel="noreferrer">github</a>
              <a href="tel:+919015163197">+91 90151 63197</a>
              <button type="button" onClick={copyEmail}>
                {copied ? "email copied" : "copy email"}
              </button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Harshit Mehta</span>
          <span>designed & built with intention</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
