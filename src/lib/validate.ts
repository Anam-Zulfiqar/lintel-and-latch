export type Inquiry = { name: string; phone: string; service: string; area: string; details: string; company?: string };
export type Errors = Partial<Record<keyof Inquiry, string>>;

/** Shared by the browser form and the API route. */
export function validate(d: Partial<Inquiry>): Errors {
  const e: Errors = {};
  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const phone = text(d.phone).replace(/[\s().-]/g, "");
  if (text(d.name).length < 2 || text(d.name).length > 80) e.name = "Enter your name.";
  if (!/^\+?\d{7,15}$/.test(phone)) e.phone = "Enter a phone number with 7 to 15 digits, including the country code if abroad.";
  if (!text(d.service)) e.service = "Choose a service.";
  if (text(d.area).length < 2 || text(d.area).length > 80) e.area = "Enter your neighbourhood or postcode.";
  if (text(d.details).length < 10) e.details = "Describe the job in at least 10 characters.";
  else if (text(d.details).length > 1500) e.details = "Keep the description under 1,500 characters.";
  return e;
}
