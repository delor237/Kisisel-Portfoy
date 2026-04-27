import SectionWrapper from "../SectionWrapper";

const COURSES = [
  "Database Management Systems",
  "Digital Logic Design",
  "Data Structures & Algorithms",
  "Computer Architecture",
  "Object-Oriented Programming",
  "Operating Systems",
  "Software Engineering",
  "Computer Networks",
];

export default function Education() {
  return (
    <SectionWrapper
      id="education"
      title="Education"
      subtitle="My academic foundation in Computer Engineering."
    >
      <div className="max-w-3xl mx-auto">
        <div className="glass rounded-2xl p-8 sm:p-10 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
          {/* University header */}
          <div className="flex flex-col sm:flex-row items-start gap-5 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
              🎓
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Bitlis Eren University (BEÜ)
              </h3>
              <p className="text-primary font-semibold mt-1">
                Bachelor of Science – Computer Engineering
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  2020 – 2025 (Expected)
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  GPA: 3.0+
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Bitlis, Türkiye
                </span>
              </div>
            </div>
          </div>

          {/* Highlighted Courses */}
          <div>
            <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Key Coursework
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COURSES.map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-alt border border-border-clr hover:border-primary transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
