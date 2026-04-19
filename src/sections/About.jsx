export default function About() {
  return (
    <section id="about" className="py-10 w-full bg-gray-950">
      <div className="w-full max-w-7xl mx-auto px-12 grid grid-cols-2 gap-16 items-center">
        <div className="animate-fadeUp">
          <p className="text-purple-400 text-sm uppercase tracking-widest mb-2">
            Who I am
          </p>
          <h2 className="text-5xl font-bold text-white mb-8">About Me</h2>
          <p className="text-gray-400 leading-relaxed mb-4 text-base">
            I'm a B.Com (Computer Applications) student at Government City
            College, Hyderabad — and a full-stack web development student at{" "}
            <span className="text-purple-300">
              The Barabari Collective Skilling Academy
            </span>
            .
          </p>
          <p className="text-gray-400 leading-relaxed mb-4 text-base">
            I build full-stack apps using the MERN stack — from civic platforms
            to smart bookmark managers. I'm now leveling up into{" "}
            <span className="text-purple-300">GenAI development</span> — working
            with LLMs, RAG pipelines, and LangChain.
          </p>
          <p className="text-gray-400 leading-relaxed text-base">
            I care about writing clean code, solving real problems, and shipping
            things that actually work.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 animate-fadeUp delay-200">
          {[
            { label: "Degree", value: "B.Com (CA)" },
            { label: "College", value: "Govt. City College" },
            { label: "Academy", value: "Barabari Collective" },
            { label: "Focus", value: "MERN + GenAI" },
            { label: "Location", value: "Hyderabad 📍" },
            { label: "Status", value: "Open to Work 🟢" },
          ].map((item) => (
            <div
              key={item.label}
              className="card-gradient rounded-xl p-5 transition"
            >
              <p className="text-purple-400 text-xs uppercase tracking-widest mb-1">
                {item.label}
              </p>
              <p className="text-white font-semibold text-base">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
