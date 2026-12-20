import React, { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ArrowUp, Download, Github, Linkedin, Mail, Menu, X,
  Rocket, GraduationCap, MapPin, Heart, Star, Dumbbell, FileText,
  LayoutGrid, ExternalLink, Code2, Database, Sparkles
} from 'lucide-react';

const GITHUB = 'https://github.com/premasanub';
const LINKEDIN = 'https://www.linkedin.com/in/prema-kumaran-a35775114/';
const RESUME = 'https://drive.google.com/file/d/1uW2yg7F2BOCOG5kx_dHlF3rWSG4nu1Ms/view?usp=sharing';
const EMAIL = 'premakumaran15@gmail.com';

const skills = [
  ['HTML','5','html'],['CSS','3','css'],['SQL','▤','sql'],['Tailwind CSS','≈','tailwind'],
  ['JavaScript','JS','js'],['React','⚛','react'],['Node.js','⬡','node'],
  ['Express.js','ex','express'],['MongoDB','♦','mongo']
];

const projects = [
  {
    title: 'FitBook – Online Fitness Class',
    description: 'A full-stack web application for online fitness classes, with separate frontend and backend codebases.',
    kind: 'fitness',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    icon: Dumbbell,
    links: [
      { label: 'Live Demo', url: 'https://fitness-class-front-end-hb3y.vercel.app/', primary: true },
      { label: 'Frontend Code', url: 'https://github.com/premasanub/Fitness_Class_FrontEnd' },
      { label: 'Backend Code', url: 'https://github.com/premasanub/Fitness_Class_BackEnd' }
    ]
  },
  {
    title: 'Invoice Builder',
    description: 'A React application for preparing and presenting invoices through a clear, straightforward interface.',
    kind: 'invoice',
    tech: ['React', 'JavaScript', 'CSS'],
    icon: FileText,
    links: [
      { label: 'Live Demo', url: 'https://reactinvoice-ten.vercel.app/', primary: true },
      { label: 'Frontend Code', url: 'https://github.com/premasanub/reactinvoice' }
    ]
  },
  {
    title: 'Kanban Board',
    description: 'A React task-management board that organizes work into visual stages and makes task progress easy to track.',
    kind: 'kanban',
    tech: ['React', 'JavaScript', 'CSS'],
    icon: LayoutGrid,
    links: [
      { label: 'Live Demo', url: 'https://kanban-board-jet-phi.vercel.app/', primary: true },
      { label: 'Source Code', url: 'https://github.com/premasanub/Kanban_Board' }
    ]
  }
];

function Artwork({ kind }) {
  if (kind === 'fitness') return <div className="project-art fitness">
    <div className="art-brand">fit<span>book.</span></div>
    <div className="fitness-words">Train Smart<br/>Live Fit<small>ONLINE FITNESS CLASSES</small><b>FIND YOUR FIT</b></div>
    <div className="fitness-person"><Dumbbell size={76}/></div>
  </div>;
  if (kind === 'invoice') return <div className="project-art invoice">
    <div className="invoice-paper"><b>INVOICE</b><span>INVOICE # 001</span><i/><i/><i/><div className="invoice-total">TOTAL&nbsp; $240.00</div></div>
    <div className="paid">PAID</div>
  </div>;
  return <div className="project-art kanban">
    {[['To Do','#69b8f1'],['In Progress','#f4b34d'],['Done','#61c69d']].map(([heading,color]) =>
      <div className="kan-col" key={heading}><b style={{'--column-color': color}}>{heading}</b><i/><i/><i/></div>
    )}
  </div>;
}

