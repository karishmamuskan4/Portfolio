import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPassport,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiVercel,
  SiVite,
  SiNetlify,
  SiRender,
  SiGoogle,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { BiBrain } from "react-icons/bi";

const skills = [
  {
    category: "Frontend",
    color: "from-purple-500/20 to-purple-900/10 border-purple-500/30",
    badge: "text-purple-300",
    items: [
      { name: "React.js", icon: <SiReact color="#61DAFB" /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
      { name: "HTML5", icon: <SiHtml5 color="#E34F26" /> },
      { name: "CSS3", icon: <SiCss color="#1572B6" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#06B6D4" /> },
    ],
  },
  {
    category: "Backend",
    color: "from-blue-500/20 to-blue-900/10 border-blue-500/30",
    badge: "text-blue-300",
    items: [
      { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
      { name: "Express.js", icon: <SiExpress color="#ffffff" /> },
      { name: "REST APIs", icon: <TbApi color="#FF6B6B" /> },
      { name: "Passport.js", icon: <SiPassport color="#34E27A" /> },
      { name: "Google OAuth", icon: <SiGoogle color="#4285F4" /> },
    ],
  },
  {
    category: "Database",
    color: "from-green-500/20 to-green-900/10 border-green-500/30",
    badge: "text-green-300",
    items: [
      { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
      { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
    ],
  },
  {
    category: "GenAI",
    color: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30",
    badge: "text-yellow-300",
    items: [
      { name: "Prompt Engineering", icon: <BiBrain color="#FFD700" /> },
      { name: "LangChain", icon: <BiBrain color="#FFD700" /> },
      { name: "RAG", icon: <BiBrain color="#FFD700" /> },
      { name: "OpenAI API", icon: <BiBrain color="#FFD700" /> },
    ],
  },
  {
    category: "Tools & Deploy",
    color: "from-pink-500/20 to-pink-900/10 border-pink-500/30",
    badge: "text-pink-300",
    items: [
      { name: "Git", icon: <SiGit color="#F05032" /> },
      { name: "GitHub", icon: <SiGithub color="#ffffff" /> },
      { name: "Vercel", icon: <SiVercel color="#ffffff" /> },
      { name: "Netlify", icon: <SiNetlify color="#00C7B7" /> },
      { name: "Render", icon: <SiRender color="#46E3B7" /> },
      { name: "Vite", icon: <SiVite color="#646CFF" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-10 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <p className="text-purple-400 text-sm uppercase tracking-widest mb-2 animate-fadeUp">
          What I work with
        </p>
        <h2 className="text-4xl font-bold text-white mb-12 animate-fadeUp delay-100">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className={`bg-gradient-to-br ${group.color} border rounded-2xl p-6 animate-fadeUp`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <h3 className="text-white font-semibold mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-gray-950/50 border border-gray-700/50 ${group.badge}`}
                  >
                    <span className="text-sm">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
