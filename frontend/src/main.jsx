import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  FaArrowUp,
  FaAward,
  FaBars,
  FaBrain,
  FaBriefcase,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaMicrophone,
  FaMoon,
  FaPaperPlane,
  FaPhoneAlt,
  FaRobot,
  FaTimes,
  FaVolumeMute,
  FaVolumeUp
} from "react-icons/fa";
import {
  SiArduino,
  SiCanva,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython
} from "react-icons/si";
import "./styles.css";

const navLinks = ["Home", "About", "Skills", "Projects", "Education", "Certifications", "Contact"];

const titles = ["Full Stack Developer", "AI & ML Enthusiast", "IT Engineering Student"];

const skillGroups = {
  "Programming Languages": [
    ["Python", 88, SiPython],
    ["C", 78, FaCode],
    ["Java", 74, FaCode]
  ],
  "Web Technologies": [
    ["HTML", 92, SiHtml5],
    ["CSS", 88, FaCode],
    ["JavaScript", 82, SiJavascript]
  ],
  "Libraries & Frameworks": [
    ["NumPy", 78, SiNumpy],
    ["Pandas", 76, SiPandas],
    ["OpenCV", 72, SiOpencv]
  ],
  "Developer Tools": [
    ["VS Code", 90, FaCode],
    ["Jupyter Notebook", 82, SiJupyter],
    ["Google Colab", 84, SiGooglecolab],
    ["Canva", 80, SiCanva]
  ],
  "Core Concepts": [
    ["Data Structures", 78, FaCode],
    ["OOP", 82, FaCode],
    ["DBMS", 75, FaCode],
    ["Problem Solving", 86, FaBrain]
  ]
};

const projects = [
  {
    title: "Smart Mirror AI",
    subtitle: "Virtual Styler & Skin Analyzer",
    tech: ["Python", "HTML", "CSS", "JavaScript"],
    icon: FaBrain,
    gradient: "from-cyan-400 via-blue-500 to-violet-500",
    points: [
      "AI-based smart mirror system with skin analysis.",
      "Virtual hairstyle suggestions and styling recommendations.",
      "Interactive frontend interface with recommendation flow."
    ]
  },
  {
    title: "Smart Dustbin",
    subtitle: "Arduino Automation System",
    tech: ["Arduino", "C Language", "Ultrasonic Sensor"],
    icon: SiArduino,
    gradient: "from-emerald-300 via-cyan-400 to-blue-500",
    points: [
      "Automatic touchless smart dustbin for hygiene-focused use.",
      "Object detection using ultrasonic sensor input.",
      "Smart lid opening and closing mechanism."
    ]
  }
];

const education = [
  ["B.Tech Information Technology", "J D College of Engineering and Management, Nagpur", "2024 - Present", "CGPA: 9.19"],
  ["Class 12", "Mahatma Gandhi Jr. College", "2024", "Higher Secondary Education"],
  ["Class 10", "Mahatma Gandhi Vidyalaya", "2022", "Secondary School Education"]
];

const certifications = [
  "AICTE EduSkills - AI & ML Virtual Internship",
  "NPTEL - Soft Skills and Personality Development",
  "Java Full Stack Development Certification",
  "Infosys Springboard Certification",
  "C Programming Certification"
];

