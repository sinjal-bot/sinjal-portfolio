
import "./style.css";
import React from "react";
import { createRoot } from "react-dom/client";

const projects = [
  {
    number: "01",
    name: "HackTeam",
    type: "Team Collaboration Platform",
    description:
      "A collaborative platform designed to simplify teamwork, project coordination, and productivity.",
    tech: ["Web Development", "Team Collaboration"],
    link: "https://github.com/sinjal-bot",
  },
  {
    number: "02",
    name: "PayFlow",
    type: "Payment Processing System",
    description:
      "A payment processing and fraud detection system designed to handle transactions with a focus on reliability and security.",
    tech: ["Java", "Spring Boot", "REST API"],
    link: "https://github.com/sinjal-bot",
  },
  {
    number: "03",
    name: "StreamFlix",
    type: "Netflix-Inspired Streaming Platform",
    description:
      "A full-stack streaming platform with a React frontend, Spring Boot backend, authentication, and MySQL database.",
    tech: ["React", "Java", "Spring Boot", "MySQL", "JWT"],
    link: "https://github.com/sinjal-bot/netflix-clone",
  },
];

const certifications = [
  {
    number: "01",
    name: "Introduction to Software Development",
    issuer: "Amazon / Coursera",
  },
  {
    number: "02",
    name: "AI Fundamentals",
    issuer: "IBM SkillsBuild / Cisco",
  },
  {
    number: "03",
    name: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
  },
  {
    number: "04",
    name: "Data Analytics Essentials",
    issuer: "Cisco",
  },
];

function App() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">SS✳</span>
          <span>Sinjal Sah</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certificates</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-topline">
          <span>SOFTWARE ENGINEER · JAVA BACKEND</span>
          <span>VADODARA, INDIA</span>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Hi, I'm
              <br />
              <span>Sinjal</span> Sah.
            </h1>

            <p className="hero-description">
              I turn ideas into reliable digital products — building
              thoughtful backend systems with{" "}
              <strong>Java &amp; Spring Boot.</strong>
            </p>

            <div className="hero-buttons">
              <a href="#work" className="button button-pink">
                Explore my work ↘
              </a>
              <a href="#contact" className="button button-outline">
                Let's connect ↗
              </a>
              <a
                href="/Sinjal_Sah_Resume.pdf"
                download
                className="button button-outline"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/sinjal-bot" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/sinjal-sah-57a081357"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="mailto:sinjalsah7@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="artwork">
            <div className="art-glow"></div>
            <div className="petal petal-one"></div>
            <div className="petal petal-two"></div>
            <div className="petal petal-three"></div>
            <div className="petal petal-four"></div>
            <div className="petal petal-five"></div>
            <div className="petal petal-six"></div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>JAVA · SPRING BOOT · REST APIs</span>
          <a href="#about">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="section-label">01 / ABOUT ME</div>

        <div className="about-heading">
          <h2>
            Engineering with logic.
            <br />
            <span>Building with purpose.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            I'm a Software Engineer focused on designing and developing
            reliable, efficient, and scalable software solutions. My
            technical interests include Java backend development, Spring
            Boot, REST APIs, database management, and application security.
            Through hands-on project development, I enjoy transforming
            ideas into practical applications, solving problems through
            code, and continuously improving my engineering skills.
          </p>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-label">02 / TECHNICAL SKILLS</div>
        <h2>Tools of my <span>trade.</span></h2>

        <div className="skills-grid">
          <div className="skill-card">
            <span>01</span>
            <h3>Programming</h3>
            <p>Java · C · JavaScript</p>
          </div>

          <div className="skill-card">
            <span>02</span>
            <h3>Backend Development</h3>
            <p>Spring Boot · REST APIs · Node.js · Express.js</p>
          </div>

          <div className="skill-card">
            <span>03</span>
            <h3>Databases</h3>
            <p>MySQL · MongoDB · Hibernate · JPA</p>
          </div>

          <div className="skill-card">
            <span>04</span>
            <h3>Frontend</h3>
            <p>HTML · CSS · JavaScript · React</p>
          </div>

          <div className="skill-card">
            <span>05</span>
            <h3>Development Tools</h3>
            <p>Git · GitHub · VS Code · Postman</p>
          </div>

          <div className="skill-card">
            <span>06</span>
            <h3>Core Concepts</h3>
            <p>OOP · DBMS · Data Structures · API Design</p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section" id="education">
        <div className="section-label">03 / EDUCATION</div>
        <h2>My academic <span>journey.</span></h2>

        <div className="education-card">
          <span className="project-type">2023 — 2027</span>
          <h3>Bachelor of Technology</h3>
          <p>Computer Science &amp; Engineering</p>
          <p>Parul University · Gujarat, India</p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <div className="section-label">04 / EXPERIENCE</div>
        <h2>Learning through <span>building.</span></h2>

        <div className="experience-card">
          <span className="project-type">DEC 2026 — MAR 2027</span>
          <h3>Software Development Intern</h3>
          <p>
            <strong>Pursuit Future Technologies Pvt. Ltd.</strong>
          </p>
          <p>Hyderabad, India · On-site</p>

          <div className="tech-list">
            <span>3 Months</span>
            <span>₹15,000 / Month</span>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section certifications-section" id="certifications">
        <div className="section-label">05 / CERTIFICATIONS</div>
        <h2>Learning. Growing. <span>Building.</span></h2>

        <div className="certifications-grid">
          {certifications.map((certificate) => (
            <article className="certification-card" key={certificate.number}>
              <span>{certificate.number}</span>
              <h3>{certificate.name}</h3>
              <p>{certificate.issuer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNICAL INTERESTS */}
      <section className="section interests-section" id="interests">
        <div className="section-label">06 / TECHNICAL INTERESTS</div>
        <h2>Curious about <span>what's next.</span></h2>

        <div className="tech-list">
          <span>System Design &amp; Architecture</span>
          <span>Scalable Backend Systems</span>
          <span>Distributed Systems</span>
          <span>Microservices Architecture</span>
          <span>API Engineering</span>
          <span>Database Optimization</span>
          <span>Cloud-Native Development</span>
          <span>Application Security</span>
        </div>
      </section>

      {/* PROJECTS — UNCHANGED */}
      <section className="section work-section" id="work">
        <div className="section-heading">
          <div className="section-label">07 / SELECTED WORK</div>
          <h2>Things I've <span>built.</span></h2>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>

              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
                aria-label={`View ${project.name}`}
              >
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="section-label">08 / LET'S CONNECT</div>
        <h2>
          Have an opportunity?
          <br />
          <span>Let's build something.</span>
        </h2>

        <p>
          Open to software engineering opportunities, collaboration,
          and interesting technical challenges.
        </p>

        <a href="mailto:sinjalsah7@gmail.com" className="button button-pink">
          Contact Me ↗
        </a>

        <div className="contact-links">
          <a href="https://github.com/sinjal-bot" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/sinjal-sah-57a081357"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="mailto:sinjalsah7@gmail.com">Email ↗</a>
        </div>
      </section>

      <footer>
        <span>SS✳ — Sinjal Sah</span>
        <span>Designed with intention. Built with code.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;

createRoot(document.getElementById("root")).render(<App />);
