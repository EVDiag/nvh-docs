/**
 * Files in this repository that are not part of the website: the build scripts,
 * the notes and the form test. Pages publishes the whole repository, so these
 * addresses are listed in _routes.json and answered here with the not-found
 * page. /api/* passes through to its own function.
 */
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) return next();
  const page = await env.ASSETS.fetch(new URL('/404', url));
  return new Response(page.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
