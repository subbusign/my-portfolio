const { useEffect, useRef, useState } = React;

function useScrollReveal(threshold = 0.2) {
  const refs = useRef([]);

  useEffect(() => {
    const elements = refs.current;
    if (!elements || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [threshold]);

  const register = (index) => (el) => {
    refs.current[index] = el;
  };

  return register;
}

function useSkillMeters() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setReady(true);
    }, 900);
    return () => clearTimeout(timeout);
  }, []);

  return ready;
}

function IntroOverlay({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1800;

    const animate = (time) => {
      const elapsed = time - start;
      const ratio = Math.min(1, elapsed / duration);
      setProgress(Math.floor(ratio * 100));
      if (ratio < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setClosing(true);
        setTimeout(onDone, 650);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div className={`intro-overlay ${closing ? "fade-out-up" : ""}`}>
      <div className="intro-noise" />
      <div className="intro-inner">
        <div className="intro-badge">
          <span>Hi, I&apos;m</span>
          <span>Subhani</span>
        </div>
        <div className="intro-logo">
          <span className="intro-logo-main">Subhani</span>
          <span className="intro-logo-sub">Learning, building, improving</span>
        </div>
        <div className="intro-caption">
          Just a student who loves tech, stories, and understanding how things really work.
        </div>
        <div className="intro-progress">
          <div
            className="intro-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          <button onClick={onClose}>Got it</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSkill, setActiveSkill] = useState(null);
  const [toast, setToast] = useState(null);

  const scrollRegister = useScrollReveal(0.2);
  const skillReady = useSkillMeters();

  const skills = [
    {
      id: "python",
      label: "Core Skill",
      name: "Python",
      level: "Strong foundation",
      meter: 78,
      meta: "Problem solving, scripting, and exploring logic.",
      details:
        "I use Python to practice logic, write small scripts, and slowly build my problem‑solving skills. It helps me understand how programs behave step by step, which is perfect for learning the basics properly.",
    },
    {
      id: "html",
      label: "Structure",
      name: "HTML",
      level: "Solid",
      meter: 80,
      meta: "Crafting clean, semantic page structure.",
      details:
        "HTML is where I started with the web. I focus on writing simple, clean structure first and then slowly add styles and interactions on top, so I always know what is going on.",
    },
    {
      id: "frontend",
      label: "Interface",
      name: "Frontend Development",
      level: "Growing",
      meter: 70,
      meta: "React, layouts, and interactive UI experiments.",
      details:
        "On the frontend, I enjoy turning ideas into actual pages people can see and use. I&apos;m still learning React and modern tools, but I like experimenting with layouts, buttons, and small interactions that make a page feel alive.",
    },
    {
      id: "backend",
      label: "Logic",
      name: "Backend Development",
      level: "Exploring",
      meter: 60,
      meta: "APIs, data flow, and how systems talk.",
      details:
        "On the backend side I&apos;m learning how data moves from a user&apos;s action to the server and back again. I like understanding the &quot;behind the scenes&quot; part of an app, not just what shows on screen.",
    },
    {
      id: "java",
      label: "Language",
      name: "Java",
      level: "Learning",
      meter: 55,
      meta: "Object-oriented thinking and core concepts.",
      details:
        "Java is helping me think more clearly about structure: classes, objects, and how bigger programs are organized. I&apos;m still early in the journey, but it makes me more careful and disciplined when I write code.",
    },
  ];

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    const topic = e.target.elements.topic.value.trim();
    const message = e.target.elements.message.value.trim();

    const subject = encodeURIComponent(
      topic || "New message from your portfolio"
    );

    const bodyLines = [
      name ? `Name: ${name}` : null,
      topic ? `Topic: ${topic}` : null,
      "",
      message || "Write your message here...",
    ].filter(Boolean);

    const body = encodeURIComponent(bodyLines.join("\n"));

    window.location.href = `mailto:subhanishaik0527@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="app-shell">
      {showIntro && <IntroOverlay onDone={() => setShowIntro(false)} />}

      <header className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <div className="nav-logo-badge">Subhani</div>
            <div className="nav-logo-name">Curious Learner</div>
          </div>
          <div className="nav-links">
            <button
              className="nav-link nav-link-active"
              onClick={() => handleNavClick("about")}
            >
              About
            </button>
            <button
              className="nav-link"
              onClick={() => handleNavClick("skills")}
            >
              Skills
            </button>
            <button
              className="nav-link"
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
          </div>
          <button
            className="nav-cta"
            onClick={() => handleNavClick("contact")}
          >
            <span>Let&apos;s Talk</span>
            <span>↗</span>
          </button>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => handleNavClick("contact")}
          >
            ☰
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-left animate-fade-in-up visible">
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Everyday learner, big curiosity</span>
            </div>
            <h1 className="hero-title">
              <span>Subhani</span> <span className="hero-title-highlight">builds &amp; breaks</span>{" "}
              <span>systems to learn.</span>
            </h1>
            <p className="hero-subtitle">
              I&apos;m a B.Tech student who likes to understand how things actually work instead of
              just clicking and using them. From simple games to small web pages, I enjoy
              trying, making mistakes, fixing them, and slowly getting better with every attempt.
            </p>
            <div className="hero-meta">
              <div className="hero-pill">
                B.Tech • <span>Started 2024</span>
              </div>
              <div className="hero-pill">
                Focus • <span>Programming, frontend &amp; backend</span>
              </div>
            </div>
            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() => handleNavClick("skills")}
              >
                <span>View Skills</span>
                <span className="btn-icon">★</span>
              </button>
              <button
                className="btn-ghost"
                onClick={() => handleNavClick("contact")}
              >
                <span>Contact Me</span>
              </button>
            </div>
            <div className="hero-badge-row">
              <div className="hero-badge">
                I care more about <span>how things are built</span> than just how they look on top.
              </div>
              <div className="hero-badge">
                I also love <span>movies and storytelling</span>, and I often overthink characters and scenes.
              </div>
            </div>
          </div>

          <div className="hero-right animate-fade-in-up visible">
            <div className="hero-card">
              <div className="hero-card-header">
                <div>
                  <div className="hero-card-tag">A quick snapshot</div>
                  <div className="hero-card-title">Subhani • Tech Enthusiast</div>
                </div>
              </div>
              <div className="hero-card-grid">
                <div className="hero-stat">
                  <div className="hero-stat-label">Current mission</div>
                  <div className="hero-stat-value">
                    Learn the basics well, experiment a lot, and slowly build projects I&apos;m proud of.
                  </div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-label">Interest blend</div>
                  <div className="hero-stat-value">
                    Coding • Movies • Travel • Conversations
                  </div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-label">Mindset</div>
                  <div className="hero-stat-value">
                    If something confuses me, I like to break it into smaller pieces until it finally makes sense.
                  </div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-label">Extra curricular</div>
                  <div className="hero-stat-value">
                    MS Office • Badminton • Active in group discussions
                  </div>
                </div>
              </div>
              <div className="hero-card-footer">
                <span>
                  Focus: <strong>Python • Web • Systems</strong>
                </span>
                <span>Location: Always exploring</span>
              </div>
              <div className="hero-ring" />
              <div className="hero-glare" />
              <div className="hero-noise" />
              <div className="hero-float-tag">
                <span>In Training •</span> <span>Future Builder</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="section scroll-visible"
          ref={scrollRegister(0)}
        >
          <div className="section-header">
            <div>
              <div className="section-kicker">About me</div>
              <div className="section-title">
                A regular student, <span>genuinely curious</span>
              </div>
            </div>
            <div className="section-subtitle">
              I don&apos;t see myself as an expert; I&apos;m just someone who enjoys learning how
              technology, stories, and the world around me actually work. I prefer taking
              things slow, asking &quot;why?&quot; a lot, and improving step by step.
            </div>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                Hello! My name is <strong>Subhani</strong>. I am a curious learner and a technology
                enthusiast who enjoys exploring how digital systems, software, and online
                platforms work. I am currently pursuing my <strong>B.Tech (started in 2024)</strong> and
                trying to build a strong base in programming and technology.
              </p>
              <p>
                I enjoy understanding how things are built rather than just using them.
                From experimenting with simple programs like the classic Snake game to
                exploring development environments and tools, I like breaking down systems
                to see how they function behind the scenes.
              </p>
              <p>
                Beyond technology, I have a strong interest in movies, especially English
                comedy and satirical films. I enjoy analyzing stories and filmmaking
                choices, and sometimes I end up pausing scenes just to think about how a
                director set up a particular moment.
              </p>
              <p>
                I am also curious about travel, culture, and new experiences. Whether it is
                planning trips, exploring iconic places, or learning about destinations
                around the world, I enjoy discovering different perspectives.
              </p>
              <p>
                My goal is to keep learning, experimenting, and improving my skills in
                technology while building meaningful projects that showcase creativity and
                problem-solving.
              </p>

              <div className="about-tags">
                <div className="about-tag">Programming &amp; software development</div>
                <div className="about-tag">Exploring how apps are built</div>
                <div className="about-tag">Movies &amp; storytelling</div>
                <div className="about-tag">Travel &amp; culture</div>
              </div>
            </div>

            <aside className="about-aside">
              <div className="about-card">
                <h3>Interests</h3>
                <p>
                  Programming and software development, technology and digital tools, how
                  applications and platforms are designed, movies and the way stories are
                  told, travel and learning about places I haven&apos;t seen yet.
                </p>
                <div className="about-metric">
                  Right now I&apos;m focused on <span>getting my fundamentals right</span>, exploring{" "}
                  <span>different tools</span>, and building small{" "}
                  <span>projects that feel real and useful</span> to me.
                </div>
              </div>
              <div className="about-card">
                <h3>Current Focus</h3>
                <p>
                  Learning programming step by step, getting comfortable with different
                  development environments, and building projects that connect what I study
                  in class with how things actually behave on a computer screen.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section
          id="skills"
          className="section scroll-visible"
          ref={scrollRegister(1)}
        >
          <div className="section-header">
            <div>
              <div className="section-kicker">Skillset</div>
              <div className="section-title">
                Skills I&apos;m <span>working on</span>
              </div>
            </div>
            <div className="section-subtitle">
              These are the areas I&apos;m actively learning and practicing right now – Python,
              Java, frontend, backend, and the web basics that tie them together. I&apos;m still
              at the beginning, but I&apos;m consistent and genuinely interested.
            </div>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                key={skill.id}
                className="skill-card scroll-visible"
                ref={scrollRegister(2 + index)}
                onClick={() => setActiveSkill(skill)}
              >
                <div className="skill-overlay" />
                <div className="skill-label">{skill.label}</div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-meta">{skill.meta}</div>
                <div className="skill-meter-track">
                  <div
                    className={`skill-meter-fill ${skillReady ? "animate" : ""}`}
                    style={{ width: skillReady ? `${skill.meter}%` : "0%" }}
                  />
                </div>
                <div className="skill-level">{skill.level}</div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="section scroll-visible"
          ref={scrollRegister(2 + skills.length)}
        >
          <div className="section-header">
            <div>
              <div className="section-kicker">Contact</div>
              <div className="section-title">
                Let&apos;s talk <span>about anything</span>
              </div>
            </div>
            <div className="section-subtitle">
              You don&apos;t need a big reason to reach out. It can be about projects, learning,
              movies, college life, or just a simple question. I&apos;m always happy to connect
              and learn from conversations.
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>Direct details</h3>
              <p>Here are the best ways to reach me and follow my work.</p>

              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-label">Email</div>
                  <div className="contact-value">
                    <a href="mailto:subhanishaik0527@gmail.com">
                      subhanishaik0527@gmail.com
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">
                    <a
                      href="https://www.linkedin.com/in/subhani-shaik-14084338a"
                      target="_blank"
                      rel="noreferrer"
                    >
                      /subhani-shaik-14084338a
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">
                    <a
                      href="https://github.com/Subhani-31"
                      target="_blank"
                      rel="noreferrer"
                    >
                      github.com/Subhani-31
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-label">Mobile</div>
                  <div className="contact-value">
                    <a href="tel:+917993939831">+91 79939 39831</a>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a
                  className="contact-pill"
                  href="mailto:subhanishaik0527@gmail.com?subject=Hi%20Subbu!"
                >
                  <span>✉</span>
                  <span>Email Me</span>
                </a>
                <a
                  className="contact-pill"
                  href="https://www.linkedin.com/in/subhani-shaik-14084338a"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>in</span>
                  <span>Connect on LinkedIn</span>
                </a>
                <a
                  className="contact-pill"
                  href="https://github.com/Subhani-31"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>◆</span>
                  <span>View GitHub</span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <h3>Email me directly</h3>
              <p>
                Fill this in and it will open your email app with my address{" "}
                <strong>subhanishaik0527@gmail.com</strong> already filled in. You can still edit
                everything before you hit send.
              </p>
              <div className="contact-form-row">
                <label className="field-label" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  className="field-input"
                  placeholder="Your name"
                />
              </div>
              <div className="contact-form-row">
                <label className="field-label" htmlFor="topic">
                  Topic
                </label>
                <input
                  id="topic"
                  name="topic"
                  className="field-input"
                  placeholder="Project, learning, movie recommendation..."
                />
              </div>
              <div className="contact-form-row">
                <label className="field-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="field-textarea"
                  placeholder="Write a short message or idea."
                />
              </div>
              <div className="contact-form-footer">
                <div className="contact-hint">
                  If the form feels like too much, you can simply copy my email and write to me.
                </div>
                <button type="submit" className="btn-primary">
                  <span>Open Email</span>
                  <span className="btn-icon">→</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div>
          Designed &amp; coded by <span>Subhani</span>
        </div>
      </footer>

      {activeSkill && (
        <Modal
          title={`${activeSkill.name} • More detail`}
          onClose={() => setActiveSkill(null)}
        >
          <p>{activeSkill.details}</p>
        </Modal>
      )}

      {toast && (
        <div className="toast">
          <span className="toast-dot" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

const rootEl = document.getElementById("root");
const root = ReactDOM.createRoot(rootEl);
root.render(<App />);
