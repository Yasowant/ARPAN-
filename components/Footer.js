import Link from "next/link";
import Logo from "./Logo";
import { site, fullAddress, whatsappLink, mapSearchUrl } from "@/lib/site";
import { WhatsAppIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo size={52} light />
          <p className="footer-tag">{site.tagline}</p>
          <p className="muted-light">A boutique made only for women — curated sarees, suits, kurtis, lehengas and more.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/collections">Collections</Link></li>
            <li><Link href="/about">Our Story</Link></li>
            <li><Link href="/contact">Visit the Store</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><PinIcon size={16} /> <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer">{fullAddress}</a></li>
            <li><PhoneIcon size={16} /> <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></li>
            <li><WhatsAppIcon size={16} /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
          </ul>
        </div>

        <div>
          <h4>Store Hours</h4>
          <ul>
            {site.hours.map((h) => (
              <li key={h.days}><span className="muted-light">{h.days}</span><br />{h.time}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} ARPANÉ Women&apos;s Collection · Tughlakabad Extension, New Delhi
      </div>
    </footer>
  );
}
