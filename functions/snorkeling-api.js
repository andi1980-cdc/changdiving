export async function onRequest({ request, env }) {
  if (!env.SNORKELING_BOOKING) {
    return Response.json({ code: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  const endpoint = new URL("/api/snorkeling-booking", request.url);
  return env.SNORKELING_BOOKING.fetch(new Request(endpoint, request));
}
