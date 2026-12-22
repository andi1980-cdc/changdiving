import { buildMedicalEmail, medicalIssue } from "./_medical-self-check.js";

const JSON_HEADERS = { "Cache-Control": "no-store" };

function json(body, status = 200) {
  return Response.json(body, { status, headers: JSON_HEADERS });
}

async function siteKeyFromBooking(request, env) {
  if (!env.SNORKELING_BOOKING) return "";
  try {
    const endpoint = new URL("/api/snorkeling-booking", request.url);
    const response = await env.SNORKELING_BOOKING.fetch(
      new Request(endpoint, { method: "GET" })
    );
    if (!response.ok) return "";
    const data = await response.json();
    return typeof data.siteKey === "string" ? data.siteKey : "";
  } catch {
    return "";
  }
}

export async function onRequest({ request, env }) {
  if (request.method === "GET") {
    const siteKey = await siteKeyFromBooking(request, env);
    return json({
      code: siteKey ? "ready" : "unavailable",
      siteKey,
    });
  }

  if (request.method !== "POST") {
    return json({ code: "invalid" }, 405);
  }
  if (!env.SNORKELING_BOOKING) {
    return json({ code: "unavailable" }, 503);
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ code: "invalid", reason: "invalid" }, 400);
  }

  const issue = medicalIssue(input);
  if (issue) return json({ code: "invalid", reason: issue }, 400);
  if (typeof input.token !== "string" || input.token.length < 8) {
    return json({ code: "invalid", reason: "token" }, 400);
  }

  const mail = buildMedicalEmail(input);
  const endpoint = new URL("/api/medical-self-check", request.url);
  let response;
  try {
    response = await env.SNORKELING_BOOKING.fetch(
      new Request(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token: input.token,
          lang: input.lang,
          name: input.name,
          email: input.email,
          dob: input.dob,
          phone: input.phone || "",
          preferredDates: input.preferredDates || "",
          declared: true,
          answers: input.answers,
          website: "",
        }),
      })
    );
  } catch {
    return json({ code: "unavailable" }, 503);
  }

  let result = {};
  try {
    result = await response.json();
  } catch {
    result = {};
  }
  if (!response.ok || result.code !== "sent") {
    return json({ code: "unavailable" }, 503);
  }
  return json({ code: "sent" });
}
