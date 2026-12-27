"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { ServiceIcon } from "./icons";

/** A cut-through of a house. Each service lights up the part of the home it looks after. */
function House({ active }: { active: string }) {
  const zone = (slug: string) => ({ className: `zone ${active === slug ? "on" : ""}` });
  return (
    <svg viewBox="0 0 600 640" className="house" role="img" aria-label="Cut-through drawing of a two-storey house showing where each service applies">
      <path className="ground" d="M0 590H600" />
      <g {...zone("waterproofing-seepage")}>
        <path className="fill" d="M60 150H540V182H60Z" />
        <path d="M60 182V150H540V182M60 150V126H84V150M516 150V126H540V150" />
        <path className="extra" d="M150 40l-12 34M230 20l-12 34M320 46l-12 34M410 18l-12 34M480 56l-12 34" />
      </g>
      <g {...zone("ac-servicing")}>
        <path className="fill" d="M76 182H296V366H76Z" />
        <rect x="112" y="208" width="132" height="42" rx="14" />
        <path d="M124 238H232" />
        <path className="extra" d="M136 264c-8 16 8 24 0 40M176 264c-8 16 8 24 0 40M216 264c-8 16 8 24 0 40" />
        <path d="M96 366V326H254V366M96 326v-22h56v22" />
      </g>
      <g {...zone("plumbing")}>
        <path className="fill" d="M304 182H524V366H304Z" />
        <rect x="400" y="74" width="96" height="70" rx="12" />
        <path d="M448 144V232H388M448 232V590" />
        <path d="M352 224H392L386 242H358Z" />
        <path className="extra" d="M362 256v26M376 262v30M390 256v22" />
        <path d="M322 320H420C420 348 402 360 382 360H360C340 360 322 348 322 320Z" />
      </g>
      <g {...zone("house-painting")}>
        <path className="fill" d="M76 382H250V574H76Z" />
        <path d="M112 420h66v24h-66zM178 432h14v34h-48v18M137 484h14v40h-14z" />
        <path d="M210 574l18-150 18 150M216 530h24M221 490h14" />
      </g>
      <g {...zone("electrician")}>
        <path className="fill" d="M258 382H388V574H258Z" />
        <rect x="292" y="412" width="62" height="78" rx="6" />
        <path d="M304 430v18M323 430v18M342 430v18M304 462v12M323 462v12M323 412V382M354 450h34" />
        <path className="extra" d="M326 508l-14 24h20l-14 26" />
      </g>
      <g {...zone("deep-cleaning")}>
        <path className="fill" d="M396 382H524V574H396Z" />
        <path d="M410 544v-36q0-14 14-14h72q14 0 14 14v36ZM424 544v14M496 544v14M410 524h100" />
        <path className="extra" d="M430 420c2 14 8 20 22 22-14 2-20 8-22 22-2-14-8-20-22-22 14-2 20-8 22-22ZM494 446v22M483 457h22" />
      </g>
      <path className="shell" d="M68 182V590M532 182V590M68 374H532M300 182V366M254 382V574M392 382V574M68 578H532" />
    </svg>
  );
}

export function HouseExplorer() {
  const [active, setActive] = useState(services[5].slug);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.slug!)),
      { rootMargin: "-55% 0px -35% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <div className="explorer">
      <div className="explorer-stage"><House active={active} /></div>
      <ol ref={list} className="explorer-list">
        {services.map((s) => (
          <li key={s.slug} data-slug={s.slug} className={active === s.slug ? "on" : ""} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.slug)} onFocus={() => setActive(s.slug)}>
            <Link href={`/services/${s.slug}`}>
              <ServiceIcon slug={s.slug} className="explorer-icon" />
              <span className="explorer-room">{s.room}</span>
              <h3>{s.name}</h3>
              <p>{s.teaser}</p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
