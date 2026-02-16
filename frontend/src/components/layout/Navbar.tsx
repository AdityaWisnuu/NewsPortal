import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-border-dark bg-background-light dark:bg-background-dark relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Nav Links (Left) */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="#"
              className="text-sm font-medium tracking-wide text-slate-500 hover:text-primary transition-colors dark:text-slate-400"
            >
              WORLD
            </Link>
            <Link
              href="#"
              className="text-sm font-medium tracking-wide text-slate-500 hover:text-primary transition-colors dark:text-slate-400"
            >
              TECH
            </Link>
            <Link
              href="#"
              className="text-sm font-medium tracking-wide text-slate-500 hover:text-primary transition-colors dark:text-slate-400"
            >
              CULTURE
            </Link>
          </nav>

          {/* Logo (Center) */}
          <div className="flex-shrink-0 flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="/"
              className="font-serif text-2xl tracking-widest font-bold text-slate-900 dark:text-white uppercase"
            >
              News<span className="text-primary">-</span>Noir
            </Link>
          </div>

          {/* Icons (Right) */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button className="p-2 text-slate-400 hover:text-primary transition-colors md:hidden">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div className="hidden md:flex items-center space-x-2 text-xs font-mono text-primary/70 border border-primary/30 px-3 py-1 rounded">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span>LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
