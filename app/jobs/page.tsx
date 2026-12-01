import type { Metadata } from "next";
import JobList from "@/components/JobList";
import PageHeader from "@/components/PageHeader";
import { getJobs } from "@/lib/jobs";
import { mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open roles",
  description: "Current job openings handled by JobsWatch. Apply by email with your CV.",
};

export const revalidate = 300;

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <>
      <PageHeader label="Right now" title="Open roles." intro="Pick a role to read the details and apply with your CV." />
      <section className="on-light py-14 md:py-20">
        <div className="wrap">
          <JobList jobs={jobs} />
          <p className="mt-10 text-center text-sm text-muted">
            Don&rsquo;t see the right fit?{" "}
            <a href={mailto("My CV")} className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">
              Send us your CV anyway
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
