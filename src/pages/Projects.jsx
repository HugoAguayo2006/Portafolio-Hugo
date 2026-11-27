import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
import "./Projects.css";

const projects = [
  {
    id: 15,
    title: "TRUEQUETEC",
    category: "Full Stack App",
    tech: "React / TypeScript / FastAPI / PostgreSQL",
    year: "2026",
    status: "Completed",
    description:
      "Student marketplace for exchanging items without direct payments. Includes listings with images, price estimates, trade negotiation, real-time chat, ratings, and an admin panel, built with React, FastAPI, PostgreSQL, Cloudinary, and SerpAPI.",
    image: "/images/proyectos/truequetec.webp",
    imageAlt: "TRUEQUETEC app logo",
    link: "https://truequetec.vercel.app",
    linkLabel: "Visit Website",
    videoLink: "https://www.youtube.com/watch?v=xUbnU2vyGPk",
    repositoryLink: "https://github.com/HugoAguayo2006/TRUEQUETEC",
  },
  {
    id: 16,
    title: "Run Dashboard / Maratón",
    category: "Fitness App",
    tech: "Next.js / TypeScript / Supabase / Gemini API",
    year: "2026",
    status: "In Progress",
    description:
      "Running preparation dashboard with personalized training plans, running and strength logs, Strava imports, progress metrics, and route maps. Built with Next.js, TypeScript, and Supabase, with Bolt AI as a contextual training assistant.",
    image: "/images/proyectos/maraton-dashboard.webp",
    imageClassName: "project-card-logo-monochrome",
    imageAlt: "Run Dashboard logo",
    repositoryLink: "https://github.com/HugoAguayo2006/maraton-dashboard",
  },
  {
    id: 17,
    title: "VoluntApp",
    category: "Mobile App",
    tech: "React Native / Expo / Node.js / MongoDB",
    year: "2026",
    status: "In Progress",
    description:
      "Mobile app for Banco de Alimentos Guadalajara staff to manage volunteers, activities, shifts, attendance, and service hours. Includes QR check-in and report exports, using React Native, Expo, Express, and MongoDB Atlas.",
    image: "/images/proyectos/voluntapp.webp",
    imageAlt: "Banco de Alimentos Guadalajara logo used in VoluntApp",
    repositoryLink: "https://github.com/Guillermo-dlti/voluntapp",
  },
  {
    id: 18,
    title: "Córrele que te alcanzo",
    category: "Game Simulation",
    tech: "Unity / C#",
    year: "2026",
    status: "Completed",
    description:
      "2D music trivia runner built with Unity and C#. Identify songs while escaping a zombie, with answers affecting movement speed. Features Deezer audio previews, projectiles, high scores, and save/load support.",
    image: "/images/proyectos/correle-que-te-alcanzo.webp",
    imageAlt: "Music and zombie artwork from Córrele que te alcanzo",
    repositoryLink: "https://github.com/Ramirez-rz/videogame-correlequetealcanzo",
  },
  {
    id: 20,
    title: "Chalendar / Task Dashboard",
    category: "Full Stack App",
    tech: "React / JavaScript / Supabase",
    year: "2026",
    status: "In Progress",
    description:
      "Student task planner built with React and Vite, combining manual tasks and Canvas LMS assignments with calendar and agenda views. Includes Supabase cloud sync, external calendars, Zoom meetings, and PWA push reminders.",
    image: "/images/proyectos/task-dashboard.webp",
    imageAlt: "Chalendar task planner app icon",
    repositoryLink: "https://github.com/HugoAguayo2006/task-dashboard",
  },
  {
    id: 10,
    title: "OVISS Global Website",
    category: "Web Development",
    tech: "Web / SEO",
    year: "2026",
    status: "In Progress",
    description:
      "Website developed for OVISS Global as part of NIVOSTECH’s client work. Project active since February 2026.",
    image: "/images/proyectos/oviss.webp",
    imageAlt: "OVISS Global website preview",
    link: "https://www.oviss.org/es",
    linkLabel: "Visit Website",
  },
  {
    id: 11,
    title: "Colegio Matel Chapalita",
    category: "Web Development",
    tech: "Web / SEO",
    year: "2026",
    status: "In Progress",
    description:
      "School website developed for Colegio Matel Chapalita through NIVOSTECH. Project active since January 2026.",
    image: "/images/proyectos/matel.webp",
    imageAlt: "Colegio Matel Chapalita website preview",
    link: "https://www.matelgdl.edu.mx/",
    linkLabel: "Visit Website",
  },
  {
    id: 12,
    title: "Instituto Nueva Galicia Tlajomulco",
    category: "Web Development",
    tech: "Web / SEO",
    year: "2026",
    status: "Maintenance",
    description:
      "School website developed for Instituto Nueva Galicia Tlajomulco through NIVOSTECH between February and August 2026, with ongoing maintenance.",
    image: "/images/proyectos/ing.webp",
    imageAlt: "Instituto Nueva Galicia Tlajomulco website preview",
    link: "https://www.ing.edu.mx/",
    linkLabel: "Visit Website",
  },
  {
    id: 13,
    title: "Colegio Colonial",
    category: "Web Development",
    tech: "Web / SEO",
    year: "2024–2026",
    status: "Maintenance",
    description:
      "School website developed for Colegio Colonial through NIVOSTECH between March 2024 and April 2026, with ongoing maintenance.",
    image: "/images/proyectos/colonial.webp",
    imageAlt: "Colegio Colonial website preview",
    link: "https://www.colegiocolonial.edu.mx/",
    linkLabel: "Visit Website",
  },
  {
    id: 14,
    title: "Instituto Nueva Galicia",
    category: "Web Development",
    tech: "Web / SEO",
    year: "2025",
    status: "Maintenance",
    description:
      "School website developed for Instituto Nueva Galicia through NIVOSTECH between September and November 2025, with ongoing maintenance.",
    image: "/images/proyectos/galicia.webp",
    imageAlt: "Instituto Nueva Galicia website preview",
    link: "https://www.nuevagalicia.edu.mx/",
    linkLabel: "Visit Website",
  },
  {
    id: 6,
    title: "Courier AI / RouteBoost",
    category: "AI / Logistics",
    tech: "React / FastAPI / Python",
    year: "2026",
    status: "Completed",
    description:
      "Real-time logistics platform developed for the 36-hour HackMTY 2026 Infosys challenge. It optimizes courier order acceptance and routing with React, TypeScript, Python, FastAPI, WebSockets, OpenStreetMap, NetworkX, OSMnx, and the Gemini API.",
    image: "/images/proyectos/courier.webp",
    link: "https://github.com/HugoAguayo2006/RouteBoost",
  },
  {
    id: 7,
    title: "WidKueski",
    category: "Chrome Extension",
    tech: "React / TypeScript / Plasmo",
    year: "2026",
    status: "Completed",
    description:
      "Plasmo-based Chrome extension that integrates Kueski Pay financing into e-commerce sites. Built with React, TypeScript, Plasmo, SerpApi, FastAPI, PostgreSQL, and SQLAlchemy.",
    image: "/images/proyectos/kuesky.webp",
    videoLink: "https://www.youtube.com/watch?v=ZAQd8vquHfw",
    repositoryLink: "https://github.com/HugoAguayo2006/widKueski",
  },
  {
    id: 8,
    title: "Netflix Simulation Program",
    category: "Software",
    tech: "C++ / OOP",
    year: "2025",
    status: "Completed",
    description:
      "C++ streaming-service simulation built with object-oriented programming principles, including inheritance, polymorphism, operator overloading, CSV-based ratings, and movie and series management.",
    image: "/images/proyectos/netflix.webp",
    link: "https://github.com/HugoAguayo2006/Netflix-Simulation-Program",
  },
  {
    id: 9,
    title: "Child Health App",
    category: "Health Tech",
    tech: "VBA / ActiveX",
    year: "2025",
    status: "Completed",
    description:
      "Application developed for Pasitos Education and Health using VBA macros and ActiveX controls to provide health recommendations based on children’s symptoms.",
    image: "/images/proyectos/pasitos.webp",
  },
  {
    id: 1,
    title: "SMART MIRROR",
    category: "Physical prototype",
    tech: "IoT",
    year: "2025",
    status: "Completed",
    description:
      "Smart mirror built with React, Node.js, OpenCV, Python, Raspberry Pi, MongoDB, MySQL, and more, featuring facial and voice recognition, IoT connectivity, and personalized information display. Winner of 1st Place at the Engineering Expo, Tec de Monterrey (Physical Prototype).",
    image: "/images/home/smart-mirror.webp",
    link: "https://github.com/danihdz11/Smart-Mirror",
  },
  {
    id: 2,
    title: "OMEGA App",
    category: "Fintech App",
    tech: "React Native",
    year: "2025",
    status: "Completed",
    description:
      "A React Native fintech app developed during HackMTY 2025, under Capital One’s challenge, designed to manage credit cards and optimize payment strategies using TypeScript and Supabase.",
    image: "/images/home/omega-cover.webp",
    link: "https://github.com/HugoAguayo2006/omega",
  },
  {
    id: 3,
    title: "Calculator",
    category: "Web Development",
    tech: "HTML / JavaScript",
    year: "2025",
    status: "Completed",
    description:
      "Calculator built with HTML, CSS, and JavaScript, focused on practicing DOM manipulation, arithmetic logic, and a clean responsive interface for quick calculations.",
    image: "/images/proyectos/calculadora.webp",
    link: "https://calculator-gamma-seven-60.vercel.app",
  },
  {
    id: 4,
    title: "Nintendo Switch Pokemon Console",
    category: "Game Simulation",
    tech: "React / Pokemon API",
    year: "2025",
    status: "Completed",
    description:
      "Nintendo Switch inspired console made with React that simulates a Pokemon game experience using the Pokemon API to display dynamic creatures and game-style interactions.",
    image: "/images/proyectos/pokemon.webp",
    link: "https://console-reto-game-brown.vercel.app",
  },
  {
    id: 5,
    title: "Chatify",
    category: "Full Stack App",
    tech: "React / PostgreSQL",
    year: "2025",
    status: "Completed",
    description:
      "Chat application built with React and PostgreSQL, designed to manage conversations through a full-stack architecture with persistent data and a modern web interface.",
    image: "/images/proyectos/chatify.jpeg",
    videoLink: "https://www.youtube.com/watch?v=boAvT8zibRI",
    repositoryLink: "https://github.com/HugoAguayo2006/chatify/tree/UI-develop",
  },
  {
    id: 19,
    title: "Magnetic Braking Simulation",
    category: "Scientific Simulation",
    tech: "MATLAB",
    year: "2025",
    status: "Completed",
    description:
      "MATLAB simulation of a solenoid's magnetic field and the braking of a moving magnet. Uses numerical field calculations and fourth-order Runge–Kutta integration to visualize the field and analyze the magnet's motion.",
    image: "/images/proyectos/frenos-magneticos.webp",
    imageAlt: "Solenoid magnetic field visualization from the MATLAB simulation",
    videoLink:
      "https://github.com/HugoAguayo2006/Proyecto_Frenos_Magneticos/blob/main/Entrega_final/caida_im%C3%A1n.mp4",
    repositoryLink: "https://github.com/HugoAguayo2006/Proyecto_Frenos_Magneticos",
  },
  {
    id: 21,
    title: "Airport Simulator",
    category: "Software",
    tech: "C++ / OOP",
    year: "2024",
    status: "Completed",
    description:
      "Turn-by-turn airport simulation in C++ for practicing object-oriented programming. It models airspace, landing and takeoff runways, changing weather, airplane movement and repairs, with occasional UFO sightings.",
    image: "/images/proyectos/airport-simulator.webp",
    imageAlt: "Airport with airplanes on the runways at dusk",
    repositoryLink: "https://github.com/HugoAguayo2006/airport_simulator",
  },
];

