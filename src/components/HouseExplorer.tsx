"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { servicePhoto } from "@/config/images";
import { services } from "@/content/services";
import { ServiceIcon } from "./icons";

export function HouseExplorer() {
  const [active, setActive] = useState(services[0].slug);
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
      <div className="explorer-stage">
        {services.map((s) => (
          <Image key={s.slug} src={servicePhoto[s.slug].src} alt={servicePhoto[s.slug].alt} fill sizes="(min-width: 900px) 58vw, 100vw" className={active === s.slug ? "on" : ""} aria-hidden={active !== s.slug} />
        ))}
      </div>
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
