import Link from "next/link";
import type { Job } from "@/lib/jobs";
import { usingSampleJobs } from "@/lib/jobs";
import { mailto } from "@/lib/site";

export default function JobList({ jobs }: { jobs: Job[] }) {
  if (jobs.length === 0) {
    return (
      <div className="border-y border-line py-12">
        <p className="font-display text-2xl">No roles are listed right now.</p>
        <p className="mt-2 max-w-md text-muted">Send us your CV and we will get in touch if a suitable role comes up.</p>
        <a href={mailto("My CV")} className="btn btn-dark mt-6">Email your CV</a>
      </div>
    );
  }

  return (
    <>
      {usingSampleJobs && (
        <p className="mb-4 border-l-3 border-gold bg-white/50 px-4 py-3 text-sm">
          <strong>Sample listings.</strong> These are examples, not real openings.
        </p>
      )}
      <ul className="border-t border-line">
        {jobs.map((job, i) => (
          <li key={job.slug}>
            <Link href={`/jobs/${job.slug}`} className="job-row">
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="font-display block text-xl md:text-3xl">{job.title}</span>
                <span className="mt-1 block text-sm text-muted md:hidden">
                  {[job.location, job.type].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="hidden text-sm text-muted md:block">{job.department}</span>
              <span className="hidden text-sm text-muted md:block">{job.location}</span>
              <span className="hidden text-sm text-muted md:block">{job.type}</span>
              <span className="job-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
