import { SiGmail, SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-10 w-full bg-gray-950 relative overflow-hidden"
    >
      <div className="absolute top-10 left-32 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-32 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-7xl mx-auto px-12 text-center relative z-10">
        <p className="text-purple-400 text-sm uppercase tracking-widest mb-3">
          Let's connect
        </p>
        <h2 className="text-5xl font-bold text-white mb-5">Contact Me</h2>
        <p className="text-gray-400 mb-16 text-lg max-w-xl mx-auto leading-relaxed">
          I'm open to internships, collabs, or just a good tech conversation.
          Hit me up!
        </p>

        <div className="grid grid-cols-3 gap-6 mb-16">
          <a
            href="mailto:karishmamuskan248@gmail.com"
            className="rounded-2xl p-8 flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2 border border-purple-500/40 hover:border-purple-500"
            style={{
              background:
                "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(236,72,153,0.08))",
            }}
          >
            <SiGmail size={26} color="#EA4335" />
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">
                Email
              </p>
              <p className="text-white font-semibold text-sm">
                karishmamuskan248@gmail.com
              </p>
            </div>
          </a>

          <a
            href="https://github.com/karishmamuskan4"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl p-8 flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2 border border-blue-500/40 hover:border-blue-500"
            style={{
              background:
                "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.08))",
            }}
          >
            <SiGithub size={26} color="#ffffff" />
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">
                GitHub
              </p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/karishma-muskan-41411a224/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl p-8 flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2 border border-green-500/40 hover:border-green-500"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(20,184,166,0.08))",
            }}
          >
            <FaLinkedinIn size={26} color="#0A66C2" />
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">
                LinkedIn
              </p>
            </div>
          </a>
        </div>

        <div className="border-t border-gray-800 pt-2">
          <p className="text-gray-600 text-sm">
            Designed & Built by{" "}
            <span className="text-purple-400">Karishma Muskan</span> · React +
            Tailwind CSS · Deployed on Vercel
          </p>
        </div>
      </div>
    </section>
  );
}
