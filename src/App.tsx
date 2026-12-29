import { lazy, Suspense, useState } from 'react';
import { FEATURED_BUILDS, TOOLS_AND_PACKS } from './data/portfolio';
import type { FilterCategory } from './types/portfolio';
import type { LightboxImage } from './components/ui/ImageLightboxModal';
import { useObfuscatedEmail } from './hooks/useObfuscatedEmail';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { FilterBar } from './components/ui/FilterBar';
import { ProjectCard } from './components/ui/ProjectCard';
import { WorkWithMeSection } from './components/ui/WorkWithMeSection';
import { FreebiesSection } from './components/ui/FreebiesSection';
import { StoreSection } from './components/ui/StoreSection';
import { ArchiveSection } from './components/ui/ArchiveSection';
import { Footer } from './components/ui/Footer';

const LazyMediaKitModal = lazy(() =>
  import('./components/ui/MediaKitModal').then((module) => ({
    default: module.MediaKitModal,
  }))
);

const LazyImageLightboxModal = lazy(() =>
  import('./components/ui/ImageLightboxModal').then((module) => ({
    default: module.ImageLightboxModal,
  }))
);

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [mediaKitOpen, setMediaKitOpen] = useState(false);
  const [mediaKitIndex, setMediaKitIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const { email, mailto } = useObfuscatedEmail();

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
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-amber-400 focus:text-slate-950 focus:font-bold focus:text-xs"
      >
        Skip to content
      </a>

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
              {visibleFeatured.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="featured"
                  priority={index === 0 ? 'high' : index === 1 ? 'eager' : 'lazy'}
                  onPreviewImage={setLightboxImage}
                />
              ))}
            </div>
          </section>
        )}

        <WorkWithMeSection email={email} mailto={mailto} />
        <FreebiesSection />

        {visibleTools.length > 0 && (
          <section id="tools-and-packs" className="deferred-section mb-16 scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-950">
                  TOOLS
                </span>
                <h2 className="text-2xl font-bold text-white">Tools, packs &amp; workflows</h2>
              </div>
              <p className="text-slate-400 text-sm">
                The 3D viewer plugin, compressed prop packs, and automated pipelines that power my
                builds and live starter kits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleTools.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="tool"
                  onPreviewImage={setLightboxImage}
                />
              ))}
            </div>
          </section>
        )}

        <StoreSection onPreviewImage={setLightboxImage} />

        <ArchiveSection
          onOpenMediaKit={() => {
            setMediaKitIndex(0);
            setMediaKitOpen(true);
          }}
        />
      </main>

      <Footer email={email} mailto={mailto} />

      {mediaKitOpen && (
        <Suspense fallback={null}>
          <LazyMediaKitModal
            isOpen={mediaKitOpen}
            activeIndex={mediaKitIndex}
            onClose={() => setMediaKitOpen(false)}
            onChangeIndex={setMediaKitIndex}
          />
        </Suspense>
      )}

      {lightboxImage && (
        <Suspense fallback={null}>
          <LazyImageLightboxModal
            image={lightboxImage}
            onClose={() => setLightboxImage(null)}
          />
        </Suspense>
      )}
    </>
  );
}
