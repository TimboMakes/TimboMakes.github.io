interface WorkWithMeSectionProps {
  email: string | null;
  mailto: string;
}

export function WorkWithMeSection({ email, mailto }: WorkWithMeSectionProps) {
  return (
    <section id="work-with-me" className="mb-16 scroll-mt-24">
      <div className="rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-900/95 via-[#0f172a] to-slate-950/95 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-extrabold tracking-wide bg-sky-500/15 text-sky-300 border border-sky-400/35 mb-3">
            WORK WITH ME
          </span>
          <h2 className="text-2xl font-bold text-white mb-2">
            Need a messy Sheets or AppSheet setup turned into a real web app?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            I help small teams move off fragile spreadsheets into clean role-based portals, or build
            interactive 3D and rapid prototypes to test an idea before heavy engineering spend. Or
            grab the self-serve Wave 1 starter kits on Polar (with private GitHub repo invites) and
            Gumroad.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 md:w-64">
          <a
            href={mailto}
            className="text-center px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {email ? `Email ${email}` : 'Email TimboMakes'}
          </a>
          <a
            href="#starter-kits"
            className="text-center px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-xs sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            Browse Starter Kits
          </a>
        </div>
      </div>
    </section>
  );
}
