import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/Steps";

export const metadata: Metadata = {
  title: "About",
  description: "How JobsWatch recruits: personal contact, careful screening and clear terms.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About JobsWatch" title="Recruitment, done personally." />

      <section className="py-16 md:py-24">
        <div className="wrap">
          <div className="font-display max-w-3xl space-y-6 text-xl leading-relaxed md:text-2xl">
            <p>
              JobsWatch began with calls and emails: companies with openings, candidates with CVs. With 10+ years
              of recruitment experience, we still work with both directly.
            </p>
            <p>Before we recommend someone, we speak to them.</p>
          </div>
        </div>
      </section>

      <Steps
        title="How we work."
        steps={[
          { title: "We listen first", body: "Every engagement starts with a real conversation about the role, the team and the culture." },
          { title: "We source carefully", body: "We call candidates ourselves and screen each CV against the actual requirement." },
          { title: "We stay with it", body: "From shortlist to interview and offer, both sides deal with one point of contact." },
        ]}
      />

      <section className="on-light py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display text-4xl">Want to talk?</h2>
          <Link href="/contact" className="btn btn-dark">Get in touch →</Link>
        </div>
      </section>
    </>
  );
}
