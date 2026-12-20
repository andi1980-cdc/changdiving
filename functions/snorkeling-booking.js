import { serveBookingForm } from "./_booking-form.js";

export async function onRequest(context) {
  return serveBookingForm(context);
}
