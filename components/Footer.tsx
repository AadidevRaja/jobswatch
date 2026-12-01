import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";
// No copyright line, by request.

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/logo-light.png" alt="JobsWatch" width={175} height={40} />
          <p className="font-display mt-4 text-lg italic">{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gold">{link.label}</Link>
          ))}
          <Link href="/contact" className="hover:text-gold">Contact</Link>
        </nav>
        <div className="text-sm">
          <a href={`mailto:${SITE.email}`} className="text-gold hover:underline">{SITE.email}</a>
          <p className="mt-3">{SITE.city}</p>
        </div>
      </div>
    </footer>
  );
}
