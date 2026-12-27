import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronUp,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

const profile = {
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  portrait: "/parvathi-portrait.jpg",
};

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    icon: Code2,
    skills: ["Python", "SQL", "C"],
  },
  {
    number: "02",
    title: "Data Analytics",
    icon: BarChart3,
    skills: [
      "Excel",
      "Power BI",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis",
      "Data Cleaning",
      "Data Visualization",
      "DAX",
    ],
  },
  {
    number: "03",
    title: "AI",
    icon: BrainCircuit,
    skills: [
      "Machine Learning",
      "Computer Vision",
      "OpenCV",
      "NLP",
      "Face Detection",
      "Face Recognition",
      "Emotion Recognition",
      "Image Processing",
      "Generative AI",
    ],
  },
];

const experiences = [
  {
    company: "NoviTech R&D Private Limited",
    role: "Artificial Intelligence Intern",
    date: "June 15 — July 15, 2026",
    description:
      "Completed a one-month internship exploring Python-based AI and computer vision. Practiced face detection and tracking with OpenCV, alongside image processing, face recognition, and facial emotion recognition through guided technical sessions and exercises.",
    tags: ["Python", "OpenCV", "Computer Vision"],
  },
  {
    company: "Luminar Technolab",
    role: "Flutter Intern",
    description:
      "Gained hands-on exposure to Flutter application development and mobile development workflows, building familiarity with the tools and practices used to create cross-platform applications.",
    tags: ["Flutter", "Mobile development"],
  },
];

const hackathons = [
  {
    label: "01 / MULTI-AGENT AI",
    title: "VYUHAM'26",
    subtitle: "Agent Forge",
    description:
      "Joined a team-based AI research and contradiction-analysis concept, exploring how multiple agents can collaborate on complex reasoning workflows.",
    tags: ["Python", "FastAPI", "Multi-agent workflows"],
  },
  {
    label: "02 / TEAM EMERGE 4.0",
    title: "EMERGE 4.0",
    subtitle: "CO-ORD",
    description:
      "Collaborated with Team EMERGE 4.0 on the CO-ORD project, exploring a modern web stack and ways AI can support the experience.",
    tags: ["React", "Express", "Firebase", "AI integration"],
  },
];

const projects = [
  {
    number: "01",
    category: "DATA ANALYTICS · POWER BI",
    title: "Netflix Data Analytics Dashboard",
    description:
      "Analyzed approximately 8,800 Netflix records with Power BI and Power Query. Cleaned and transformed data to create interactive visualizations and KPI cards for exploring content, ratings, countries, and release years.",
    tags: ["Power BI", "Power Query", "Data visualization"],
    icon: BarChart3,
    tone: "blue",
    github: "https://github.com/your-username/netflix-data-analytics",
  },
  {
    number: "02",
    category: "COMPUTER VISION · MACHINE LEARNING",
    title: "Face Emotion Recognition",
    description:
      "Developed a facial emotion recognition project using Python, OpenCV, and machine learning to recognize happy, sad, angry, surprised, and neutral expressions.",
    tags: ["Python", "OpenCV", "Machine learning"],
    icon: BrainCircuit,
    tone: "purple",
    github: "https://github.com/your-username/face-emotion-recognition",
  },
  {
    number: "03",
    category: "COMPUTER VISION · PYTHON",
    title: "Face Detection & Attendance",
    description:
      "Explored face detection and recognition with Python and OpenCV in the context of an attendance management system.",
    tags: ["Python", "OpenCV", "Face recognition"],
    icon: Database,
    tone: "cyan",
    github: "https://github.com/your-username/face-attendance-system",
  },
  {
    number: "04",
    category: "NLP · TEXT CLASSIFICATION",
    title: "Spam & Ham Classification",
    description:
      "Built a text classification project exploring natural language processing and machine learning techniques to distinguish spam from ham messages.",
    tags: ["Python", "NLP", "Machine learning"],
    icon: Code2,
    tone: "pink",
    github: "https://github.com/your-username/spam-ham-classification",
  },
];

