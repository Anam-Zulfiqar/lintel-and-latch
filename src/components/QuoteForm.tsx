"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { services } from "@/content/services";
import { validate, type Inquiry, type Errors } from "@/lib/validate";

export function QuoteForm({ service = "", heading = "Request a quote" }: { service?: string; heading?: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  /** Demonstration only: validates in the browser. Nothing is sent or stored. */
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as Inquiry;
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    else setDone(true);
  }

  if (done) {
    return (
      <div className="form-done" role="status">
        <h2>Demonstration complete</h2>
        <p>Your entries passed the checks. Nothing was sent or stored, and nobody will contact you.</p>
        <button type="button" className="btn btn-line" onClick={() => setDone(false)}>Try the form again</button>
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
      <p className="full"><strong>Demonstration form.</strong> Nothing is sent or stored. Please use made-up details.</p>
      <div className="field"><label htmlFor={`${id}-name`}>Your name</label><input {...field("name")} autoComplete="off" required maxLength={80} />{error("name")}</div>
      <div className="field"><label htmlFor={`${id}-phone`}>Phone number</label><input {...field("phone")} type="tel" inputMode="tel" autoComplete="off" required maxLength={20} />{error("phone")}</div>
      <div className="field">
        <label htmlFor={`${id}-service`}>Service</label>
        <select {...field("service")} defaultValue={service} required>
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          <option value="other">Something else</option>
        </select>
        {error("service")}
      </div>
      <div className="field"><label htmlFor={`${id}-area`}>Neighborhood or ZIP code</label><input {...field("area")} placeholder="For example Northside" required maxLength={80} />{error("area")}</div>
      <div className="field full"><label htmlFor={`${id}-details`}>What is happening?</label><textarea {...field("details")} rows={4} required maxLength={1500} />{error("details")}</div>
      <div className="full flex flex-wrap items-center justify-between gap-4">
        <p className="form-note">See the <Link href="/privacy-policy">privacy policy</Link>.</p>
        <button className="btn btn-dark" disabled={!ready} data-magnetic>Test the form</button>
      </div>
    </form>
  );
}
