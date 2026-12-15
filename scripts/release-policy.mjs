// Build-time SEO policy: fail closed unless Cloudflare is building main.
export const origin = 'https://chmoreira.dev';
export const canonical = origin + '/';
export const portrait = origin + '/images/profile/carlos.webp';
export const isProduction = (env = process.env) =>
  env.WORKERS_CI === '1' && env.WORKERS_CI_BRANCH === 'main';

export function releaseFiles(html, production) {
  const robotsTag = '<meta name="robots" content="noindex, nofollow">';
  if (!html.includes(robotsTag) || !html.includes('</head>')) {
    throw new Error('Expected evaluation robots tag and closing head in Angular output');
  }
  if (/rel="canonical"|property="og:url"/.test(html)) {
    throw new Error('Canonical and Open Graph URL must be generated only by release preparation');
  }
  const robots = 'User-agent: *\nDisallow:\n';
  const headers = [
    '/curriculo.pdf\n  X-Robots-Tag: noindex',
    'https://:version.:subdomain.workers.dev/*\n  X-Robots-Tag: noindex',
  ];
  if (!production) {
    return { html, robots, headers: '/*\n  X-Robots-Tag: noindex, nofollow\n', sitemap: null };
  }
  const metadata = [
    '<link rel="canonical" href="' + canonical + '">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta property="og:image" content="' + portrait + '">',
    '<meta property="og:image:type" content="image/webp">',
    '<meta property="og:image:alt" content="Retrato profissional de Carlos Henrique Moreira">',
    '<meta name="twitter:image" content="' + portrait + '">',
    '<meta name="twitter:image:alt" content="Retrato profissional de Carlos Henrique Moreira">',
  ].join('\n  ');
  return {
    html: html.replace(robotsTag, '<meta name="robots" content="index, follow">').replace('</head>', '  ' + metadata + '\n</head>'),
    robots: robots + 'Sitemap: ' + origin + '/sitemap.xml\n',
    headers: headers.join('\n\n') + '\n',
    sitemap: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + canonical + '</loc></url>\n</urlset>\n',
  };
}
