"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        Exclusively for women · Order on WhatsApp: <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">+91 88263 64963</a>
      </div>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link href="/" aria-label="ARPANÉ home">
            <Logo size={46} />
          </Link>

          <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>
                {l.label}
              </Link>
            ))}
            <a className="btn btn-wa nav-cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Order Now
            </a>
          </nav>

          <button className={`burger ${open ? "is-open" : ""}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
