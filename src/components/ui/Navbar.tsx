import { GITHUB_PROFILE_URL } from '../../data/portfolio';

interface NavbarProps {
  mailto: string;
}

export function Navbar({ mailto }: NavbarProps) {
  return (
    <nav
      className="w-full border-b border-slate-800/80 bg-[#090c14]/95 sticky top-0 z-20"
      aria-label="Primary"
    >
      <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded-lg"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center font-extrabold text-slate-950 shadow-lg">
            TM
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-100 group-hover:text-amber-300 transition-colors">
            TimboMakes
          </span>
        </a>

        <div className="no-scrollbar flex items-center gap-3 sm:gap-4 text-sm font-medium overflow-x-auto">
          <a
            href="#featured-builds"
            className="text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Featured
          </a>
          <a
            href="#work-with-me"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Work with me
          </a>
          <a
            href="#free-resources"
            className="text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 rounded"
          >
            Free
          </a>
          <a
            href="#tools-and-packs"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Tools
          </a>
          <a
            href="#starter-kits"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Starter Kits
          </a>
          <a
            href="#early-experiments"
            className="hidden sm:inline text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Archive
          </a>
          <a
            href={mailto}
            className="hidden md:inline text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
          >
            Contact
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
