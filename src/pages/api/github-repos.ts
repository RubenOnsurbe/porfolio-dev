import type { APIRoute } from 'astro';

export const prerender = false;

const JSON_HEADERS = { 'Content-Type': 'application/json' };

// Caché en el CDN de Vercel: GitHub se consulta como mucho una vez por hora,
// da igual cuántos visitantes haya.
export const GET: APIRoute = async () => {
  try {
    const res = await fetch(
      'https://api.github.com/users/RubenOnsurbe/repos?sort=pushed&per_page=10',
      { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'rohdev-portfolio' } },
    );
    if (!res.ok) {
      return new Response('[]', { status: 502, headers: JSON_HEADERS });
    }
    const data = (await res.json()) as any[];
    const repos = data
      .filter((r) => !r.fork)
      .slice(0, 3)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description ?? null,
        pushed: r.pushed_at,
      }));
    return new Response(JSON.stringify(repos), {
      headers: {
        ...JSON_HEADERS,
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch {
    return new Response('[]', { status: 502, headers: JSON_HEADERS });
  }
};
