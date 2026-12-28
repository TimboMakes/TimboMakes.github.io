import { useState } from 'react';
import { FEATURED_BUILDS, MEDIA_KIT_ITEMS, TOOLS_AND_PACKS } from './data/portfolio';
import { ALL_PRODUCTS } from './data/products';
import type { FilterCategory, MediaKitItem } from './types/portfolio';
import { useObfuscatedEmail } from './hooks/useObfuscatedEmail';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { FilterBar } from './components/ui/FilterBar';
import { ProjectCard } from './components/ui/ProjectCard';
import { PublicCodeSection } from './components/ui/PublicCodeSection';
import { CommercialSection } from './components/ui/CommercialSection';
import { ArchiveSection } from './components/ui/ArchiveSection';
import { MediaKitModal } from './components/ui/MediaKitModal';
import { Footer } from './components/ui/Footer';

const PRODUCT_COVER_ITEMS: MediaKitItem[] = ALL_PRODUCTS.map((product) => ({
  title: product.title,
  meta: `${product.tagline} (1280x720 preview)`,
  src: `${product.coverBase}-1280.webp`,
}));

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [lightboxMode, setLightboxMode] = useState<'media-kit' | 'products' | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { email, mailto } = useObfuscatedEmail();

  const handlePreviewProduct = (productId: string) => {
    const index = ALL_PRODUCTS.findIndex((p) => p.id === productId);
    setLightboxIndex(index >= 0 ? index : 0);
    setLightboxMode('products');
  };

  const matchesFilter = (categories: string[]) =>
    activeFilter === 'all' || categories.includes(activeFilter);

  const visibleFeatured = FEATURED_BUILDS.filter((project) =>
    matchesFilter(project.categories)
  );
  const visibleTools = TOOLS_AND_PACKS.filter((project) =>
    matchesFilter(project.categories)
  );

  return (
    <>
      <Navbar mailto={mailto} />
      <Hero email={email} mailto={mailto} />

      <main id="projects" className="max-w-5xl mx-auto px-5 pb-20 w-full flex-1">
        <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />

        {visibleFeatured.length > 0 && (
          <section id="featured-builds" className="mb-16 scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950">
                  FEATURED
                </span>
                <h2 className="text-2xl font-bold text-white">Featured builds</h2>
              </div>
              <p className="text-slate-400 text-sm">
                Four live builds covering business portals, 3D game development, local web apps,
                and habit tools.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleFeatured.map((project) => (
                <ProjectCard key={project.id} project={project} variant="featured" />
              ))}
            </div>
          </section>
        )}

        <PublicCodeSection />

        <CommercialSection onPreviewProduct={handlePreviewProduct} />

        {visibleTools.length > 0 && (
          <section id="tools-and-packs" className="mb-16 scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-950">
                  TOOLS
                </span>
                <h2 className="text-2xl font-bold text-white">3D packs &amp; pipelines</h2>
              </div>
              <p className="text-slate-400 text-sm">
                Compressed prop packs and the headless Blender pipeline behind my builds, viewable
                in the live 3D inspector.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleTools.map((project) => (
                <ProjectCard key={project.id} project={project} variant="tool" />
              ))}
            </div>
          </section>
        )}

        <ArchiveSection
          onOpenMediaKit={() => {
            setLightboxIndex(0);
            setLightboxMode('media-kit');
          }}
        />
      </main>

      <Footer email={email} mailto={mailto} />

      <MediaKitModal
        isOpen={lightboxMode !== null}
        activeIndex={lightboxIndex}
        items={lightboxMode === 'products' ? PRODUCT_COVER_ITEMS : MEDIA_KIT_ITEMS}
        actionLabel={lightboxMode === 'products' ? 'Open Full Cover' : 'Open Full PNG'}
        closeLabel={lightboxMode === 'products' ? 'Close cover preview' : 'Close media kit viewer'}
        onClose={() => setLightboxMode(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
