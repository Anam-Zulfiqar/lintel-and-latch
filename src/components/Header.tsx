"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { ContactAction } from "./Contact";
import { Mark } from "./icons";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const rest = [document.getElementById("main"), document.querySelector("footer"), document.querySelector(".dock")];
    rest.forEach((el) => el?.toggleAttribute("inert", open));
    if (open) panel.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? ("page" as const) : undefined);

  return (
    <>
      <header className={`header ${solid ? "is-solid" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <Mark className="h-9 w-9" />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="navlink" aria-current={current(n.href)}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ContactAction kind="call" className="iconbtn" aria-label="Call"><Phone size={18} /></ContactAction>
          <Link href="/contact#quote" className="btn btn-accent hidden sm:inline-flex" data-magnetic>Request a quote</Link>
          <button ref={toggle} type="button" className="iconbtn lg:!hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </header>
      <div id="menu" ref={panel} className={`menu ${open ? "is-open" : ""}`} inert={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
            <Link key={n.href} href={n.href} style={{ "--i": i } as React.CSSProperties} aria-current={n.href === path ? "page" : undefined} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <p>Demonstration project.<br /><Link href="/project" onClick={() => setOpen(false)}>About this demo</Link></p>
      </div>
    </>
  );
}
