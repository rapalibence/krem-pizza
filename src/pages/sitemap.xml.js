const PAGES = ['/', '/etlap/', '/ebedajanlat/', '/hazhozszallitas/', '/galeria/', '/kapcsolat/', '/privacy-policy/', '/sutik-cookie-k-hasznalatanak-szabalyzata/', '/honlapuzemelteto/'];
export function GET({ site }) {
  const base = (site?.href || 'https://krempizza.hu/').replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
