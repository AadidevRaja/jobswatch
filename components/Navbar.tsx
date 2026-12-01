"use client";

// STUDY NOTE: "use client" is needed because the menu remembers whether it is
// open (state) and today's date is read in the visitor's browser.
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");
  const pathname = usePathname();

  // Set after loading, so the server and browser never disagree about the date.
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="on-light sticky top-0 z-50 border-b border-line bg-cream">
      <div className="bg-indigo text-cream">
        <div className="wrap flex h-8 items-center justify-between text-xs tracking-wide">
          <span>{today}</span>
          <span>{SITE.city}</span>
        </div>
      </div>

      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="JobsWatch home">
          <Image src="/logo.png" alt="JobsWatch" width={175} height={40} priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              className="border-b-2 border-transparent py-1 text-sm font-medium hover:border-gold aria-[current=page]:border-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-gold">Get in touch</Link>
        </nav>

        <button
          type="button"
          className="btn btn-outline md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap flex flex-col border-t border-line pb-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-display border-b border-line py-4 text-2xl">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-gold mt-5">Get in touch</Link>
        </nav>
      )}
    </header>
  );
}
