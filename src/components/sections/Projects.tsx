import SectionWrapper from "../SectionWrapper";

const PROJECTS = [
  {
    title: "delor notlar",
    pitch:
      "A real-time collaborative note-taking application that lets you capture, organize, and sync your thoughts instantly across devices. Built to solve the problem of note fragmentation across multiple platforms.",
    stack: ["Firebase", "Tailwind CSS", "JavaScript", "Firestore Realtime DB"],
    problem:
      "Existing note apps were either bloated or lacked real-time sync. delor notlar provides a minimal, blazing-fast interface with live updates powered by Firebase, so your notes are always in sync without manual refreshes.",
    github: "https://github.com/delor237/delor-notlar",
    live: "#",
    color: "from-orange-500 to-amber-500",
    icon: "📝",
  },
  {
    title: "Theatro",
    pitch:
      "A 3-tier architecture theatre reservation and management system that handles seat selection, booking confirmations, and administrative dashboards for venue managers. Uses the singular ApplicationUser entity in Entity Framework.",
    stack: ["ASP.NET Core", "SQL Server", "Entity Framework", "C#", "Razor Pages"],
    problem:
      "Theatre venues lacked a unified digital system for seat management and reservations. Theatro provides a layered architecture (Presentation → Business Logic → Data Access) ensuring scalability, with ApplicationUser handling authentication and role-based access control.",
    github: "https://github.com/delor237/Theatro",
    live: "#",
    color: "from-red-500 to-pink-500",
    icon: "🎭",
  },
  {
    title: "Logistics Route Optimizer",
    pitch:
      "A hackathon-winning logistics intelligence platform that predicts delivery delays and dynamically reorders stops in real-time, minimizing fuel costs and missed time windows.",
    stack: ["React", "Node.js", "Socket.io", "Python", "Leaflet", "Machine Learning"],
    problem:
      "Traditional routing treats deliveries as static waypoints. This optimizer ingests live traffic, weather, and historical delay data to predict which stops will experience delays—then automatically resequences the route to keep the fleet on schedule.",
    github: "https://github.com/delor237/logistics-optimizer",
    live: "#",
    color: "from-emerald-500 to-teal-500",
    icon: "🚚",
  },
];

export default function Projects() {
  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="Real-world applications I've designed, built, and shipped."
    >
      <div className="grid gap-8">
        {PROJECTS.map((project, i) => (
          <article
            key={project.title}
            className="glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="flex flex-col lg:flex-row">
              {/* Color accent */}
              <div
                className={`lg:w-48 flex-shrink-0 bg-gradient-to-br ${project.color} flex items-center justify-center p-8 lg:p-0`}
              >
                <span className="text-5xl lg:text-6xl drop-shadow-lg">
                  {project.icon}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm sm:text-base leading-relaxed mb-4">
                  {project.pitch}
                </p>

                {/* Problem Solved */}
                <div className="bg-surface-alt rounded-xl p-4 mb-5 border-l-4 border-primary">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                    Problem Solved
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Source Code
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
