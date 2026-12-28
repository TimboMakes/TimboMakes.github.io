import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { WHAT_I_DO_PILLARS } from './data/portfolio';
import { ALL_PRODUCTS } from './data/products';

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

  it('renders 4 featured builds and 2 tools and packs with no duplicates', () => {
    const { container } = render(<App />);

    const featuredCards = container.querySelectorAll('#featured-builds .project-card');
    const toolCards = container.querySelectorAll('#tools-and-packs .project-card');
    expect(featuredCards).toHaveLength(4);
    expect(toolCards).toHaveLength(2);
  });

  it('filters cards accurately via the filter bar', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Web Apps' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(3);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'Tools & Packs' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(0);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: '3D & Games' }));
    expect(container.querySelectorAll('#featured-builds .project-card')).toHaveLength(2);
    expect(container.querySelectorAll('#tools-and-packs .project-card')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(container.querySelectorAll('.project-card')).toHaveLength(6);
  });

  it('keeps all 8 commercial product cards visible regardless of filter and links every Polar checkout', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    expect(container.querySelectorAll('#commercial-tools .product-card')).toHaveLength(8);
    await user.click(screen.getByRole('button', { name: 'Web Apps' }));
    expect(container.querySelectorAll('#commercial-tools .product-card')).toHaveLength(8);

    const polarLinks = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[href^="https://buy.polar.sh/"]')
    ).map((a) => a.href);
    const expectedUrls = new Set(ALL_PRODUCTS.map((p) => p.checkoutUrl));
    expect(new Set(polarLinks)).toEqual(expectedUrls);
    expect(expectedUrls.size).toBe(8);
  });

  it('lists all 5 public code sample repos in #public-code', () => {
    const { container } = render(<App />);
    const section = container.querySelector('#public-code');
    expect(section).not.toBeNull();

    const expectedRepos = [
      'https://github.com/TimboMakes/dragon-trap-v3',
      'https://github.com/TimboMakes/kaizen-garden-v2',
      'https://github.com/TimboMakes/inventory-portal-demo',
      'https://github.com/TimboMakes/bethlehem-wing-tracker-v2',
      'https://github.com/TimboMakes/low-poly-props-pack',
    ];
    for (const url of expectedRepos) {
      expect(section?.querySelector(`a[href="${url}"]`)).not.toBeNull();
    }
  });

  it('hydrates obfuscated email links after mount', async () => {
    render(<App />);
    const expectedMailto = `mailto:${['TimboMakes', 'proton.me'].join('@')}`;

    await waitFor(() => {
      const emailLink = screen.getByRole('link', { name: /Email TimboMakes@proton\.me/i });
      expect(emailLink).toHaveAttribute('href', expectedMailto);
    });
  });

  it('opens the product cover lightbox on image click and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Preview Brand Kit Studio cover' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelector('img')).toHaveAttribute(
      'src',
      './assets/products/brand-kit-studio-1280.webp'
    );
    expect(screen.getByRole('link', { name: 'Open Full Cover' })).toHaveAttribute(
      'href',
      './assets/products/brand-kit-studio-1280.webp'
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Buy Brand Kit Studio on Polar' })).toHaveAttribute(
      'href',
      'https://buy.polar.sh/polar_cl_xxj7jJVEdllcb4QnsiCYJZPpFZuCXYRdHEX6X4fQpWd'
    );
  });

  it('opens the media kit modal and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText(/Early experiments & build log/i));
    await user.click(screen.getByRole('button', { name: /Open Gallery/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('YouTube Thumbnail & Hero Graphic')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
