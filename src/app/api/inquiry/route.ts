import { NextResponse } from "next/server";
import { validate, type Inquiry } from "@/lib/validate";

const reply = (body: object, status = 200) => NextResponse.json(body, { status });

/**
 * Validates an enquiry and forwards it to INQUIRY_WEBHOOK_URL.
 * Without that variable nothing is stored or sent, and the form says so.
 */
export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) return reply({ message: "Send the request as JSON." }, 415);
  const raw = await req.text();
  if (raw.length > 5000) return reply({ message: "That request is too long." }, 413);
  let data: Partial<Inquiry>;
  try {
    data = JSON.parse(raw) ?? {};
  } catch {
    return reply({ message: "The request could not be read." }, 400);
  }
  if (data.company) return reply({ delivered: false }); // honeypot
  const errors = validate(data);
  if (Object.keys(errors).length) return reply({ message: "Check the highlighted fields.", errors }, 422);

  const hook = process.env.INQUIRY_WEBHOOK_URL;
  if (!hook) return reply({ delivered: false });

  const { name, phone, service, area, details } = data as Inquiry;
  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, service, area, details, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return reply({ message: "We could not deliver your request. Please call or message us instead." }, 502);
  }
  return reply({ delivered: true });
}