export default function Projects() {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredProjects = useMemo(() => {
    const normalize = (value) =>
      value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
    const query = normalize(search);
    return projects.filter((project) => {
      const matchesSearch = [
        project.title,
        project.description,
        project.category,
        project.tech,
      ].some(
        (value) =>
          normalize(t(value)).includes(query) ||
          normalize(t(value, { lng: "es" })).includes(query) ||
          normalize(value).includes(query),
      );

      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesTech =
        selectedTech === "All" || project.tech.includes(selectedTech);

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesTech && matchesStatus;
    });
  }, [search, selectedCategory, selectedTech, selectedStatus, t]);

  return (
    <section className="projects-page">
      <div className="projects-container">
        <div className="projects-top">
          <p className="projects-kicker">{t("EXPLORE MY WORK")}</p>

          <h1 className="projects-title">
            {" "}
            {t("Project")}{" "}
            <span className="projects-title-gradient">{t("Search")}</span>
          </h1>

          <p className="projects-subtitle">
            {" "}
            {t(
              "Browse my work through categories, technologies, and keywords. This section is designed to make exploring my projects easier, cleaner, and more interactive.",
            )}{" "}
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="projects-search-box">
            <span className="projects-search-icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="text"
              aria-label={t("Search projects")}
              placeholder={t(
                "Search by title, description, category or technology...",
              )}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="projects-filters">
            <select
              aria-label={t("Filter by category")}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">{t("All Categories")}</option>
              <option value="Web Development">{t("Web Development")}</option>
              <option value="Software">{t("Software")}</option>
              <option value="Physical prototype">
                {t("Physical prototype")}
              </option>
              <option value="Game Simulation">{t("Game Simulation")}</option>
              <option value="Full Stack App">{t("Full Stack App")}</option>
              <option value="AI / Logistics">{t("AI / Logistics")}</option>
              <option value="Chrome Extension">{t("Chrome Extension")}</option>
              <option value="Health Tech">{t("Health Tech")}</option>
              <option value="Fitness App">{t("Fitness App")}</option>
              <option value="Mobile App">{t("Mobile App")}</option>
              <option value="Scientific Simulation">
                {t("Scientific Simulation")}
              </option>
            </select>

            <select
              aria-label={t("Filter by technology")}
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
            >
              <option value="All">{t("All Technologies")}</option>
              <option value="C++">{t("C++")}</option>
              <option value="HTML">{t("HTML")}</option>
              <option value="React">{t("React")}</option>
              <option value="React Native">{t("React Native")}</option>
              <option value="JavaScript">{t("JavaScript")}</option>
              <option value="Python">{t("Python")}</option>
              <option value="IoT">{t("IoT")}</option>
              <option value="Pokemon API">{t("Pokemon API")}</option>
              <option value="PostgreSQL">{t("PostgreSQL")}</option>
              <option value="TypeScript">{t("TypeScript")}</option>
              <option value="FastAPI">{t("FastAPI")}</option>
              <option value="Plasmo">{t("Plasmo")}</option>
              <option value="VBA">{t("VBA")}</option>
              <option value="Web">{t("Web")}</option>
              <option value="SEO">{t("SEO")}</option>
              <option value="Next.js">{t("Next.js")}</option>
              <option value="Supabase">{t("Supabase")}</option>
              <option value="Gemini API">{t("Gemini API")}</option>
              <option value="Expo">{t("Expo")}</option>
              <option value="Node.js">{t("Node.js")}</option>
              <option value="MongoDB">{t("MongoDB")}</option>
              <option value="Unity">{t("Unity")}</option>
              <option value="C#">{t("C#")}</option>
              <option value="MATLAB">{t("MATLAB")}</option>
            </select>

            <select
              aria-label={t("Filter by status")}
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All">{t("All Status")}</option>
              <option value="Completed">{t("Completed")}</option>
              <option value="In Progress">{t("In Progress")}</option>
              <option value="Maintenance">{t("Maintenance")}</option>
            </select>

            <button
              type="button"
              className="projects-clear-btn"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSelectedTech("All");
                setSelectedStatus("All");
              }}
            >
              {" "}
              {t("Clear Filters")}{" "}
            </button>
          </div>
        </div>

        <div className="projects-results-bar" aria-live="polite">
          <p>{t("results", { count: filteredProjects.length })}</p>
        </div>

        <div className="projects-grid-1">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article className="project-card-1" key={project.id}>
                <div className="project-card-image-wrapper">
                  <img
                    src={project.image}
                    className={project.imageClassName}
                    alt={t(project.imageAlt || project.title)}
                    loading="lazy"
                  />
                  <div className="project-card-badges">
                    <span className="project-badge category-badge">
                      {t(project.category)}
                    </span>
                    <span className="project-badge status-badge">
                      {t(project.status)}
                    </span>
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-card-topline">
                    <span className="project-tech">{t(project.tech)}</span>
                    <span className="project-year">{project.year}</span>
                  </div>

                  <h2 className="project-title">{t(project.title)}</h2>

                  <p className="project-description">
                    {t(project.description)}
                  </p>

                  <div className="project-card-footer">
                    {project.link || project.videoLink || project.repositoryLink ? (
                      <div className="project-link-group">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn"
                          >
                            {t(project.linkLabel || "View Project")}
                          </a>
                        )}
                        {project.videoLink && (
                          <a
                            href={project.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`project-link-btn${project.link ? " project-link-btn-secondary" : ""}`}
                          >
                            {t("Video")}
                          </a>
                        )}
                        {project.repositoryLink && (
                          <a
                            href={project.repositoryLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`project-link-btn${project.link || project.videoLink ? " project-link-btn-secondary" : ""}`}
                          >
                            {t("Repository")}
                          </a>
                        )}
                      </div>
                    ) : (
                      <span
                        className="project-link-btn project-link-btn-disabled"
                        aria-disabled="true"
                      >
                        {" "}
                        {t("Private Academic Project")}{" "}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="projects-empty-state">
              <h3>{t("No projects found")}</h3>
              <p>
                {" "}
                {t(
                  "Try adjusting the filters or searching with different keywords.",
                )}{" "}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
