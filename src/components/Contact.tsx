"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";

type Kind = "call" | "whatsapp";
const EVENT = "demo-contact";

/** A real link once a number is configured. Otherwise a button that explains the demonstration. */
export function ContactAction({ kind, message, children, ...rest }: { kind: Kind; message?: string; children: React.ReactNode } & { className?: string; "aria-label"?: string; "data-magnetic"?: boolean }) {
  const number = kind === "call" ? site.contact.phone : site.contact.whatsapp;
  if (number) {
    const href = kind === "call" ? `tel:${number}` : `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    return <a href={href} {...rest}>{children}</a>;
  }
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: kind }))} {...rest}>
      {children}
    </button>
  );
}

export function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<Kind>("call");

  useEffect(() => {
    const open = (e: Event) => {
      setKind((e as CustomEvent<Kind>).detail);
      ref.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  return (
    <dialog ref={ref} className="demo-dialog" aria-labelledby="demo-title">
      <h2 id="demo-title">This is a demonstration</h2>
      <p>
        On a client website this button would {kind === "call" ? "start a phone call" : "open a WhatsApp chat"}.
        Lintel &amp; Latch is fictional, so there is no number and nothing is sent.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <form method="dialog"><button className="btn btn-dark">Close</button></form>
        <Link className="link" href="/project" onClick={() => ref.current?.close()}>About this project</Link>
      </div>
    </dialog>
  );
}
