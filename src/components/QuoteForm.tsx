"use client";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { services } from "@/content/services";
import { site, whatsappLink } from "@/config/site";
import { validate, type Inquiry, type Errors } from "@/lib/validate";

type State = { kind: "idle" | "sending" } | { kind: "sent" | "demo"; message: string } | { kind: "error"; text: string };

export function QuoteForm({ service = "", heading = "Request a quote" }: { service?: string; heading?: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as Inquiry;
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) {
        setErrors(json.errors ?? {});
        throw new Error(json.message);
      }
      const chosen = services.find((s) => s.slug === data.service)?.name ?? "Home service";
      setState({ kind: json.delivered ? "sent" : "demo", message: `Quote request\nName: ${data.name}\nPhone: ${data.phone}\nService: ${chosen}\nArea: ${data.area}\n\n${data.details}` });
    } catch (err) {
      setState({ kind: "error", text: (err instanceof Error && err.message) || "The request did not go through. Check your connection and try again, or call us." });
    }
  }

  if (state.kind === "sent" || state.kind === "demo") {
    return (
      <div className="form-done" role="status">
        <h2>{state.kind === "sent" ? "Request sent" : "Details checked, not sent"}</h2>
        <p>
          {state.kind === "sent"
            ? `We will reply to the number you gave during working hours: ${site.hours.display}.`
            : "This demonstration site has no inbox connected, so nothing was delivered. You can pass the same details to WhatsApp."}
        </p>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-dark" href={whatsappLink(state.message)}>Open in WhatsApp</a>
          <button type="button" className="btn btn-line" onClick={() => setState({ kind: "idle" })}>Write another request</button>
        </div>
      </div>
    );
  }

  const field = (name: keyof Inquiry) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-e` : undefined,
  });
  const error = (name: keyof Inquiry) => errors[name] && <p className="field-error" id={`${id}-${name}-e`}>{errors[name]}</p>;

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <h2>{heading}</h2>
      <div className="field"><label htmlFor={`${id}-name`}>Your name</label><input {...field("name")} autoComplete="name" required maxLength={80} />{error("name")}</div>
      <div className="field"><label htmlFor={`${id}-phone`}>Phone number</label><input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+1 202 555 0100" required maxLength={20} />{error("phone")}</div>
      <div className="field">
        <label htmlFor={`${id}-service`}>Service</label>
        <select {...field("service")} defaultValue={service} required>
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          <option value="other">Something else</option>
        </select>
        {error("service")}
      </div>
      <div className="field"><label htmlFor={`${id}-area`}>Neighbourhood or postcode</label><input {...field("area")} placeholder="For example Northside" required maxLength={80} />{error("area")}</div>
      <div className="field full"><label htmlFor={`${id}-details`}>What is happening?</label><textarea {...field("details")} rows={4} required maxLength={1500} />{error("details")}</div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="full flex flex-wrap items-center justify-between gap-4">
        <p className="form-note">We use these details only to answer you. See the <Link href="/privacy-policy">privacy policy</Link>.</p>
        <button className="btn btn-dark" disabled={state.kind === "sending"} data-magnetic>{state.kind === "sending" ? "Sending…" : "Send request"}</button>
      </div>
      <p className="field-error full" role="alert">{state.kind === "error" ? state.text : ""}</p>
    </form>
  );
}
