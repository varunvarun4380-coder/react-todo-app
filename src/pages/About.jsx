
function About() {
  const technologies = [
    {
      icon: "⚛️",
      name: "React JS",
      description: "Build interactive user interfaces using components and hooks."
    },
    {
      icon: "🧭",
      name: "React Router DOM",
      description: "Navigate between Dashboard, Tasks and About pages."
    },
    {
      icon: "💻",
      name: "JavaScript",
      description: "Manage application logic, events and task operations."
    },
    {
      icon: "🎨",
      name: "HTML & CSS",
      description: "Create a clean, responsive and attractive user interface."
    }
  ];

  return (
    <div className="page about-page">
      <section className="about-hero">
        <span className="about-eyebrow">ABOUT OUR PROJECT</span>
        <h1>Meet <span>TaskFlow</span> ✨</h1>
        <p>
          A smarter way to organize your day, manage your priorities
          and turn your plans into achievements.
        </p>
        <div className="about-version">TaskFlow · Version 2.0</div>
      </section>

      <section className="about-description">
        <div className="about-icon">✓</div>
        <div>
          <h2>What is TaskFlow?</h2>
          <p>
            TaskFlow is a modern task management application built
            using React. It helps users create, update, delete and
            track tasks efficiently. With priority management,
            due dates, search, filters and automatic local storage,
            staying productive becomes easier.
          </p>
        </div>
      </section>

      <div className="about-section-title">
        <span>OUR TECHNOLOGY</span>
        <h2>Built with modern tools</h2>
        <p>The technologies powering the TaskFlow experience.</p>
      </div>

      <section className="technology-grid">
        {technologies.map((tech) => (
          <div className="technology-card" key={tech.name}>
            <div className="technology-icon">{tech.icon}</div>
            <h3>{tech.name}</h3>
            <p>{tech.description}</p>
          </div>
        ))}
      </section>

      <section className="about-feature">
        <div>
          <span className="about-eyebrow">OUR MISSION</span>
          <h2>Make every day productive.</h2>
          <p>
            Plan better, focus on what matters and celebrate
            every completed task. Small steps create big results.
          </p>
        </div>
        <div className="about-feature-icon">🚀</div>
      </section>

      <p className="about-credit">
        Designed and developed with ♥ using React.
      </p>
    </div>
  );
}

export default About;
