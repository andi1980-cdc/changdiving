import { bookingDateIssueFromRequest } from "./_booking-date.js";
import { bookingEquipmentIssue } from "./_equipment.js";

export async function onRequest({ request, env }) {
  if (!env.SNORKELING_BOOKING) {
    return Response.json(
      { code: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (request.method === "POST") {
    const dateIssue = await bookingDateIssueFromRequest(request.clone());
    if (dateIssue) {
      return Response.json(
        { code: "invalid", reason: dateIssue },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
    const issue = await bookingEquipmentIssue(request.clone());
    if (issue) {
      return Response.json(
        { code: "invalid", reason: issue },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
  }
  const endpoint = new URL("/api/snorkeling-booking", request.url);
  return env.SNORKELING_BOOKING.fetch(new Request(endpoint, request));
}
