
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Rocket,
  GraduationCap,
  Heart,
  Star,
  Dumbbell,
  FileText,
  LayoutGrid,
  ExternalLink,
  Code2,
  Database,
  Sparkles,
  Award,
  MapPin,
  Briefcase,
  CheckCircle,
} from "lucide-react";

import "./App.css";

const GITHUB = "https://github.com/premasanub";

const LINKEDIN =
  "https://www.linkedin.com/in/prema-kumaran-a35775114/";

const RESUME =
  "https://drive.google.com/file/d/1EfTMS7tiqppNHAKd-bPj1Io0-VBEg0EV/view?usp=sharing";

const CERTIFICATE =
  "https://drive.google.com/file/d/1Gwvr8dtq6Nev6LQe3Ufm9Mu9dsyDNSOH/view?usp=sharing";

const EMAIL = "premakumaran15@gmail.com";

const skills = [
  { name: "HTML5", icon: "5", category: "Frontend" },
  { name: "CSS3", icon: "3", category: "Frontend" },
  { name: "JavaScript", icon: "JS", category: "Frontend" },
  { name: "React.js", icon: "⚛", category: "Frontend" },
  { name: "Tailwind CSS", icon: "≈", category: "Frontend" },
  { name: "Node.js", icon: "⬡", category: "Backend" },
  { name: "Express.js", icon: "Ex", category: "Backend" },
  { name: "MongoDB", icon: "♦", category: "Database" },
  { name: "SQL", icon: "▤", category: "Database" },
];

const projects = [
  {
    title: "FitBook – Online Fitness Class",
    number: "01",
    description:
      "A full-stack fitness class booking platform that allows users to explore classes, book sessions, manage schedules and track their fitness activities.",
    kind: "fitness",
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    icon: Dumbbell,
    links: [
      {
        label: "Live Demo",
        url: "https://fitness-class-front-end-hb3y.vercel.app/",
        primary: true,
      },
      {
        label: "Frontend",
        url: "https://github.com/premasanub/Fitness_Class_FrontEnd",
      },
      {
        label: "Backend",
        url: "https://github.com/premasanub/Fitness_Class_BackEnd",
      },
    ],
  },
  {
    title: "Invoice Builder",
    number: "02",
    description:
      "A React-based invoice application for creating, managing and previewing professional invoices with PDF download functionality.",
    kind: "invoice",
    tech: ["React", "JavaScript", "CSS"],
    icon: FileText,
    links: [
      {
        label: "Live Demo",
        url: "https://reactinvoice-ten.vercel.app/",
        primary: true,
      },
      {
        label: "Source Code",
        url: "https://github.com/premasanub/reactinvoice",
      },
    ],
  },
  {
    title: "Kanban Board",
    number: "03",
    description:
      "A task management application that organizes tasks into visual workflow stages, making project tracking and task management easier.",
    kind: "kanban",
    tech: ["React", "JavaScript", "CSS"],
    icon: LayoutGrid,
    links: [
      {
        label: "Live Demo",
        url: "https://kanban-board-jet-phi.vercel.app/",
        primary: true,
      },
      {
        label: "Source Code",
        url: "https://github.com/premasanub/Kanban_Board",
      },
    ],
  },
];

