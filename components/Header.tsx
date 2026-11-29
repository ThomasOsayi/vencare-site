"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./icons";

// Anchors point at the homepage so they work from every page.
const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#protection", label: "Protection" },
  { href: "/get-started", label: "Get VenCare" },
  { href: "/compliance", label: "Compliance" },
  { href: "/portal", label: "Portal" },
  { href: "/#insurers", label: "For insurers" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progress = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    // Scroll-spy for homepage sections only.
    if (pathname === "/") {
      links.forEach((l) => {
        if (!l.href.startsWith("/#")) return;
        const s = document.querySelector(l.href.slice(1));
        if (s) io.observe(s);
      });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  const isActive = (href: string) => (href.startsWith("/#") ? pathname === "/" && active === href.slice(1) : pathname === href);

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <header className={scrolled ? "scrolled" : undefined}>
        <div className="wrap nav">
          <a className="logo" href="/" aria-label="VenCare home">
            <Logo />
          </a>
          <nav aria-label="Main">
            <button
              className="burger"
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
            </button>
            <ul className={`menu${open ? " open" : ""}`} id="menu">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={isActive(l.href) ? "active" : undefined} aria-current={pathname === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="btn btn-primary" href={pathname === "/get-started" ? "#join" : "/#join"} onClick={() => setOpen(false)}>
                  Get in touch
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
