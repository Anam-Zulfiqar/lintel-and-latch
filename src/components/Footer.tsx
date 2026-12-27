import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
import { services } from "@/content/services";
import { areas } from "@/content/areas";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap" data-footer>
        <p className="footer-lead">Something at home needs looking at?</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#quote" className="btn btn-accent" data-magnetic>Request a quote</Link>
          <a href={whatsappLink()} className="btn btn-line" data-magnetic>Message on WhatsApp</a>
        </div>
        <div className="footer-cols">
          <div>
            <h2>Services</h2>
            <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Areas</h2>
            <ul>{areas.map((a) => <li key={a.slug}><Link href={`/service-areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy-policy">Privacy policy</Link></li>
            </ul>
          </div>
          <div>
            <h2>Reach us</h2>
            <address>
              <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a><br />
              <a href={`mailto:${site.email}`}>{site.email}</a><br />
              {site.address.street}, {site.address.city}<br />
              {site.hours.display}
            </address>
          </div>
        </div>
        <p className="wordmark" aria-hidden="true">{site.name}</p>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {site.name}. Some photography via <a className="underline" href="https://unsplash.com">Unsplash</a>.</span>
          {site.isDemo && <span>Demonstration website. The business and its contact details are fictional.</span>}
        </div>
      </div>
    </footer>
  );
}
