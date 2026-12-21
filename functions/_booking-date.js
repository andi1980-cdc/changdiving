const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const bangkokDateFormatter = new Intl.DateTimeFormat("en", {
  timeZone: "Asia/Bangkok",
  calendar: "gregory",
  numberingSystem: "latn",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayInBangkok(now = new Date()) {
  const parts = Object.fromEntries(
    bangkokDateFormatter
      .formatToParts(now)
      .map(({ type, value }) => [type, value])
  );
  return parts.year + "-" + parts.month + "-" + parts.day;
}

export function addCalendarDays(ymd, days) {
  const year = Number(ymd.slice(0, 4));
  const month = Number(ymd.slice(5, 7));
  const day = Number(ymd.slice(8, 10));
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  const nextYear = utc.getUTCFullYear();
  const nextMonth = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const nextDay = String(utc.getUTCDate()).padStart(2, "0");
  return nextYear + "-" + nextMonth + "-" + nextDay;
}

export function minBookingDateInBangkok(now = new Date()) {
  return addCalendarDays(todayInBangkok(now), 2);
}

function isRealCalendarDate(ymd) {
  if (!DATE_RE.test(ymd)) return false;
  const year = Number(ymd.slice(0, 4));
  const month = Number(ymd.slice(5, 7));
  const day = Number(ymd.slice(8, 10));
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

export function bookingDateIssue(startDate, now = new Date()) {
  if (typeof startDate !== "string" || !isRealCalendarDate(startDate)) {
    return "date";
  }
  if (startDate < minBookingDateInBangkok(now)) return "date";
  return "";
}

export async function bookingDateIssueFromRequest(request, now = new Date()) {
  const type = request.headers.get("Content-Type") || "";
  if (!/^multipart\/form-data;/i.test(type)) return "";
  try {
    const form = await request.formData();
    const raw = form.get("booking");
    if (typeof raw !== "string" || !raw) return "";
    const booking = JSON.parse(raw);
    if (!booking || typeof booking !== "object") return "";
    return bookingDateIssue(booking.startDate, now);
  } catch {
    return "";
  }
}
