/**
 * Cloudflare Pages middleware — one canonical host.
 *
 * Search Console showed Google indexing https://www.sofacleaninglondon.com/…
 * alongside the bare domain, and the project's *.pages.dev address serves a
 * full second copy of the site too. A canonical tag is only a hint; a 301 is
 * an instruction. So:
 *
 *   www.sofacleaninglondon.com/*      -> 301 https://sofacleaninglondon.com/*
 *   sofacleaninglondon.pages.dev/*    -> 301 https://sofacleaninglondon.com/*
 *   <hash>.sofacleaninglondon.pages.dev (preview deploys) -> served, but with
 *                                        X-Robots-Tag: noindex so a preview
 *                                        can never compete with the live site.
 *
 * Everything else passes straight through to the static files.
 * This file is JavaScript (not TypeScript) on purpose: Cloudflare builds the
 * functions/ directory itself and it must not depend on the Next.js build.
 */
const CANONICAL_HOST = 'sofacleaninglondon.com';
const REDIRECT_HOSTS = new Set(['www.sofacleaninglondon.com', 'sofacleaninglondon.pages.dev']);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  if (REDIRECT_HOSTS.has(host)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();

  if (host.endsWith('.pages.dev')) {
    const tagged = new Response(response.body, response);
    tagged.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return tagged;
  }

  return response;
}
