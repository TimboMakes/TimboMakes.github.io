import { WAVE1_FREEBIES } from '../../data/portfolio';

export function FreebiesSection() {
  return (
    <section id="free-resources" className="mb-16 scroll-mt-24">
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
            FREE
          </span>
          <h2 className="text-2xl font-bold text-white">Free starter downloads</h2>
        </div>
        <p className="text-slate-400 text-sm">
          Two free ($0 PWYW) packs to test the workflow before buying anything.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WAVE1_FREEBIES.map((freebie) => (
          <article
            key={freebie.id}
            data-sku={freebie.id}
            className="store-card glass-card rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  {freebie.badge}
                </span>
                <span className="text-xs font-bold text-slate-200">{freebie.earlyBirdPrice}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{freebie.title}</h3>
              <p className="text-xs text-slate-300/90 leading-relaxed mb-2">{freebie.subtitle}</p>
              <p className="text-[11px] text-slate-400">{freebie.highlights.join(' | ')}</p>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
              <a
                href={freebie.polarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 font-semibold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Get on Polar
              </a>
              <a
                href={freebie.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                Gumroad
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