function Artwork({ kind }) {
  if (kind === "fitness") {
    return (
      <div className="project-art fitness-art">
        <div className="art-brand">
          fit<span>book.</span>
        </div>

        <div className="fitness-words">
          Train Smart
          <br />
          Live Fit
          <small>ONLINE FITNESS CLASSES</small>
          <b>FIND YOUR FIT</b>
        </div>

        <div className="fitness-person">
          <Dumbbell size={75} />
        </div>
      </div>
    );
  }

  if (kind === "invoice") {
    return (
      <div className="project-art invoice-art">
        <div className="invoice-paper">
          <b>INVOICE</b>
          <span>INVOICE #001</span>
          <i />
          <i />
          <i />
          <div className="invoice-total">TOTAL $240.00</div>
        </div>

        <div className="paid">PAID</div>
      </div>
    );
  }

  return (
    <div className="project-art kanban-art">
      {[
        ["To Do", "todo"],
        ["In Progress", "progress"],
        ["Done", "done"],
      ].map(([heading, color]) => (
        <div className="kan-col" key={heading}>
          <b className={color}>{heading}</b>
          <i />
          <i />
          <i />
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article className="project-card">
      <Artwork kind={project.kind} />

      <div className="project-info">
        <div className="project-kicker">
          PROJECT {project.number}
        </div>

        <h3>
          <Icon size={19} />
          {project.title}
        </h3>

        <p>{project.description}</p>

        <div className="tech-label">TECHNOLOGIES USED</div>

        <div className="tags">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.links.map((link) => (
            <a
              key={link.label}
              className={
                link.primary
                  ? "project-link primary-link"
                  : "project-link"
              }
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <ExternalLink size={13} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Education", "#education"],
    ["Certifications", "#certifications"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="page">
      {/* NAVBAR */}

      <header className="topbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          <b>P.</b>
          <span>Prema K</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav show" : "nav"}>
          {navigation.map(([name, href], index) => (
            <a
              className={index === 0 ? "active" : ""}
              href={href}
              onClick={closeMenu}
              key={name}
            >
              {name}
            </a>
          ))}

          <a
            className="connect"
            href="#contact"
            onClick={closeMenu}
          >
            Let's Connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HOME */}

        <section className="hero section" id="home">
          <div className="hero-text">
            <div className="hello">
              Hello, I'm <span className="spark">✦</span>
            </div>

            <h1>
              Prema<span className="hero-period">.</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p>
              I build modern, responsive and user-friendly web
              applications with React and the MERN stack.
              Passionate about turning ideas into useful digital
              experiences.
            </p>

            <div className="hero-actions">
              <a className="primary" href="#projects">
                <Rocket size={17} />
                View My Projects
                <ArrowRight size={17} />
              </a>

              <a
                className="secondary"
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={17} />
                View Resume
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="socials">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
              >
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-photo">
            <div className="photo-orbit" />

            <img
              src="/prema-profile.jpg"
              alt="Prema K Full Stack Developer"
            />

            <div className="photo-doodle">
              CODE
              <br />
              CREATE
              <br />
              INNOVATE
            </div>

            <div className="code-bubble">&lt;/&gt;</div>

            <div className="photo-caption">
              <Sparkles size={14} />
              Building with purpose
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="about section" id="about">
          <div className="about-illustration">
            <div className="plant">✿</div>

            <div className="laptop">
              <b>&lt;/&gt;</b>
            </div>
          </div>

          <div className="about-copy">
            <div className="section-kicker">
              01 / GET TO KNOW ME
            </div>

            <h2>About Me</h2>

            <p>
              I'm Prema, a passionate Full Stack Developer with
              a foundation in JavaScript, React and the MERN stack.
              I enjoy building practical web applications, solving
              problems and continuously learning new technologies.
            </p>

            <div className="about-highlight">
              <CheckCircle size={18} />
              Open to Full Stack Developer Opportunities
            </div>
          </div>

          <div className="about-facts">
            <a
              href={`mailto:${EMAIL}`}
              className="about-contact"
            >
              <Mail />

              <div>
                <span>Email</span>
                <p>{EMAIL}</p>
              </div>

              <ExternalLink size={15} />
            </a>

            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="about-contact"
            >
              <Github />

              <div>
                <span>GitHub</span>
                <p>github.com/premasanub</p>
              </div>

              <ExternalLink size={15} />
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="about-contact"
            >
              <Linkedin />

              <div>
                <span>LinkedIn</span>
                <p>Prema Kumaran</p>
              </div>

              <ExternalLink size={15} />
            </a>
          </div>
        </section>

        {/* SKILLS */}

        <section className="skills section" id="skills">
          <div className="section-kicker centered-kicker">
            02 / MY TOOLKIT
          </div>

          <h2 className="center-title">
            Skills & Technologies
          </h2>

          <p className="section-description">
            Technologies and tools I use to build modern web
            applications.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill.name}>
                <b className="skill-icon">{skill.icon}</b>

                <div>
                  <span>{skill.name}</span>
                  <small>{skill.category}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section className="education section" id="education">
          <div className="section-kicker centered-kicker">
            03 / MY ACADEMIC BACKGROUND
          </div>

          <h2 className="center-title">Education</h2>

          <p className="section-description">
            My academic journey and educational background.
          </p>

          <div className="education-container">
            <div className="education-card">
              <div className="education-icon">
                <GraduationCap size={32} />
              </div>

              <div className="education-content">
                <span className="education-year">
                  PASSED OUT · 2015
                </span>

                <h3>
                  B.E. – Computer Science Engineering
                </h3>

                <h4>
                  Sams College of Engineering and Technology
                </h4>

                <p>
                  Completed Bachelor of Engineering in Computer
                  Science Engineering in 2015.
                </p>

                <div className="education-tag">
                  <GraduationCap size={15} />
                  Undergraduate Degree
                </div>
              </div>

              <div className="education-date">
                2015
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section
          className="certifications section"
          id="certifications"
        >
          <div className="section-kicker centered-kicker">
            04 / PROFESSIONAL DEVELOPMENT
          </div>

          <h2 className="center-title">
            Certifications
          </h2>

          <p className="section-description">
            Professional learning and technical skill development.
          </p>

          <div className="certification-container">
            <div className="certification-card">
              <div className="certification-icon">
                <Award size={34} />
              </div>

              <div className="certification-content">
                <span className="certification-label">
                  PROFESSIONAL CERTIFICATION
                </span>

                <h3>IIT-M Pravartak</h3>

                <h4>
                  Certified Full Stack Development Course With AI
                  Tools
                </h4>

                <p>
                  Completed a Full Stack Development certification
                  course with AI tools, focused on modern web
                  development technologies and practical skills.
                </p>

                <div className="certification-footer">
                  <Star size={16} />
                  Professional Certification
                </div>

                <a
                  href={CERTIFICATE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  <FileText size={16} />
                  View Certificate
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="certificate-decoration">
                <Award size={70} />
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="projects section" id="projects">
          <div className="section-kicker centered-kicker">
            05 / SELECTED WORK
          </div>

          <h2 className="center-title">My Projects</h2>

          <p className="section-description">
            A selection of applications I've built using React
            and the MERN stack.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                project={project}
                key={project.title}
              />
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact section" id="contact">
          <div className="contact-art">
            <Code2 size={82} />
            <span>✦</span>
          </div>

          <div className="contact-copy">
            <div className="section-kicker centered-kicker">
              06 / LET'S CONNECT
            </div>

            <h2>Get In Touch</h2>

            <p>
              Interested in working together or learning more about
              my projects? Feel free to connect with me.
            </p>

            <div className="contact-buttons">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
                GitHub
                <ExternalLink size={12} />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} />
                LinkedIn
                <ExternalLink size={12} />
              </a>

              <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={17} />
                Resume
                <ExternalLink size={12} />
              </a>

              <a href={`mailto:${EMAIL}`}>
                <Mail size={17} />
                {EMAIL}
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="paper-plane">➤</div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <span>© 2026 Prema K. All rights reserved.</span>

        <i />

        <span>
          Built with React <b>♥</b>
        </span>

        <a className="back-to-top" href="#home">
          Back to Top
          <ArrowUp size={15} />
        </a>

        <div className="footer-socials">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
        </div>
      </footer>
    </div>
  );
}
