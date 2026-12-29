import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import {
  WAVE1_BUNDLE,
  WAVE1_FREEBIES,
  WAVE1_PRODUCTS,
  WHAT_I_DO_PILLARS,
} from './data/portfolio';

describe('TimboMakes portfolio', () => {
  it('renders hero identity, role badge, and all 4 What I do pillars', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm TimboMakes.");
    expect(
      screen.getAllByText('Creative Technologist & Rapid Prototyping').length
    ).toBeGreaterThan(0);

    for (const pillar of WHAT_I_DO_PILLARS) {
      expect(screen.getByText(pillar.label)).toBeInTheDocument();
    }

    expect(
      screen.getByText(/Graphic Design, IST and Business Administration, e-commerce, and Live Media/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Penn State World Campus/i)).not.toBeInTheDocument();
  });

  it('renders 4 featured builds and 4 tools and packs with no duplicates', () => {
    const { container } = render(<App />);

    const featuredCards = container.querySelectorAll('#featured-builds .project-card');
    const toolCards = container.querySelectorAll('#tools-and-packs .project-card');
    expect(featuredCards).toHaveLength(4);
    expect(toolCards).toHaveLength(4);
  });

  it('orders Featured -> Work With Me -> Free Downloads -> Tools -> Starter Kits', () => {
    const { container } = render(<App />);
    const sections = Array.from(container.querySelectorAll('main > section')).map((el) => el.id);

    expect(sections).toEqual([
      'featured-builds',
      'work-with-me',
      'free-resources',
      'tools-and-packs',
      'starter-kits',
      'early-experiments',
    ]);
  });

  it('renders all 9 live Wave 1 SKUs across Free Downloads and Starter Kits with Polar + Gumroad links', () => {
    const { container } = render(<App />);

    expect(container.querySelectorAll('#free-resources .store-card')).toHaveLength(2);
    expect(container.querySelectorAll('#starter-kits .store-card')).toHaveLength(7);

    expect(screen.getAllByText('EARLYBIRD10').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('EARLYBIRD30').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Jan 25, 2027/i).length).toBeGreaterThanOrEqual(1);

    const allSkus = [WAVE1_BUNDLE, ...WAVE1_PRODUCTS, ...WAVE1_FREEBIES];
    for (const sku of allSkus) {
      const card = container.querySelector(`[data-sku="${sku.id}"]`);
      expect(card).toBeInTheDocument();
      expect(card?.querySelector(`a[href="${sku.polarUrl}"]`)).toBeInTheDocument();
      expect(card?.querySelector(`a[href="${sku.gumroadUrl}"]`)).toBeInTheDocument();
    }

    const overlayImg = screen.getByAltText(
      /Human-Dev Token Overlay IDE status bar OBS overlay preview/i
    );
    expect(overlayImg).toHaveAttribute('src', './assets/media-kit/human-dev-overlay-preview.webp');
    expect(overlayImg).toHaveAttribute('loading', 'lazy');
    expect(overlayImg).toHaveAttribute('decoding', 'async');
  });

  it('opens an enlarged preview lightbox when clicking a card screenshot and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: /Enlarge CoreSync Logistics - Inventory & Client Portal preview/i,
      })
    );

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Full PNG/i })).toHaveAttribute(
      'href',
      './assets/media-kit/coresync-portal-preview.png'
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('filters cards accurately via the filter bar', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Web Apps' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(3);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'Tools & Packs' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(0);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(4);

    await user.click(screen.getByRole('button', { name: '3D & Games' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(2);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(3);

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(container.querySelectorAll('.project-card')).toHaveLength(8);
  });

  it('hydrates obfuscated email links after mount', async () => {
    render(<App />);
    const expectedMailto = `mailto:${['TimboMakes', 'proton.me'].join('@')}`;

    await waitFor(() => {
      const emailLinks = screen.getAllByRole('link', { name: /Email TimboMakes@proton\.me/i });
      expect(emailLinks.length).toBeGreaterThanOrEqual(1);
      for (const link of emailLinks) {
        expect(link).toHaveAttribute('href', expectedMailto);
      }
    });
  });

  it('lazy-loads the media kit modal and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText(/Early experiments & build log/i));
    await user.click(screen.getByRole('button', { name: /Open Gallery/i }));

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('YouTube Thumbnail & Hero Graphic')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