const certifications = [
  "NVIDIA AI Certification",
  "Python Using AI",
  "Data Analytics — Analysis and Visualization",
  "Power BI Dashboard Development",
  "Google AI Readiness",
  "Coursera Data Science with AI",
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading reveal" id={id}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Parvathi Suresh, home">
        <span className="brand-mark">P<span>S</span></span>
        <span className="brand-name">PARVATHI SURESH</span>
      </a>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navigation.map(([label, target]) => (
          <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s talk <ArrowUpRight size={14} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}

function Portrait() {
  const [imageAvailable, setImageAvailable] = useState(true);
  const stageRef = useRef(null);

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse" || !stageRef.current) return;

    const bounds = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    stageRef.current.style.setProperty("--portrait-tilt-x", `${(0.5 - y) * 8}deg`);
    stageRef.current.style.setProperty("--portrait-tilt-y", `${(x - 0.5) * 8}deg`);
  }

  function resetPointerTilt() {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--portrait-tilt-x", "0deg");
    stageRef.current.style.setProperty("--portrait-tilt-y", "0deg");
  }

  return (
    <div
      className="portrait-stage reveal"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      aria-label="Portrait of Parvathi Suresh"
    >
      <div className="portrait-orbit orbit-one" />
      <div className="portrait-orbit orbit-two" />
      <div className="portrait-glow" />
      <div className="portrait-frame">
        {imageAvailable ? (
          <img
            src={profile.portrait}
            alt="Portrait of Parvathi Suresh"
            className="portrait-image"
            loading="eager"
            onError={() => setImageAvailable(false)}
          />
        ) : (
          <div className="portrait-placeholder">
            <div className="placeholder-aura" />
            <div className="placeholder-person">
              <span className="placeholder-head" />
              <span className="placeholder-shoulders" />
            </div>
            <span className="portrait-prompt">
              <span>YOUR PORTRAIT</span>
              Add <code>public/parvathi-portrait.jpg</code>
            </span>
          </div>
        )}
      </div>
      <div className="portrait-caption">
        <span className="caption-dot" />
        <span>CURIOUS BY NATURE</span>
      </div>
      <div className="portrait-index">09° 58&apos; N&nbsp; / &nbsp;76° 17&apos; E</div>
      <div className="floating-note">
        <Sparkles size={15} />
        <span>Finding signal<br />in the noise.</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy reveal">
        <div className="availability">
          <span className="availability-dot" />
          <span>COMPUTER SCIENCE · CLASS OF 2027</span>
        </div>
        <p className="hero-intro">HELLO, I&apos;M PARVATHI<span className="blue-period">.</span></p>
        <h1>
          DATA MEETS
          <br />
          <span className="gradient-text">INTELLIGENCE.</span>
          <br />
          IDEAS MEET
          <br />
          REALITY<span className="blue-period">.</span>
        </h1>
        <p className="hero-description">
          Final-year Computer Science student exploring data science, artificial intelligence
          and the stories hidden in data.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDownRight size={17} />
          </a>
          <a className="button button-quiet" href="#contact">
            Contact me <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="hero-footnote">
          <span>BASED IN KERALA, INDIA</span>
          <span className="footnote-line" />
          <span>OPEN TO WHAT&apos;S NEXT</span>
        </div>
      </div>
      <Portrait />
      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>
      <div className="hero-side-label">DATA / INSIGHT / IMPACT</div>
    </section>
  );
}

function About() {
  const details = [
    ["EDUCATION", "B.Tech Computer Science Engineering"],
    ["INSTITUTION", "Sree Buddha College of Engineering, Pattor"],
    ["GRADUATION", "2027"],
    ["FOCUS", "Data Analytics & Artificial Intelligence"],
  ];

  return (
    <section className="section-shell about-section section-pad" id="about">
      <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title="Beyond the Code." />
      <div className="about-layout">
        <div className="about-copy reveal">
          <p className="about-lead">
            I&apos;m interested in the space where <span>curiosity meets clarity</span> — finding
            patterns in data and turning them into something meaningful.
          </p>
          <p>
            I am Parvathi Suresh, a final-year Computer Science Engineering student with a
            growing interest in data analytics and artificial intelligence.
          </p>
          <p>
            I enjoy exploring data, identifying patterns and transforming information into
            meaningful insights. I have explored different areas of technology, including
            application development, web development and computer vision, which helped me
            understand where my interests truly lie.
          </p>
          <p>
            I am continuously learning, experimenting with technologies and building projects
            that help me improve my technical and analytical skills.
          </p>
        </div>
        <div className="about-details reveal">
          {details.map(([label, value], index) => (
            <div className="detail-row" key={label}>
              <span className="detail-index">0{index + 1}</span>
              <span className="detail-label">{label}</span>
              <span className="detail-value">{value}</span>
            </div>
          ))}
          <div className="about-signoff">
            <span className="signoff-rule" />
            <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-shell skills-section section-pad" id="skills">
      <SectionHeading
        eyebrow="02 / THE TOOLKIT"
        title="Skills in progress."
        description="A growing set of tools for turning questions into useful answers."
      />
      <div className="skills-grid">
        {skillGroups.map(({ number, title, icon: Icon, skills }) => (
          <article className="skill-card reveal" key={number}>
            <div className="skill-card-top">
              <span className="skill-number">{number}</span>
              <Icon size={20} strokeWidth={1.5} />
            </div>
            <h3>{title}</h3>
            <div className="skill-tags">
              {skills.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell experience-section section-pad" id="experience">
      <SectionHeading
        eyebrow="03 / LEARNING BY DOING"
        title="Experience."
        description="Every opportunity is a chance to ask better questions and learn by building."
      />
      <div className="timeline">
        {experiences.map((item, index) => (
          <article className="timeline-item reveal" key={item.company}>
            <div className="timeline-marker">
              <span>0{index + 1}</span>
            </div>
            <div className="timeline-content">
              <div className="timeline-heading">
                <div>
                  <h3>{item.company}</h3>
                  <p className="timeline-role">{item.role}</p>
                </div>
                {item.date && <span className="timeline-date">{item.date}</span>}
              </div>
              <p className="timeline-description">{item.description}</p>
              <div className="project-tags">
                {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Hackathons() {
  return (
    <section className="section-shell hackathon-section section-pad">
      <SectionHeading
        eyebrow="04 / THINKING TOGETHER"
        title="Hackathons & ideas."
        description="A different kind of classroom: fast-moving teams, fresh perspectives, and ideas to explore."
      />
      <div className="hackathon-grid">
        {hackathons.map((event) => (
          <article className="hackathon-card reveal" key={event.title}>
            <div className="hackathon-topline">
              <span>{event.label}</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="hackathon-title">
              <h3>{event.title}</h3>
              <span>{event.subtitle}</span>
            </div>
            <p>{event.description}</p>
            <div className="project-tags">
              {event.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return (
    <article className={`project-card project-${project.tone} reveal`}>
      <div className="project-visual">
        <div className="visual-grid" />
        <div className="visual-orb" />
        <Icon className="visual-icon" size={58} strokeWidth={1} />
        <span className="visual-index">{project.number} / 04</span>
        <span className="visual-label">{project.category}</span>
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <a
            className="project-link"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} GitHub placeholder`}
            title="Replace with your GitHub repository URL"
          >
            <Github size={17} />
            <ArrowUpRight size={13} />
          </a>
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section-shell projects-section section-pad" id="projects">
      <SectionHeading
        eyebrow="05 / SELECTED WORK"
        title="Curiosity, made tangible."
        description="Small steps through data, machine learning, and the many ways they can make sense of the world."
      />
      <div className="projects-grid">
        {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section-shell certifications-section section-pad" id="certifications">
      <SectionHeading
        eyebrow="06 / KEEPING CURIOUS"
        title="Learning, certified."
        description="A few milestones from a learning journey that’s still very much underway."
      />
      <div className="certification-list">
        {certifications.map((certificate, index) => (
          <div className="certification-row reveal" key={certificate}>
            <span className="certification-number">0{index + 1}</span>
            <span className="certification-icon"><Check size={15} /></span>
            <h3>{certificate}</h3>
            <span className="certificate-note">CERTIFICATE DETAILS TO COME</span>
          </div>
        ))}
      </div>
      <p className="certificate-footnote">
        Certificate images or PDF links can be added here when they&apos;re ready.
      </p>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="section-shell contact-shell">
        <div className="contact-main reveal">
          <span className="eyebrow">07 / THE NEXT CONVERSATION</span>
          <h2>LET&apos;S<br /><span className="gradient-text">CONNECT.</span></h2>
          <p>
            Have an interesting idea, opportunity or project? I&apos;d love to connect and
            explore possibilities.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight size={17} />
          </a>
          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="contact-form-wrap reveal">
          <div className="form-heading">
            <span>01 — SAY HELLO</span>
            <Mail size={18} />
          </div>
          <form onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="How should I call you?" required />
            </label>
            <label>
              <span>Your email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              <span>Your message</span>
              <textarea name="message" rows="4" placeholder="A little about what’s on your mind..." required />
            </label>
            <button type="submit" className="button button-primary form-submit">
              Submit message <ArrowRight size={16} />
            </button>
          </form>
          <p className={`form-note ${submitted ? "is-submitted" : ""}`} aria-live="polite">
            {submitted
              ? "This form is not connected yet, so your message was not sent. Please email me directly."
              : "This form is a visual placeholder and does not send messages yet."}
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand footer-brand" href="#home" aria-label="Back to home">
        <span className="brand-mark">P<span>S</span></span>
      </a>
      <span className="footer-credit">DESIGNED &amp; BUILT BY PARVATHI SURESH</span>
      <div className="footer-right">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={16} />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={16} />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={16} /></a>
        <a className="back-top" href="#home" aria-label="Back to top"><ChevronUp size={17} /></a>
      </div>
      <span className="footer-year">© 2026</span>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    function updateGlow(event) {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", `${event.clientX}px`);
        root.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    }
    window.addEventListener("pointermove", updateGlow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", updateGlow);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="pointer-glow" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Hackathons />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
