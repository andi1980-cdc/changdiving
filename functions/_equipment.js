const BCD_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
const WETSUIT_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
const FIN_SIZES = Array.from({ length: 13 }, (_, i) => String(34 + i));

function yes(value) {
  return value === "Yes" || value === true;
}

function sizeOf(value) {
  return typeof value === "string" ? value.trim() : "";
}

function rentalSelected(flag, size) {
  return yes(flag) || !!sizeOf(size);
}

export function equipmentIssue(person) {
  if (!person || typeof person !== "object") return "equipment";
  const snorkel = person.productKey === "snorkeling" || person.snorkel === true;
  const own = yes(person.ownEquipment);
  const bcd = sizeOf(person.bcd);
  const wetsuit = sizeOf(person.wetsuitShirt);
  const fins = sizeOf(person.finShoe);
  const bcdOn = !snorkel && rentalSelected(person.bcdNeed, bcd);
  const wetsuitOn = rentalSelected(person.wetsuitNeed, wetsuit);
  const finsOn = rentalSelected(person.finsNeed, fins);
  const maskOn = !snorkel && yes(person.mask);
  const regulatorOn = !snorkel && yes(person.regulator);

  if (
    snorkel &&
    (bcd || yes(person.bcdNeed) || yes(person.mask) || yes(person.regulator))
  ) {
    return "equipment";
  }

  if (own) {
    if (bcdOn || wetsuitOn || finsOn || maskOn || regulatorOn)
      return "equipment";
    return "";
  }

  if (!bcdOn && !wetsuitOn && !finsOn && !maskOn && !regulatorOn)
    return "equipment";
  if (bcdOn && !BCD_SIZES.includes(bcd)) return "size";
  if (wetsuitOn && !WETSUIT_SIZES.includes(wetsuit)) return "size";
  if (finsOn && !FIN_SIZES.includes(fins)) return "size";
  return "";
}

export async function bookingEquipmentIssue(request) {
  const type = request.headers.get("Content-Type") || "";
  if (!/^multipart\/form-data;/i.test(type)) return "";
  try {
    const form = await request.formData();
    const raw = form.get("booking");
    if (typeof raw !== "string" || !raw) return "";
    const booking = JSON.parse(raw);
    if (!booking || !Array.isArray(booking.people) || !booking.people.length)
      return "";
    for (const person of booking.people) {
      const issue = equipmentIssue(person);
      if (issue) return issue;
    }
    return "";
  } catch {
    return "";
  }
}
