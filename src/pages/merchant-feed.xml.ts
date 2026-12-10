// Google Merchant Center product feed (free listings on the Shopping tab and Google Images). SEO, 2026-12-10.
// One item per poster: the unframed print in its cheapest size, which is what each product page opens on,
// so the feed price always matches the landing page. Shipping (free) and returns (14 days) are set in Merchant Center.
import { PRODUCTS } from '../data/products.js';
import { PRICES, SHOP, SALES_OPEN } from '../config';
import { T, productHref, collectionHref } from '../i18n';
import { seriesOf } from '../data/products.js';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Same product name as the page title (ProductPage.astro): "Signal Recursive Structure Poster".
const fullName = (p: any) => {
  const noun: string = (T.en.series as any)[p.style].seo.noun;
  if (p.sys) return `${p.name.en} - ${p.sys} Poster`;
  const nameWords = p.name.en.toLowerCase().split(/\s+/);
  const nounWords = noun.split(' ');
  return nameWords.every((w: string) => nounWords.some((n) => n.toLowerCase() === w))
    ? noun
    : `${p.name.en} ${nounWords.filter((n) => !nameWords.includes(n.toLowerCase())).join(' ')}`;
};

export const GET = ({ site }: { site: URL }) => {
  const abs = (x: string) => new URL(x, site).href;
  const [size, price] = (Object.entries(PRICES.print) as [string, number][]).sort((a, b) => a[1] - b[1])[0];
  const items = PRODUCTS.map((p: any) => {
    const series = seriesOf(p)!;
    const seriesName = (T.en.series as any)[p.style].seo.h1 ?? series.slug;
    const sizes = (p.sizes ?? Object.keys(PRICES.print)).map((x: string) => x.replace('x', ' x ')).join(', ');
    const frames = ', unframed or framed in black or natural wood';
    const desc = `${p.line.en} Fine art matte print (200 gsm), made to order in ${sizes} cm${frames}. Made with code by Filip Rastovic in Novi Sad. Free shipping worldwide.`;
    return `<item>
<g:id>RZ-${esc(p.slug)}</g:id>
<g:title>${esc(fullName(p))}</g:title>
<g:description>${esc(desc)}</g:description>
<g:link>${abs(productHref('en', p.slug))}</g:link>
<g:image_link>${abs(`/posters/${p.slug}-en-lg.webp`)}</g:image_link>
${['', '-2', '-3'].map((n) => `<g:additional_image_link>${abs(`/rooms/${p.slug}-en${n}.webp`)}</g:additional_image_link>`).join('\n')}
<g:price>${price.toFixed(2)} ${SHOP.currency}</g:price>
<g:availability>${SALES_OPEN ? 'in_stock' : 'out_of_stock'}</g:availability>
<g:condition>new</g:condition>
<g:brand>Rezonanca</g:brand>
<g:identifier_exists>no</g:identifier_exists>
<g:google_product_category>500044</g:google_product_category>
<g:product_type>Posters &gt; ${esc(seriesName)}</g:product_type>
<g:size>${size.replace('x', ' x ')} cm</g:size>
<g:material>Fine art matte paper</g:material>
<g:custom_label_0>${esc(series.slug)}</g:custom_label_0>
</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>Rezonanca</title>
<link>${abs(collectionHref('en'))}</link>
<description>Posters made with code by Filip Rastovic</description>
${items.join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
