import SectionWrapper from "../SectionWrapper";

const SKILL_CATEGORIES = [
  {
    category: "MERN Stack",
    icon: "⚛️",
    skills: ["MongoDB", "Express.js", "React", "Node.js", "Next.js", "TypeScript"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    category: "ASP.NET Ecosystem",
    icon: "🟣",
    skills: ["ASP.NET Core", "C#", "Entity Framework", "Razor Pages", "Web API", "LINQ"],
    color: "from-violet-500 to-purple-500",
  },
  {
    category: "Databases",
    icon: "🗄️",
    skills: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase / Firestore", "Redis"],
    color: "from-emerald-500 to-green-500",
  },
  {
    category: "DevOps & Tools",
    icon: "🔧",
    skills: ["Git / GitHub", "Docker", "GitHub Actions", "Linux CLI", "CI/CD Pipelines"],
    color: "from-orange-500 to-amber-500",
  },
  {
    category: "Frontend & Design",
    icon: "🎨",
    skills: ["HTML5 / CSS3", "Tailwind CSS", "Responsive Design", "Figma", "UI/UX Principles"],
    color: "from-pink-500 to-rose-500",
  },
  {
    category: "Computer Engineering",
    icon: "🔌",
    skills: ["Digital Logic Design", "Computer Architecture", "Data Structures", "Algorithms", "OOP"],
    color: "from-sky-500 to-indigo-500",
  },
];

export default function Skills() {
  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      subtitle="Technologies and disciplines I work with on a daily basis."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((cat, i) => (
          <div
            key={cat.category}
            className="glass rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 group"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-lg shadow-sm`}
              >
                {cat.icon}
              </div>
              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                {cat.category}
              </h3>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-surface-alt text-muted border border-border-clr hover:border-primary hover:text-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