function useTyping(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const doneTyping = text === word;
    const doneDeleting = text === "";
    const delay = doneTyping ? 1250 : deleting ? 42 : 72;

    const timer = setTimeout(() => {
      if (!deleting && !doneTyping) setText(word.slice(0, text.length + 1));
      if (!deleting && doneTyping) setDeleting(true);
      if (deleting && !doneDeleting) setText(word.slice(0, text.length - 1));
      if (deleting && doneDeleting) {
        setDeleting(false);
        setIndex((current) => current + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [deleting, index, text, words]);

  return text;
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section-wrap">
      <motion.div
        initial={{ opacity: 0, y: 38 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.65 }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div className="hidden w-24 md:block" aria-hidden="true" />
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
        </div>
        <button className="icon-button md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open navigation">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 md:hidden"
          >
            <div className="grid gap-3 px-5 py-4">
              {navLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="nav-link" onClick={() => setOpen(false)}>
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(79,216,255,.20),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(168,85,247,.18),transparent_30%),radial-gradient(circle_at_55%_82%,rgba(255,78,205,.12),transparent_28%)]" />
      <div className="particle-field">
        {Array.from({ length: 34 }).map((_, index) => (
          <span key={index} style={{ "--i": index }} />
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
    </div>
  );
}

function Hero() {
  const typed = useTyping(titles);
  return (
    <section id="home" className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pt-28">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="hero-title">Sourabh Amol Kamble</h1>
          <div className="mt-5 min-h-12 font-display text-2xl font-semibold text-cyanGlow sm:text-3xl">
            {typed}
            <span className="typing-caret">|</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Passionate engineering student focused on Full Stack Development, Artificial Intelligence, and building impactful real-world projects.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="primary-button" href="#projects">
              <FaBriefcase /> View Projects
            </a>
            <a className="secondary-button" href="/Sourabh-Amol-Kamble-Resume.pdf" download>
              <FaDownload /> Download Resume
            </a>
            <a className="secondary-button" href="#contact">
              <FaEnvelope /> Contact Me
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-[430px]"
        >
          <div className="profile-orbit" />
          {[SiPython, SiJavascript, FaBrain, SiArduino, SiNumpy].map((Icon, index) => (
            <motion.div
              key={index}
              className={`floating-icon floating-${index}`}
              animate={{ y: [0, -16, 0], rotate: [0, 8, -4, 0] }}
              transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon />
            </motion.div>
          ))}
          <div className="profile-card">
            <div className="profile-inner">
              <img
                src="/sourabh-profile.jpg"
                alt="Sourabh Amol Kamble"
                className="profile-photo"
              />
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-indicator" aria-label="Scroll to about" />
    </section>
  );
}

function About() {
  const stats = [
    ["9.19", "CGPA"],
    ["2", "Featured Projects"],
    ["5+", "Certifications"],
    ["AI", "Focused Builder"]
  ];
  return (
    <Section id="about" eyebrow="About" title="Engineering curiosity with product-minded execution">
      <div className="grid gap-8 lg:grid-cols-[1fr_.9fr]">
        <div className="glass-panel p-7">
          <p className="text-lg leading-8 text-slate-300">
            Sourabh is a B.Tech Information Technology student at J D College of Engineering and Management, Nagpur, with a strong CGPA of 9.19. He is passionate about AI, ML, web development, and practical problem solving, and is actively seeking internship opportunities to gain industry experience.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {stats.map(([value, label]) => (
              <motion.div key={label} whileHover={{ y: -6 }} className="stat-card">
                <strong>{value}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="glass-panel p-7">
          {["Strong foundation in programming fundamentals", "Hands-on interest in AI-powered experiences", "Focused on modern technologies and innovation"].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="timeline-row"
            >
              <span>{index + 1}</span>
              <p>{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  const categories = Object.keys(skillGroups);
  const [active, setActive] = useState(categories[0]);
  return (
    <Section id="skills" eyebrow="Skills" title="Animated technical toolkit">
      <div className="mb-7 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button key={category} onClick={() => setActive(category)} className={`filter-pill ${active === category ? "active" : ""}`}>
            {category}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups[active].map(([name, level, Icon]) => (
            <motion.div key={name} whileHover={{ y: -7, scale: 1.01 }} className="skill-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="text-2xl text-cyanGlow" />
                  <h3 className="font-display text-lg font-bold text-white">{name}</h3>
                </div>
                <span className="text-sm text-slate-300">{level}%</span>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-cyanGlow to-violetGlow"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}

function Projects() {
  const [selected, setSelected] = useState(null);
  return (
    <Section id="projects" eyebrow="Projects" title="AI and automation project showcase">
      <div className="grid gap-7 lg:grid-cols-2">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <motion.article key={project.title} whileHover={{ y: -8 }} className="project-card">
              <div className={`project-visual bg-gradient-to-br ${project.gradient}`}>
                <Icon className="text-7xl text-white/90" />
              </div>
              <div className="p-6">
                <p className="text-sm text-cyanGlow">{project.subtitle}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-4 text-slate-300">{project.points[0]}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <button className="primary-button py-3" onClick={() => setSelected(project)}>Live Preview</button>
                  <button className="secondary-button py-3"><FaGithub /> GitHub</button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-card" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}>
              <button className="icon-button absolute right-4 top-4" onClick={() => setSelected(null)} aria-label="Close project modal">
                <FaTimes />
              </button>
              <h3 className="font-display text-3xl font-bold text-white">{selected.title}</h3>
              <p className="mt-2 text-cyanGlow">{selected.subtitle}</p>
              <div className="mt-6 grid gap-4">
                {selected.points.map((point) => (
                  <p key={point} className="rounded-lg border border-white/10 bg-white/5 p-4 text-slate-300">{point}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic timeline">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyanGlow via-violetGlow to-transparent" />
        {education.map(([title, place, year, detail], index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            className="relative mb-7 pl-14"
          >
            <span className="timeline-dot"><FaGraduationCap /></span>
            <div className="glass-panel p-6">
              <p className="text-sm text-cyanGlow">{year}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-slate-300">{place}</p>
              <p className="mt-2 text-sm text-slate-400">{detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Learning signals and credentials">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass-panel p-6"
          >
            <FaAward className="text-3xl text-cyanGlow" />
            <h3 className="mt-5 font-display text-lg font-bold text-white">{cert}</h3>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something useful">
      <div className="grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
        <div className="glass-panel p-7">
          <div className="space-y-5">
            <a className="contact-row" href="mailto:sourabh242005@gmail.com"><FaEnvelope /> sourabh242005@gmail.com</a>
            <a className="contact-row" href="tel:+910000000000"><FaPhoneAlt /> Phone number</a>
            <a className="contact-row" href="https://www.linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn Profile</a>
            <p className="contact-row"><FaMoon /> Nagpur, Maharashtra</p>
          </div>
        </div>
        <form className="glass-panel grid gap-4 p-7" onSubmit={(event) => event.preventDefault()}>
          <input className="form-input" placeholder="Your name" />
          <input className="form-input" placeholder="Email address" type="email" />
          <textarea className="form-input min-h-36 resize-none" placeholder="Message" />
          <button className="primary-button justify-center" type="submit">
            <FaPaperPlane /> Send Message
          </button>
        </form>
      </div>
    </Section>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I’m Sourabh’s AI assistant. Ask me anything about his skills, projects, certifications, or experience.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const endRef = useRef(null);

  const responses = useMemo(
    () => [
      [/project|developed|built|smart mirror|dustbin/i, "Sourabh has built Smart Mirror AI, a virtual styler and skin analyzer, plus a Smart Dustbin using Arduino, C, and ultrasonic sensing."],
      [/skill|technology|tech|know/i, "He works with Python, C, Java, HTML, CSS, JavaScript, NumPy, Pandas, OpenCV, VS Code, Jupyter Notebook, Google Colab, DBMS, OOP, and data structures."],
      [/education|college|cgpa|study/i, "Sourabh is pursuing B.Tech in Information Technology at J D College of Engineering and Management, Nagpur. His current CGPA is 9.19."],
      [/certification|certificate/i, "His certifications include AICTE EduSkills AI & ML Virtual Internship, NPTEL Soft Skills, Java Full Stack Development, Infosys Springboard, and C Programming."],
      [/internship|opportunity|hire/i, "Yes. Sourabh is looking for internship opportunities where he can gain industry experience and contribute to full stack, AI, ML, and automation projects."],
      [/contact|email|phone|linkedin/i, "You can contact Sourabh at sourabh242005@gmail.com. He is based in Nagpur, Maharashtra, and is available for internships, hackathons, freelance work, and networking."],
      [/about|tell me/i, "Sourabh Amol Kamble is an IT engineering student passionate about full stack development, artificial intelligence, machine learning, and solving real-world problems."]
    ],
    []
  );

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, typing]);

  const sendMessage = (text = input) => {
    if (!text.trim()) return;
    const userMessage = { from: "user", text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const match = responses.find(([pattern]) => pattern.test(text));
      setMessages((current) => [
        ...current,
        {
          from: "bot",
          text: match ? match[1] : "I can help with Sourabh’s about section, skills, projects, education, certifications, internship interests, and contact details.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
      setTyping(false);
    }, 760);
  };

  const quick = ["Tell me about Sourabh", "What projects has he developed?", "Which technologies does he know?", "Show certifications"];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="chat-window" initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 28, scale: 0.96 }}>
            <div className="chat-header">
              <div className="flex items-center gap-3">
                <span className="chat-avatar"><FaRobot /></span>
                <div>
                  <h3>Sourabh AI</h3>
                  <p>{typing ? "Typing..." : "Online assistant"}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="icon-button" onClick={() => setSound((value) => !value)} aria-label="Toggle sound">
                  {sound ? <FaVolumeUp /> : <FaVolumeMute />}
                </button>
                <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close chatbot"><FaTimes /></button>
              </div>
            </div>
            <div className="chat-body">
              {messages.map((message, index) => (
                <div key={index} className={`chat-message ${message.from}`}>
                  <p>{message.text}</p>
                  <span>{message.time}</span>
                </div>
              ))}
              {typing && <div className="typing-dots"><span /><span /><span /></div>}
              <div ref={endRef} />
            </div>
            <div className="quick-replies">
              {quick.map((item) => (
                <button key={item} onClick={() => sendMessage(item)}>{item}</button>
              ))}
            </div>
            <div className="chat-actions">
              <a href="#projects">View Projects</a>
              <a href="#skills">Skills</a>
              <a href="/Sourabh-Amol-Kamble-Resume.pdf" download>Resume</a>
              <a href="#contact">Contact</a>
            </div>
            <form className="chat-input-row" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
              <button type="button" className="icon-button" aria-label="Voice input"><FaMicrophone /></button>
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Sourabh..." />
              <button className="icon-button" type="submit" aria-label="Send message"><FaPaperPlane /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="chat-toggle" onClick={() => setOpen((value) => !value)} aria-label="Open Sourabh AI assistant">
        {open ? <FaTimes /> : <FaRobot />}
      </button>
    </>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [loaded, setLoaded] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 950);
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <Background />
      <AnimatePresence>
        {!loaded && (
          <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <div className="loader-ring" />
            <p>Initializing portfolio...</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p>Copyright 2026 Sourabh Amol Kamble. Built with React & Tailwind CSS.</p>
          <div className="flex gap-5">
            {navLinks.slice(0, 5).map((link) => <a key={link} className="nav-link" href={`#${link.toLowerCase()}`}>{link}</a>)}
          </div>
        </div>
      </footer>
      <Chatbot />
      <AnimatePresence>
        {showTop && (
          <motion.a href="#home" className="back-top" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }}>
            <FaArrowUp />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
