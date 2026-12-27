import Link from "next/link";

export function DemoNote({ className = "" }: { className?: string }) {
  return (
    <p className={`demo-note ${className}`}>
      Demonstration project with a fictional business. <Link href="/project">About this demo</Link>
    </p>
  );
}
