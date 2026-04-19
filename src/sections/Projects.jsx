const projects = [
  {
    title: "CitiSolve",
    desc: "A full-stack civic complaint management system with citizen and admin roles. Citizens can raise complaints, track status, and admins can manage and resolve them.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://citi-solve-pi.vercel.app",
    github: "https://github.com/karishmamuskan4/Citi-solve",
    color: "from-purple-900/40 to-gray-900",
  },
  {
    title: "Clipin",
    desc: "A smart personal vault and bookmark manager. Save links, notes, and resources — organized and accessible anytime. Built with Google OAuth for secure access.",
    tags: ["React", "Node.js", "MongoDB", "Passport.js", "Google OAuth"],
    live: "#",
    github: "https://github.com/karishmamuskan4/clipin",
    color: "from-blue-900/40 to-gray-900",
  },
  {
    title: "OAuth Auth System",
    desc: "A production-ready authentication system using Google OAuth, Passport.js, JWT httpOnly cookies, and Axios interceptors for token refresh. Deployed on Vercel + Render.",
    tags: ["Passport.js", "JWT", "Google OAuth", "Express", "React"],
    live: "https://full-stack-o-auth-system.vercel.app",
    github: "https://github.com/karishmamuskan4/Full-Stack-OAuth-System",
    color: "from-green-900/40 to-gray-900",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-10 px-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-purple-400 text-sm uppercase tracking-widest mb-2">
          What I've built
        </p>
        <h2 className="text-4xl font-bold text-white mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`bg-gradient-to-b ${project.color} border border-gray-800 rounded-2xl p-6 flex flex-col justify-between gap-4`}
            >
              <div>
                <h3 className="text-white text-xl font-bold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    Live →
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm border border-gray-700 text-gray-300 hover:border-purple-500 hover:text-purple-400 px-4 py-2 rounded-lg transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
