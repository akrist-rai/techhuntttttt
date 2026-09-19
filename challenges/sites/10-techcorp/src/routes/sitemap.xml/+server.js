export function GET({ url }) {
  const base = url.origin;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc></url>
  <url><loc>${base}/about</loc></url>
  <url><loc>${base}/services</loc></url>
  <url><loc>${base}/contact</loc></url>
  <url><loc>${base}/dev-panel</loc><changefreq>never</changefreq></url>
</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
