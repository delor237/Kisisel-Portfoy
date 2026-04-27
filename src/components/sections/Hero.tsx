export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <p className="text-primary font-semibold text-sm sm:text-base tracking-widest uppercase mb-4">
              Full-Stack MERN &amp; ASP.NET Developer
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Hi, I&apos;m{" "}
              <span className="gradient-text">
                Merlin De L&apos;Or
              </span>
              <br />
              Akenmoe
            </h1>
            <p className="text-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              I build performant, scalable web applications from concept to
              deployment. With hands-on experience across the MERN stack and
              ASP.NET ecosystem, I turn complex requirements into clean,
              maintainable code that solves real problems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                View My Work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border-clr bg-surface text-foreground font-semibold text-sm hover:border-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border-clr bg-surface text-foreground font-semibold text-sm hover:border-accent hover:-translate-y-0.5 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-primary to-accent p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full bg-surface-alt flex items-center justify-center overflow-hidden">
                  {/* Replace with your actual photo: <Image src="/photo.jpg" ... /> */}
                  <span className="text-6xl sm:text-7xl">👨‍💻</span>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 glass rounded-xl px-3 py-1.5 text-xs font-semibold text-primary shadow-lg">
                Open to Work
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden lg:flex justify-center mt-16">
          <a
            href="#projects"
            className="flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors"
          >
            <span className="text-xs tracking-wider uppercase">Scroll</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
