export async function serveBookingForm({ request, env }) {
  const asset = new URL("/snorkeling-booking-form", request.url);
  const response = await env.ASSETS.fetch(asset);
  const headers = new Headers(response.headers);
  headers.set(
    "Content-Security-Policy",
    [
      "default-src 'none'",
      "img-src data:",
      "style-src 'unsafe-inline'",
      "script-src 'unsafe-inline' https://challenges.cloudflare.com",
      "connect-src 'self' https://challenges.cloudflare.com",
      "frame-src https://challenges.cloudflare.com",
      "frame-ancestors 'self'",
      "form-action 'none'",
      "base-uri 'none'",
    ].join("; ")
  );
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("X-Robots-Tag", "noindex");
  headers.set("Cache-Control", "no-store");
  if (request.method === "HEAD") {
    return new Response(null, { status: response.status, headers });
  }
  return new Response(response.body, { status: response.status, headers });
}
