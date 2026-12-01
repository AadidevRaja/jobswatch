import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import PageHeader from "@/components/PageHeader";
import { SITE, mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Email ${SITE.name} about a role or a vacancy you need to fill.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Get in touch" title="Talk to us." />

      <section className="grid md:grid-cols-2">
        <div className="on-light px-6 py-14 md:px-14 md:py-20">
          <h2 className="font-display text-3xl">I&rsquo;m looking for a role</h2>
          <p className="mt-4 max-w-sm text-muted">Tell us what you do and attach your CV to the email.</p>
          <a href={mailto("My CV", "Name:\nPhone:\nRole I am looking for:\nPreferred location:\n\nI have attached my CV.\n")} className="btn btn-dark mt-8">
            Email your CV
          </a>
        </div>
        <div className="on-light border-t border-line bg-white/50 px-6 py-14 md:border-l md:border-t-0 md:px-14 md:py-20">
          <h2 className="font-display text-3xl">I&rsquo;m hiring</h2>
          <p className="mt-4 max-w-sm text-muted">Send the role, location and timeline.</p>
          <a href={mailto("Hiring enquiry", "Company:\nRole(s):\nLocation:\nWhen you need them:\n")} className="btn btn-gold mt-8">
            Email the opening
          </a>
        </div>
      </section>

      <section className="on-light border-t border-line py-12">
        <div className="wrap space-y-4">
          <p className="text-sm text-muted">If the buttons do not open your email app, write to us at:</p>
          <CopyEmail />
          <p className="max-w-xl text-sm text-muted">
            {SITE.city}. We use the details you send only for recruitment, and we do not share your phone number or
            email address with employers.
          </p>
        </div>
      </section>
    </>
  );
}
