import { describe, expect, it } from 'vitest';
import { ALL_PRODUCTS, isEarlyBirdActive } from './products';

describe('products catalog', () => {
  it('switches early-bird pricing off at the exact cutoff timestamp', () => {
    expect(isEarlyBirdActive(new Date('2026-12-28T12:00:00Z'))).toBe(true);
    expect(isEarlyBirdActive(new Date('2027-01-25T05:00:00Z'))).toBe(false);
  });

  it('contains all 8 products with valid Polar checkout links and clean punctuation', () => {
    expect(ALL_PRODUCTS).toHaveLength(8);

    const serialized = JSON.stringify(ALL_PRODUCTS);
    expect(serialized).not.toContain('\u2014');
    expect(serialized).not.toContain('\u2013');
    expect(serialized).not.toContain(' -- ');

    const urls = new Set(ALL_PRODUCTS.map((p) => p.checkoutUrl));
    expect(urls.size).toBe(8);
    for (const product of ALL_PRODUCTS) {
      expect(product.checkoutUrl.startsWith('https://buy.polar.sh/polar_cl_')).toBe(true);
    }
  });
});
