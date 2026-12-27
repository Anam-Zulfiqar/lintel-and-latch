import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <div className="pagehead wrap min-h-[70svh]">
      <h1 className="display h-page">This door does not open</h1>
      <p className="lede mt-6">There is no page at this address.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-dark" href="/">Go to the homepage</Link><Link className="btn btn-line" href="/services">See services</Link></div>
    </div>
  );
}
