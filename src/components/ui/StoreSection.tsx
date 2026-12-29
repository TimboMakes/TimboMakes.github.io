import { STORE_PROMO, WAVE1_BUNDLE, WAVE1_PRODUCTS } from '../../data/portfolio';
import type { LightboxImage } from './ImageLightboxModal';

interface StoreSectionProps {
  onPreviewImage: (image: LightboxImage) => void;
}

export function StoreSection({ onPreviewImage }: StoreSectionProps) {
  return (
    <section id="starter-kits" className="deferred-section mb-16 scroll-mt-24">
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950">
            STORE
          </span>
          <h2 className="text-2xl font-bold text-white">Starter Kits &amp; Studio Apps</h2>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            Polar + Gumroad
          </span>
        </div>
        <p className="text-slate-400 text-sm max-w-3xl">
          Early-bird pricing ends {STORE_PROMO.deadline} (
          <code className="text-slate-300 font-mono text-xs">{STORE_PROMO.singleCode}</code> /{' '}
          <code className="text-slate-300 font-mono text-xs">{STORE_PROMO.bundleCode}</code>,
          auto-applied on Polar). Polar includes private GitHub repo invites; Gumroad has the same
          price and files.
        </p>
      </div>

      <article
        data-sku={WAVE1_BUNDLE.id}
        className="store-card glass-card rounded-2xl p-6 mb-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xs font-extrabold shrink-0 ${WAVE1_BUNDLE.monogramClassName}`}
              >
                {WAVE1_BUNDLE.monogram}
              </div>
              {WAVE1_BUNDLE.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-slate-800 text-slate-200 border-slate-700">
                  {WAVE1_BUNDLE.badge}
                </span>
              )}
              {WAVE1_BUNDLE.savingsBadge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-emerald-500/15 text-emerald-300 border-emerald-400/30">
                  {WAVE1_BUNDLE.savingsBadge}
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{WAVE1_BUNDLE.title}</h3>
            <p className="text-slate-300/90 text-sm leading-relaxed max-w-2xl">
              {WAVE1_BUNDLE.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0 md:w-56">
            <div className="flex items-baseline gap-2 md:justify-end">
              <span className="text-2xl font-extrabold text-white">
                {WAVE1_BUNDLE.earlyBirdPrice}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {WAVE1_BUNDLE.regularPrice}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={WAVE1_BUNDLE.polarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Buy on Polar
              </a>
              <a
                href={WAVE1_BUNDLE.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                Gumroad
              </a>
            </div>
          </div>
        </div>
      </article>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WAVE1_PRODUCTS.map((product) => (
          <article
            key={product.id}
            data-sku={product.id}
            className="store-card glass-card rounded-2xl p-5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xs font-extrabold shrink-0 ${product.monogramClassName}`}
                >
                  {product.monogram}
                </div>
                {product.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-800/90 text-slate-300 border border-slate-700">
                    {product.badge}
                  </span>
                )}
              </div>

              {product.imageSrc && (
                <button
                  type="button"
                  onClick={() =>
                    onPreviewImage({
                      src: product.imageSrc!,
                      fullSrc: product.imageSrc!.replace(/\.webp$/, '.png'),
                      alt: product.imageAlt ?? product.title,
                      title: product.title,
                      subtitle: product.badge,
                    })
                  }
                  aria-label={`Enlarge ${product.title} preview`}
                  className="block relative aspect-video w-full rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 mb-3.5 cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <img
                    src={product.imageSrc}
                    alt={product.imageAlt ?? product.title}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/85 border border-slate-700/70 text-[10px] font-medium text-slate-200 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                    Click to enlarge
                  </span>
                </button>
              )}

              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <h3 className="text-base font-bold text-white leading-snug">{product.title}</h3>
                <div className="shrink-0 text-right">
                  <span className="text-base font-extrabold text-amber-300">
                    {product.earlyBirdPrice}
                  </span>{' '}
                  <span className="text-xs text-slate-400 line-through">
                    {product.regularPrice}
                  </span>
                </div>
              </div>

              <p className="text-slate-300/90 text-xs leading-relaxed mb-3">{product.subtitle}</p>

              {product.privateRepoNote && (
                <p className="text-[11px] text-sky-300/90 mb-4 font-medium">
                  {product.privateRepoNote}
                </p>
              )}
            </div>

            <div className="pt-3.5 border-t border-slate-800/80 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={product.polarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  Polar
                </a>
                <a
                  href={product.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                >
                  Gumroad
                </a>
              </div>
              {product.demoUrl && (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-cyan-300 font-semibold text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  {product.demoLabel ?? 'Live Demo'}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
