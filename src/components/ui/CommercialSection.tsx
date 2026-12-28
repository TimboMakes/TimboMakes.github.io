import {
  ALL_ACCESS_SUITE,
  LEAD_MAGNETS,
  STUDIO_PRODUCTS,
  WORKFLOW_KIT,
  isEarlyBirdActive,
} from '../../data/products';
import { ProductCard } from './ProductCard';

interface CommercialSectionProps {
  onPreviewProduct: (productId: string) => void;
}

export function CommercialSection({ onPreviewProduct }: CommercialSectionProps) {
  const earlyBird = isEarlyBirdActive();

  return (
    <section
      id="commercial-tools"
      aria-labelledby="commercial-tools-heading"
      className="mb-16 scroll-mt-24"
    >
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950">
            SHOP
          </span>
          <h2 id="commercial-tools-heading" className="text-2xl font-bold text-white">
            Commercial Tools &amp; Workflow
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-3xl leading-relaxed">
          The studio apps and workflow I use on the builds above, sold on Polar. Everything runs
          locally with zero paid API calls, and buying on Polar adds a private GitHub repo invite
          for v1.x updates. Click any cover to preview it larger.
        </p>
        {earlyBird && (
          <p className="text-amber-300/95 text-xs font-medium mt-2">
            Early-bird pricing ends Jan 25, 2027. The discount is applied at checkout.
          </p>
        )}
      </div>

      <div className="mb-10">
        <ProductCard
          product={ALL_ACCESS_SUITE}
          earlyBird={earlyBird}
          featured
          sizes="(min-width: 768px) 50vw, 100vw"
          onPreview={onPreviewProduct}
        />
      </div>

      <div className="mb-10">
        <h3 className="text-lg font-bold text-white mb-4">Studio Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDIO_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              earlyBird={earlyBird}
              sizes="(min-width: 768px) 50vw, 100vw"
              onPreview={onPreviewProduct}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-4">Workflow Kit and free entry points</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard
            product={WORKFLOW_KIT}
            earlyBird={earlyBird}
            sizes="(min-width: 768px) 33vw, 100vw"
            onPreview={onPreviewProduct}
          />
          {LEAD_MAGNETS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              earlyBird={earlyBird}
              sizes="(min-width: 768px) 33vw, 100vw"
              onPreview={onPreviewProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
