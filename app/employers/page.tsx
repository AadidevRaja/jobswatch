import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/Steps";
import { mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "For employers",
  description: "Hire through JobsWatch: agreed terms, screened candidates and one point of contact.",
};

const REASONS = [
  ["Screened before you see them", "We speak to each candidate and check the CV against your requirement before it reaches you."],
  ["Terms agreed up front", "You know the terms before any sourcing begins."],
  ["One point of contact", "We arrange the conversations and relay your decisions, so nothing gets dropped."],
];

export default function EmployersPage() {
  const enquiry = mailto("Hiring enquiry", "Company:\nRole(s):\nLocation:\nWhen you need them:\n");

  return (
    <>
      <PageHeader label="For employers" title="Hiring shouldn’t feel like a gamble." intro="Send us the role and we will take it from there." />

      <section className="py-16 md:py-24">
        <div className="wrap">
          <ul className="border-t border-line">
            {REASONS.map(([title, body]) => (
              <li key={title} className="grid gap-3 border-b border-line py-8 md:grid-cols-2 md:gap-12">
                <h2 className="font-display text-3xl">{title}</h2>
                <p className="max-w-md leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Steps
        title="From opening to hire."
        steps={[
          { title: "Send the opening", body: "Email us the role. We reply with our terms and start once you agree to them." },
          { title: "Review a shortlist", body: "You receive CVs of candidates who have confirmed their interest." },
          { title: "Interview and decide", body: "Tell us who you want to meet. We set it up and see it through to the offer." },
        ]}
      />

      <section className="on-light py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display text-4xl">Have a role to fill?</h2>
          <a href={enquiry} className="btn btn-gold">Email us the opening →</a>
        </div>
      </section>
    </>
  );
}
