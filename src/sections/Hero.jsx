export default function Hero() {
  return (
    <section className="h-screen w-full flex items-center bg-gray-950 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-10 left-20 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl"></div>

      <div className="w-full px-20 grid grid-cols-2 gap-25 items-center">
        {/* Left - Text */}
        <div className="animate-fadeUp">
          <p className="text-purple-400 font-medium mb-3 tracking-widest text-base uppercase">
            Hey there, I'm
          </p>
          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            {" "}
            Karishma
            <br />
            <span className="gradient-text">Muskan</span>
          </h1>
          <p className="text-gray-400 text-xl mb-10 leading-relaxed max-w-lg">
            A full-stack developer building real-world MERN apps with a growing
            edge in GenAI. Currently crafting{" "}
            <span className="text-purple-300 font-medium">Clipin</span> — a
            smart personal vault for the web.
          </p>
          <div className="flex gap-5">
            <a
              href="#projects"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border-2 border-purple-500/50 text-purple-400 hover:bg-purple-600/20 px-8 py-4 rounded-xl font-semibold text-lg transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right - Code Card */}
        <div className="animate-float card-gradient rounded-2xl p-8 font-mono text-base animate-fadeUp delay-300">
          <div className="flex gap-2 mb-6">
            <span className="w-4 h-4 rounded-full bg-red-500"></span>
            <span className="w-4 h-4 rounded-full bg-yellow-500"></span>
            <span className="w-4 h-4 rounded-full bg-green-500"></span>
          </div>
          <p className="text-gray-500 mb-1">// about me</p>
          <p className="text-purple-400 text-lg">
            const <span className="text-white">developer</span> = {"{"}
          </p>
          <p className="text-gray-300 pl-6 text-lg">
            name: <span className="text-green-400">"Karishma Muskan"</span>,
          </p>
          <p className="text-gray-300 pl-6 text-lg">
            stack:{" "}
            <span className="text-yellow-400">
              ["MERN", "GenAI", "REST APIs"]
            </span>
            ,
          </p>
          <p className="text-gray-300 pl-6 text-lg">
            learning: <span className="text-green-400">"LangChain + RAG"</span>,
          </p>
          <p className="text-gray-300 pl-6 text-lg">
            status:{" "}
            <span className="text-green-400">"open to opportunities"</span>
          </p>
          <p className="text-purple-400 text-lg">{"}"}</p>
        </div>
      </div>
    </section>
  );
}
