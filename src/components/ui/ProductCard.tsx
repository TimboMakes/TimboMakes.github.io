import type { ProductItem } from '../../types/portfolio';

interface ProductCardProps {
  product: ProductItem;
  earlyBird: boolean;
  featured?: boolean;
  sizes?: string;
  onPreview?: (productId: string) => void;
}

const TIER_BADGE: Record<ProductItem['tier'], { label: string; className: string }> = {
  suite: {
    label: '5-in-1 Bundle · Save $66',
    className: 'bg-amber-400/20 text-amber-300 border-amber-400/45 font-bold',
  },
  studio: {
    label: 'Studio Product',
    className: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-semibold',
  },
  kit: {
    label: 'Workflow Kit',
    className: 'bg-violet-500/15 text-violet-300 border-violet-500/30 font-semibold',
  },
  'lead-magnet': {
    label: '$0 PWYW',
    className: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40 font-bold',
  },
};

export function ProductCard({
  product,
  earlyBird,
  featured = false,
  sizes = '(min-width: 768px) 50vw, 100vw',
  onPreview,
}: ProductCardProps) {
  const isFree = product.tier === 'lead-magnet';
  const badge = TIER_BADGE[product.tier];

  const cover = (
    <button
      type="button"
      onClick={() => onPreview?.(product.id)}
      aria-label={`Preview ${product.title} cover`}
      className="block relative w-full rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <img
        src={`${product.coverBase}-1280.webp`}
        srcSet={`${product.coverBase}-640.webp 640w, ${product.coverBase}-1280.webp 1280w`}
        sizes={sizes}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        alt={product.coverAlt}
        className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/85 border border-slate-700/80 text-[10px] font-semibold text-slate-200 opacity-90 group-hover:opacity-100 group-hover:border-amber-400/60 group-hover:text-amber-200 transition-colors"
      >
        Preview
      </span>
    </button>
  );

  const priceBlock = isFree ? (
    <div className="flex items-baseline gap-2">
      <span className="text-lg font-extrabold text-emerald-300">$0</span>
      <span className="text-xs font-medium text-slate-400">Pay What You Want</span>
    </div>
  ) : earlyBird ? (
    <div className="flex items-baseline gap-2">
      <span className="text-lg font-extrabold text-white">${product.earlyBirdPrice}</span>
      <s className="text-xs text-slate-400">
        <span className="sr-only">regular price </span>${product.regularPrice}
      </s>
      <span className="text-[11px] font-semibold text-amber-300">early-bird</span>
    </div>
  ) : (
    <div className="flex items-baseline gap-2">
      <span className="text-lg font-extrabold text-white">${product.regularPrice}</span>
    </div>
  );

  const cta = (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={product.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isFree ? `Get ${product.title} free on Polar` : `Buy ${product.title} on Polar`}
        className={`flex-1 min-w-[140px] text-center py-2 px-4 rounded-lg font-bold text-xs transition-colors ${
          isFree
            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
        }`}
      >
        {isFree ? 'Get it free' : 'Buy on Polar'}
      </a>
      {product.secondaryLink && (
        <a
          href={product.secondaryLink.href}
          target={product.secondaryLink.external ? '_blank' : undefined}
          rel={product.secondaryLink.external ? 'noopener noreferrer' : undefined}
          className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
        >
          {product.secondaryLink.label}
        </a>
      )}
    </div>
  );

  if (featured) {
    return (
      <article className="product-card glass-card rounded-2xl p-6 group border-amber-400/35">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>{cover}</div>
          <div className="flex flex-col justify-between gap-4">
            <div>
              <div className="mb-3">
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] border ${badge.className}`}>
                  {badge.label}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{product.title}</h3>
              <p className="text-amber-200/90 text-xs font-semibold uppercase tracking-wide mb-3">
                {product.tagline}
              </p>
              <p className="text-slate-300/90 text-sm leading-relaxed mb-3">
                {product.description}
              </p>
              {product.bullets && product.bullets.length > 0 && (
                <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                  {product.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3">
              {priceBlock}
              {cta}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="product-card glass-card rounded-2xl p-5 flex flex-col justify-between group">
      <div>
        <div className="mb-3">{cover}</div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] border ${badge.className}`}>
            {badge.label}
          </span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{product.title}</h3>
        <p className="text-slate-400 text-xs font-medium mb-2">{product.tagline}</p>
        <p className="text-slate-300/90 text-sm leading-relaxed mb-3">{product.description}</p>
        {product.note && (
          <p className="text-xs text-slate-400 leading-relaxed mb-3">{product.note}</p>
        )}
      </div>

      <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3">
        {priceBlock}
        {cta}
      </div>
    </article>
  );
}
