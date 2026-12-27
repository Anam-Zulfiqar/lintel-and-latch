"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/config/site";

const promises = [
  { quote: "You see the price in writing before any work begins.", name: "Quotes", area: "What is included, what is not, and what could change it." },
  { quote: "If we find something new, we stop and ask.", name: "Changes", area: "Extra work needs your approval first." },
  { quote: "We tell you what we think is wrong, and how sure we are.", name: "Diagnosis", area: "Some faults only show once a wall or unit is opened." },
  { quote: "If it is not a job we should do, we say so.", name: "Limits", area: "Structural and specialist work goes to the right professional." },
];

/** Shows genuine testimonials from config when present, otherwise the service commitments. */
export function Commitments() {
  const real = site.testimonials.length > 0;
  const items = real ? site.testimonials : promises;
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + items.length) % items.length);

  return (
    <section className="commit" aria-roledescription="carousel" aria-labelledby="commit-h">
      <div className="wrap">
        <h2 id="commit-h" className="commit-title">{real ? "What customers say" : "What you can expect from us"}</h2>
        <div className="slides" aria-live="polite">
          {items.map((t, n) => (
            <figure key={t.quote} className={n === i ? "on" : ""} inert={n !== i}>
              {real ? <blockquote>{t.quote}</blockquote> : <p className="quote">{t.quote}</p>}
              <figcaption><strong>{t.name}</strong> <span>{t.area}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="slide-nav">
          <button type="button" className="iconbtn" onClick={() => go(i - 1)} aria-label="Previous"><ChevronLeft size={20} /></button>
          <span>{i + 1} of {items.length}</span>
          <button type="button" className="iconbtn" onClick={() => go(i + 1)} aria-label="Next"><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
