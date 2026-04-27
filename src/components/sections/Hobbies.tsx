import SectionWrapper from "../SectionWrapper";

const HOBBIES = [
  {
    emoji: "♟️",
    title: "Chess",
    description:
      "I enjoy strategic thinking through chess—it sharpens my problem-solving instincts and patience, skills I carry directly into debugging and system design.",
  },
  {
    emoji: "📚",
    title: "Reading & Self-Learning",
    description:
      "From technical books on system design to philosophy, I'm always reading something. Continuous learning keeps me ahead of the curve in a fast-moving industry.",
  },
  {
    emoji: "🏋️",
    title: "Fitness & Calisthenics",
    description:
      "Discipline in the gym translates to discipline in code. Regular workouts keep my mind sharp and my energy levels high during long coding sessions.",
  },
  {
    emoji: "🎮",
    title: "Game Development Exploration",
    description:
      "I tinker with game engines and small prototypes in my spare time. It's a creative outlet that also reinforces core CS concepts like physics simulations and state machines.",
  },
  {
    emoji: "✈️",
    title: "Traveling & Cultural Exploration",
    description:
      "Experiencing different cultures broadens my perspective and inspires creative approaches to design and user experience in the products I build.",
  },
];

export default function Hobbies() {
  return (
    <SectionWrapper
      id="hobbies"
      title="Hobbies"
      subtitle="What I do when I'm not writing code."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {HOBBIES.map((hobby, i) => (
          <div
            key={hobby.title}
            className={`glass rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 ${
              i >= 3 ? "sm:col-span-1 lg:col-span-1" : ""
            }`}
          >
            <span className="text-3xl mb-3 block">{hobby.emoji}</span>
            <h3 className="font-bold text-foreground mb-2">{hobby.title}</h3>
            <p className="text-muted text-sm leading-relaxed">
              {hobby.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
