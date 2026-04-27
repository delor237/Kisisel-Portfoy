import SectionWrapper from "../SectionWrapper";

const EXPERIENCES = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-Employed",
    period: "2023 – Present",
    description:
      "Delivered end-to-end web solutions for small businesses and startups, handling everything from requirements gathering to deployment. Specialized in building custom dashboards, e-commerce flows, and REST APIs using the MERN stack.",
    highlights: [
      "Built and deployed 4+ client projects with production traffic",
      "Implemented CI/CD pipelines for automated testing and deployment",
      "Managed cloud infrastructure and domain configuration",
    ],
    icon: "💼",
  },
  {
    role: "Hackathon Participant & Winner",
    org: "Various Competitions",
    period: "2023 – 2024",
    description:
      "Competed in multiple hackathons, building functional prototypes under tight deadlines. Developed the Logistics Route Optimizer, which tackled real-time delivery scheduling and won recognition for its practical impact.",
    highlights: [
      "Built a real-time logistics optimizer predicting delivery delays",
      "Collaborated in cross-functional teams under 24-48 hour sprints",
      "Pitched technical solutions to panels of industry judges",
    ],
    icon: "🏆",
  },
  {
    role: "Academic Lab Assistant",
    org: "Bitlis Eren University – Computer Engineering Dept.",
    period: "2022 – 2023",
    description:
      "Assisted professors and peers in digital logic and database labs, helping debug circuits, write SQL queries, and explain fundamental CS concepts to fellow students.",
    highlights: [
      "Guided 50+ students through lab exercises in Database Management",
      "Helped maintain lab equipment and prepared experiment setups",
      "Created supplementary tutorial notes for complex topics",
    ],
    icon: "🔬",
  },
];

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      subtitle="Where I've applied my skills in the real world."
    >
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 hidden sm:block" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.role}
              className={`relative flex flex-col lg:flex-row items-start gap-6 ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background -translate-x-1/2 mt-6 hidden sm:block z-10" />

              {/* Spacer for alternating layout */}
              <div className="flex-1 hidden lg:block" />

              {/* Card */}
              <div className="flex-1 glass rounded-2xl p-6 sm:p-8 ml-10 sm:ml-12 lg:ml-0 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{exp.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {exp.org}
                    </p>
                    <p className="text-xs text-muted mt-1">{exp.period}</p>
                  </div>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  {exp.description}
                </p>
                <ul className="space-y-2">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="text-primary mt-0.5">▹</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
