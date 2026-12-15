import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChartStyle } from '../components/ui/chart';
import vercel from '../../vercel.json';

describe('frontend security protections', () => {
  it('configures the requested HTTP protections for every Vercel route', () => {
    expect(vercel.headers[0]?.source).toBe('/(.*)');
    expect(Object.fromEntries(vercel.headers[0]!.headers.map(h => [h.key, h.value]))).toEqual({
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    });
  });

  it('renders chart color variables without raw HTML interpretation', () => {
    const markup = renderToStaticMarkup(<ChartStyle id="safe-chart" config={{ series: { color: '#D4AF37' } }} />);
    expect(markup).toContain('--color-series: #D4AF37;');
    const hostile = renderToStaticMarkup(<ChartStyle id="safe-chart" config={{ series: { color: '</style><script>alert(1)</script>' } }} />);
    const document = new DOMParser().parseFromString(hostile, 'text/html');
    expect(document.querySelector('script')).toBeNull();
    expect(document.querySelectorAll('style')).toHaveLength(1);
  });
});
