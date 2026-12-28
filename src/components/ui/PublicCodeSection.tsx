import { PUBLIC_CODE_SAMPLES } from '../../data/portfolio';

export function PublicCodeSection() {
  return (
    <section id="public-code" aria-labelledby="public-code-heading" className="mb-16 scroll-mt-24">
      <div className="mb-5">
        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-slate-800 text-slate-200 border border-slate-700">
            OPEN
          </span>
          <h2 id="public-code-heading" className="text-2xl font-bold text-white">
            Public code samples
          </h2>
        </div>
        <p className="text-slate-400 text-sm">Live, public repos you can read end to end.</p>
      </div>

      <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 divide-y divide-slate-800/80 overflow-hidden">
        {PUBLIC_CODE_SAMPLES.map((sample) => (
          <div
            key={sample.id}
            className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-900/50 transition-colors"
          >
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white">{sample.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{sample.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={sample.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-semibold transition-colors"
              >
                Live
              </a>
              <a
                href={sample.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-semibold transition-colors"
              >
                Code
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-400 leading-relaxed">
        Phase 2: public MIT <code className="text-slate-300">*-core</code> repos (barebones CLI and
        scanner versions of the Studio Products) are coming so you can read the core logic before
        you buy.
      </p>
    </section>
  );
}
