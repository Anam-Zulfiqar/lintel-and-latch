"use client";
import { useEffect, useState } from "react";

let hasLoaded = false;

/** A curtain lifts on client-side navigation, but never on first load (that would delay content). */
export default function Template({ children }: { children: React.ReactNode }) {
  const [curtain] = useState(() => hasLoaded);
  useEffect(() => { hasLoaded = true; }, []);
  return (
    <>
      {curtain && <div className="curtain" aria-hidden="true" />}
      {children}
    </>
  );
}
