export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between">
        <span className="text-amber-400 font-bold text-xl tracking-wide">RD</span>
        <ul className="flex gap-8 text-sm text-slate-400">
          <li>
            <a href="#home" className="hover:text-amber-400 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-amber-400 transition-colors">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-amber-400 transition-colors">
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-amber-400 transition-colors">
              Skills
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
