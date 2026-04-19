export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-purple-900/30">
      <div className="w-full max-w-7xl mx-auto px-12 py-5 flex justify-between items-center">
        <span className="font-bold text-2xl gradient-text">
          Karishma Muskan.
        </span>
        <div className="flex gap-8 text-base text-gray-400">
          <a href="#about" className="hover:text-purple-400 transition">
            About
          </a>
          <a href="#skills" className="hover:text-purple-400 transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-purple-400 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-purple-400 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
