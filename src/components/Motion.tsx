"use client";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Page-wide scroll and pointer effects, driven by data attributes. Content is visible without it. */
export function Motion() {
  const path = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          // aria-label is only valid on elements such as headings
          aria: el.tagName.startsWith("H") ? "auto" : "none",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (s) =>
            gsap.from(s.lines, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" });
        if (img && !img.hasAttribute("data-parallax")) tl.from(img, { scale: 1.25, duration: 1.6, ease: "power3.out" }, 0);
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const n = { v: 0 };
        gsap.to(n, { v: to, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onStart: () => { el.textContent = "0"; }, onUpdate: () => { el.textContent = String(Math.round(n.v)); } });
      });

      const footer = document.querySelector("[data-footer]");
      if (footer) gsap.from(footer, { yPercent: -18, ease: "none", scrollTrigger: { trigger: footer.parentElement, start: "top bottom", end: "top 35%", scrub: true } });
    });

    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const off: (() => void)[] = [];
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
        const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.22);
          y((e.clientY - r.top - r.height / 2) * 0.35);
        };
        const leave = () => { x(0); y(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      return () => off.forEach((f) => f());
    });
  }, { dependencies: [path], revertOnUpdate: true });

  return null;
}
