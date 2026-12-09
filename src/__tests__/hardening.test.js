import React from 'react';
import { render } from '@testing-library/react';
import RenderLarge from '../components/large';
import RenderSmall from '../components/small';
import XComponent from '../components/x';
import FacebookComponent from '../components/facebook';
import LinkedInComponent from '../components/linkedIn';
import RenderStarsForRating from '../components/products/starsForRatings';
import RenderPrice from '../components/products/price';
import { applyUpdatedProperty } from '../util/applyUpdatedProperty';

const base = () => ({
  site_name: 'Example',
  title: 'Example title',
  description: 'desc',
  url: 'https://example.com/',
  image: 'https://example.com/og.png',
});

describe('applyUpdatedProperty', () => {
  it('returns a new object and leaves the original alone', () => {
    const results = base();
    const out = applyUpdatedProperty(results, { key: 'title', value: 'New' });
    expect(out.title).toBe('New');
    expect(results.title).toBe('Example title');
    expect(out).not.toBe(results);
  });

  it('runs URL fields through safeUrl', () => {
    expect(applyUpdatedProperty(base(), { key: 'url', value: 'javascript:alert(1)' }).url).toBeUndefined();
    expect(applyUpdatedProperty(base(), { key: 'image', value: 'data:image/svg+xml,<svg/>' }).image).toBeUndefined();
    expect(applyUpdatedProperty(base(), { key: 'image', value: 'https://cdn.example.com/a.png' }).image).toBe('https://cdn.example.com/a.png');
  });

  it('ignores keys outside the allowlist and non-string text', () => {
    const results = base();
    expect(applyUpdatedProperty(results, { key: '__proto__', value: { polluted: true } })).toBe(results);
    expect(applyUpdatedProperty(results, { key: 'products', value: [{ name: 'x' }] })).toBe(results);
    expect(applyUpdatedProperty(results, { key: 'title', value: { toString: () => 'x' } })).toBe(results);
    expect({}.polluted).toBeUndefined();
  });

  it('passes through missing input', () => {
    const results = base();
    expect(applyUpdatedProperty(results, null)).toBe(results);
    expect(applyUpdatedProperty(null, { key: 'title', value: 'x' })).toBe(null);
  });
});

describe('newResults overrides in cards', () => {
  const cards = [
    ['large', (p) => <RenderLarge {...p} />],
    ['small', (p) => <RenderSmall {...p} />],
    ['x', (p) => <XComponent {...p} />],
    ['facebook', (p) => <FacebookComponent {...p} />],
    ['linkedin', (p) => <LinkedInComponent {...p} />],
  ];

  it.each(cards)('%s card never renders a javascript: link from newResults', (name, Card) => {
    const resultsToUse = base();
    const { container } = render(Card({ resultsToUse, updatedProperty: { key: 'url', value: 'javascript:alert(1)' } }));
    for (const a of container.querySelectorAll('a')) {
      expect(a.getAttribute('href') || '').not.toMatch(/^javascript:/i);
    }
    expect(resultsToUse.url).toBe('https://example.com/');
  });

  it.each(cards)('%s card shows an allowed override', (name, Card) => {
    const { container } = render(Card({ resultsToUse: base(), updatedProperty: { key: 'title', value: 'Overridden' } }));
    expect(container.textContent).toContain('Overridden');
  });
});

describe('referrer policy on preview images', () => {
  const cards = [
    ['large', <RenderLarge resultsToUse={base()} />],
    ['small', <RenderSmall resultsToUse={base()} />],
    ['x', <XComponent resultsToUse={base()} />],
    ['facebook', <FacebookComponent resultsToUse={base()} />],
    ['linkedin', <LinkedInComponent resultsToUse={base()} />],
  ];

  it.each(cards)('%s card loads the image through an <img> with no-referrer', (name, el) => {
    const { container } = render(el);
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('src')).toBe('https://example.com/og.png');
    expect(img.getAttribute('referrerpolicy')).toBe('no-referrer');
    expect(container.innerHTML).not.toMatch(/url\(/);
  });

  it('product card image has no-referrer', () => {
    const resultsToUse = { ...base(), products: [{ name: 'Widget', images: ['https://example.com/a.png', 'https://example.com/b.png'] }] };
    const { container } = render(<RenderLarge resultsToUse={resultsToUse} />);
    expect(container.querySelector('img').getAttribute('referrerpolicy')).toBe('no-referrer');
  });
});

describe('starsForRatings', () => {
  it('reads the rating prop and shows the review count', () => {
    const { container } = render(<RenderStarsForRating rating={{ bestRating: 5, ratingValue: 4, reviewCount: 12 }} />);
    expect(container.textContent).toContain('12 reviews');
    expect(container.textContent).not.toContain('undefined');
    expect(container.querySelectorAll('i')).toHaveLength(5);
    expect(container.querySelectorAll('i.coloredStar')).toHaveLength(4);
  });

  it('clamps a huge bestRating to 5 stars', () => {
    const { container } = render(<RenderStarsForRating rating={{ bestRating: 1e9, ratingValue: 3 }} />);
    expect(container.querySelectorAll('i')).toHaveLength(5);
  });

  it('omits the review count when it is not a number', () => {
    const { container } = render(<RenderStarsForRating rating={{ bestRating: 5, ratingValue: 3, reviewCount: 'lots' }} />);
    expect(container.textContent).not.toContain('reviews');
  });
});

describe('price', () => {
  const site = { site_name: 'Shop' };

  it('shows a numeric price with a known currency symbol', () => {
    const { container } = render(<RenderPrice offer={{ price: '19.99', currency: 'USD' }} resultsToUse={site} />);
    expect(container.querySelector('.priceText').textContent).toMatch(/19\.99$/);
  });

  it('does not show a non-numeric price', () => {
    const { container } = render(<RenderPrice offer={{ price: '<b>free</b>', currency: 'USD' }} resultsToUse={site} />);
    expect(container.querySelector('.priceText')).toBeNull();
  });

  it('does not look up inherited properties as currencies', () => {
    const { container } = render(<RenderPrice offer={{ price: 5, currency: 'constructor' }} resultsToUse={site} />);
    expect(container.querySelector('.priceText').textContent).toBe('5');
  });

  it('renders nothing for a missing offer', () => {
    const { container } = render(<RenderPrice offer={null} resultsToUse={site} />);
    expect(container.innerHTML).toBe('');
  });
});