function ProjectCard({ project, index }) {
  const Icon = project.icon;
  return <article className="project-card" style={{'--card-index': index}}>
    <Artwork kind={project.kind}/>
    <div className="project-info">
      <div className="project-kicker">PROJECT 0{index + 1}</div>
      <h3><Icon size={17}/>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tech-label">TECH STACK</div>
      <div className="tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
      <div className="project-actions">
        {project.links.map(link => <a
          key={link.label}
          className={link.primary ? 'project-link primary-link' : 'project-link'}
          href={link.url} target="_blank" rel="noopener noreferrer"
        >{link.label}<ExternalLink size={13}/></a>)}
      </div>
    </div>
  </article>;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <div className="page">
    <header className="topbar">
      <a className="logo" href="#home" onClick={close}><b>P.</b><span>Prema K</span></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav show' : 'nav'}>
        {[['Home','#home'],['About','#about'],['Skills','#skills'],['Projects','#projects'],['Contact','#contact']].map(([name,href],i) =>
          <a className={i===0 ? 'active' : ''} href={href} onClick={close} key={name}>{name}</a>
        )}
        <a className="connect" href="#contact" onClick={close}>Let's Connect <ArrowUpRight size={14}/></a>
      </nav>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-text">
          <div className="hello">Hello, I’m <span className="spark">╱✦</span></div>
          <h1>Prema<span className="hero-period">.</span></h1>
          <h2>Full Stack Developer</h2>
          <p>I build modern, responsive and user-friendly web applications with React and the MERN stack. Passionate about turning ideas into useful digital experiences.</p>
          <div className="hero-actions">
            <a className="primary" href="#projects"><Rocket size={16}/> View My Projects <ArrowRight size={17}/></a>
            <a className="secondary" href={RESUME} target="_blank" rel="noopener noreferrer"><Download size={17}/> View Resume <ExternalLink size={13}/></a>
          </div>
          <div className="socials">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github/></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email Prema"><Mail/></a>
          </div>
        </div>
        <div className="hero-photo">
          <div className="photo-orbit"/>
          <img src="/prema-profile.jpg" alt="Prema K — Full Stack Developer"/>
          <div className="photo-doodle">CODE<br/>CREATE<br/>INNOVATE</div>
          <div className="code-bubble">&lt;/&gt;</div>
          <div className="photo-caption"><Sparkles size={14}/> Building with purpose</div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-illustration"><div className="plant">✿</div><div className="laptop"><b>&lt;/&gt;</b></div></div>
        <div className="about-copy"><div className="section-kicker">01 / GET TO KNOW ME</div><h2>About Me</h2><p>I’m Prema, a passionate Full Stack Developer with a foundation in JavaScript, React and the MERN stack. I enjoy building practical web applications, solving problems and continuously learning new technologies.</p></div>
        <div className="about-facts">
          <div><GraduationCap/> B.E. – Computer Science Engineering</div>
          <div><MapPin/> Chennai, India</div>
          <div><Heart/> Open to Opportunities</div>
          <div><Star/> Always Learning & Building</div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <div className="section-kicker centered-kicker">02 / MY TOOLKIT</div>
        <h2 className="center-title">Skills & Technologies</h2>
        <div className="skills-grid">{skills.map(([name,mark,cls]) => <div className="skill" key={name}><b className={'skill-icon '+cls}>{mark}</b><span>{name}</span></div>)}</div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-kicker centered-kicker">03 / SELECTED WORK</div>
        <h2 className="center-title">My Projects</h2>
        <p className="projects-intro">A selection of applications I’ve built using React and the MERN stack.</p>
        <div className="project-grid">{projects.map((project,index) => <ProjectCard project={project} index={index} key={project.title}/>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-art"><Code2 size={82}/><span>✦</span></div>
        <div className="contact-copy"><div className="section-kicker centered-kicker">04 / LET'S CONNECT</div><h2>Get In Touch</h2><p>Interested in working together or learning more about my projects? Find me here.</p>
          <div className="contact-buttons">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ExternalLink size={12}/></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={12}/></a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer"><Download size={17}/> Resume <ExternalLink size={12}/></a>
            <a href={`mailto:${EMAIL}`}><Mail size={17}/> {EMAIL} <ExternalLink size={12}/></a>
          </div>
        </div>
        <div className="paper-plane">➤</div>
      </section>
    </main>
    <footer><span>© 2026 Prema K. All rights reserved.</span><i/><span>Built with React <b>♥</b></span><a className="back-to-top" href="#home" aria-label="Back to top">Back to Top <ArrowUp size={15}/></a><div><a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github/></a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></footer>
  </div>;
}
