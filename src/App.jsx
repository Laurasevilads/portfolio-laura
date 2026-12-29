import { useEffect, useState } from "react";

const baseUrl = import.meta.env.BASE_URL;

const projects = [
  {
    title: "NÓMADA",
    kind: "UX/UI · TFG",
    year: "2026",
    color: "mint",
    description:
      "Aplicación colaborativa para facilitar la integración y orientación de personas en movilidad temporal.",
    links: [
      ["Ver proyecto", "https://nomada-app.lovable.app/", true],
      ["Leer memoria", `${baseUrl}Nomada-4.0.pdf`, true],
    ],
  },
  {
    title: "LSD · APQ",
    kind: "Producto web",
    year: "2026",
    color: "coral",
    description:
      "Plataforma web privada con panel, calendario y contactos, desplegada con gestión de cuentas y acceso.",
    links: [["Visitar proyecto", "https://lsd-apq.vercel.app", true]],
  },
  {
    title: "Factory Gym",
    kind: "Transformación digital",
    year: "2025",
    color: "blue",
    description:
      "Plan estratégico de transformación digital: madurez digital, experiencia de cliente, CRM, ERP y hoja de ruta.",
    links: [["Leer propuesta", `${baseUrl}PTD-Factory-Gym.pdf`, true]],
  },
];

const experience = [
  ["2026", "Gestora documental (prácticas)", "EOSOL Group", "Documentación técnica y entregables en Aconex, Smartsheet y SharePoint."],
  ["2025 – hoy", "Redes sociales y contenido", "Murcia Lan Party · voluntariado", "Creación de contenido y difusión de la asociación y su evento."],
  ["Jun – ago 2025", "Auxiliar administrativa", "Paparajotes SL", "CRM, digitalización y estandarización de procesos."],
  ["Abr 2025", "Prácticas extracurriculares", "Grupo Hefame", "Gestión y digitalización de información."],
  ["2022 – 2024", "Técnica deportiva y entrenadora personal", "Enjoy! Murcia, Fitness Park y otros", "Atención a clientes, captación y coordinación de actividades."],
];

const education = [
  ["2026 – 2027", "MBA en Data Analytics", "UCAM"],
  ["2026 – 2027", "CP Programación en lenguajes estructurados", "SEPE/SEF"],
  ["2026", "CP Desarrollo de Aplicaciones con Tecnologías Web", "SEPE/SEF"],
  ["2022 – 2026", "Grado en Gestión de la Información y Contenidos Digitales", "Universidad de Murcia"],
  ["2025", "Generación Digital: Agentes del Cambio (150 h)", "ENAE"],
  ["2022", "Experto Universitario en Biomecánica", "ENFAF/UCAM"],
];

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("proyectos");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () =>
      document.documentElement.style.setProperty(
        "--scroll",
        `${Math.min(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight), 1)}`,
      );
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const sections = ["proyectos", "experiencia", "formacion", "asociaciones", "contacto"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moveHero = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      document.documentElement.style.setProperty("--pointer-x", `${x}px`);
      document.documentElement.style.setProperty("--pointer-y", `${y}px`);
    };

    window.addEventListener("pointermove", moveHero, { passive: true });
    return () => window.removeEventListener("pointermove", moveHero);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("Laurasevillamarin@gmail.com");
    } catch {
      window.location.href = "mailto:Laurasevillamarin@gmail.com";
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const closeMenu = () => setMenuOpen(false);

  const moveProject = (event) => {
    if (!window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--project-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--project-y", `${y * 10}px`);
  };

  const resetProject = (event) => {
    event.currentTarget.style.setProperty("--project-x", "0px");
    event.currentTarget.style.setProperty("--project-y", "0px");
  };

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="scroll-progress" />
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span>LSM</span>
        </a>
        <button
          className={menuOpen ? "menu-button open" : "menu-button"}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span />
          <span />
        </button>
        <nav id="main-navigation" className={menuOpen ? "nav open" : "nav"} aria-label="Navegación principal">
          {[
            ["Proyectos", "proyectos"],
            ["Experiencia", "experiencia"],
            ["Formación", "formacion"],
            ["Asociaciones", "asociaciones"],
            ["Contacto", "contacto"],
          ].map(([label, id]) => (
            <a
              key={id}
              className={activeSection === id ? "active" : ""}
              href={`#${id}`}
              onClick={closeMenu}
              aria-current={activeSection === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <p className="eyebrow">Portfolio · 2026</p>
          <h1>
            Laura
            <span>Sevilla Marín</span>
          </h1>
          <p className="hero-intro">
            Diseño experiencias digitales claras y convierto información compleja en productos útiles.
          </p>
          <p className="hero-status"><span /> Disponible para nuevos proyectos</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">Ver proyectos <IconArrow /></a>
            <a className="button button-ghost" href="mailto:Laurasevillamarin@gmail.com">Escribirme</a>
          </div>
          <img className="hero-avatar" src={`${baseUrl}avatar.jpg`} alt="Laura Sevilla Marín" />
          <div className="hero-stamp">UX/UI · WEB · DATOS</div>
        </section>

        <section className="marquee" aria-label="Especialidades">
          <div>
            <span>Diseño UX/UI</span><i>✦</i><span>Gestión documental</span><i>✦</i><span>Desarrollo web</span><i>✦</i><span>Data</span><i>✦</i><span>IA</span><i>✦</i>
            <span>Diseño UX/UI</span><i>✦</i><span>Gestión documental</span><i>✦</i><span>Desarrollo web</span><i>✦</i><span>Data</span><i>✦</i><span>IA</span><i>✦</i>
          </div>
        </section>

        <section className="section projects" id="proyectos">
          <div className="section-heading reveal">
            <p>01 / Selección</p>
            <h2>Proyectos con intención.</h2>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className={`project-card ${project.color} reveal`}
                key={project.title}
                onPointerMove={moveProject}
                onPointerLeave={resetProject}
              >
                <div className="project-number">0{index + 1}</div>
                <div className="project-art" aria-hidden="true">
                  {index === 0 && (
                    <div className="nomada-preview">
                      <div className="phone-preview">
                        <div className="phone-notch" />
                        <p>NÓMADA</p>
                        <div className="nomada-map">
                          <span className="map-dot dot-one" />
                          <span className="map-dot dot-two" />
                          <span className="map-dot dot-three" />
                        </div>
                        <div className="nomada-actions"><span /><span /></div>
                      </div>
                    </div>
                  )}
                  {index === 1 && (
                    <div className="lsd-preview">
                      <div className="browser-bar"><span /><span /><span /></div>
                      <div className="lsd-layout">
                        <aside><b>LSD</b><span /><span /><span /></aside>
                        <main>
                          <p>Panel principal</p>
                          <div className="lsd-stats"><span /><span /><span /></div>
                          <div className="lsd-calendar"><i /><i /><i /><i /><i /><i /></div>
                        </main>
                      </div>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="gym-preview">
                      <div className="gym-header"><span>FACTORY GYM</span><b>2025</b></div>
                      <div className="gym-content">
                        <div className="gym-score"><b>78</b><span>Madurez digital</span></div>
                        <div className="gym-chart">
                          <i /><i /><i /><i /><i />
                        </div>
                      </div>
                      <div className="gym-roadmap"><span /><span /><span /></div>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.kind}</span><span>{project.year}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-links">
                    {project.links.map(([label, url, external]) => (
                      <a key={label} href={url} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                        {label} <IconArrow />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section dark-section" id="experiencia">
          <div className="section-heading reveal">
            <p>02 / Trayectoria</p>
            <h2>Experiencia.</h2>
          </div>
          <div className="timeline">
            {experience.map(([year, role, place, detail]) => (
              <article className="timeline-row reveal" key={role}>
                <span className="timeline-year">{year}</span>
                <div>
                  <h3>{role}</h3>
                  <p className="timeline-place">{place}</p>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="formacion">
          <div className="section-heading reveal">
            <p>03 / Formación</p>
            <h2>Aprendizaje continuo.</h2>
          </div>
          <div className="education-grid">
            {education.map(([year, title, place]) => (
              <article className="education-card reveal" key={title}>
                <span>{year}</span>
                <h3>{title}</h3>
                <p>{place}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" aria-labelledby="skills-title">
          <div className="section-heading reveal">
            <p>04 / Competencias</p>
            <h2 id="skills-title">Herramientas para crear.</h2>
          </div>
          <div className="skills-grid reveal">
            {[
              ["Diseño", "Figma", "Diseño UX/UI", "Prototipado", "Sistemas de diseño"],
              ["Desarrollo", "HTML", "CSS", "JavaScript", "React", "PHP", "SQL"],
              ["Gestión", "Aconex", "Smartsheet", "SharePoint", "Excel"],
              ["Comunicación", "Contenido", "Marketing digital", "IA", "Inglés medio"],
            ].map(([title, ...items]) => (
              <article className="skill-group" key={title}>
                <h3>{title}</h3>
                <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section associations" id="asociaciones">
          <div className="section-heading reveal">
            <p>05 / Comunidad</p>
            <h2>Siempre en movimiento.</h2>
          </div>
          <div className="association-grid">
            <a className="association-card reveal" href="https://www.murcialanparty.com" target="_blank" rel="noreferrer">
              <span>01</span><h3>Murcia Lan Party</h3><p>Tecnología, videojuegos y comunidad en Murcia.</p><IconArrow />
            </a>
            <a className="association-card reveal" href="https://murciatech.org" target="_blank" rel="noreferrer">
              <span>02</span><h3>Murcia Tech</h3><p>Asociación tecnológica, actividades y divulgación.</p><IconArrow />
            </a>
          </div>
        </section>

        <section className="contact" id="contacto">
          <p>¿Tienes un proyecto?</p>
          <h2>Hagámoslo <em>real.</em></h2>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:Laurasevillamarin@gmail.com">Laurasevillamarin@gmail.com</a>
            <button type="button" className="copy-button" onClick={copyEmail}>{copied ? "¡Copiado!" : "Copiar email"}</button>
          </div>
          <a className="linkedin" href="https://www.linkedin.com/in/laura-sevilla-mar%C3%ADn-186754362/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </section>
      </main>
      <footer className="site-footer">
        <span>Laura Sevilla Marín</span>
        <span>Diseño · Desarrollo · Datos</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}

export default App;
