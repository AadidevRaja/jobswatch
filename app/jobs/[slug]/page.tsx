import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyEmail from "@/components/CopyEmail";
import PageHeader from "@/components/PageHeader";
import { getJobs, usingSampleJobs } from "@/lib/jobs";
import { mailto } from "@/lib/site";

// STUDY NOTE: the folder name [slug] makes this one file serve every job, for
// example /jobs/finance-analyst-mumbai. New jobs get a page automatically.
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getJobs()).map((job) => ({ slug: job.slug }));
}

async function findJob(params: Props["params"]) {
  const { slug } = await params;
  return (await getJobs()).find((job) => job.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await findJob(params);
  if (!job) return { title: "Role not found" };
  return {
    title: [job.title, job.location].filter(Boolean).join(", "),
    description: job.description.slice(0, 160),
    robots: usingSampleJobs ? { index: false } : undefined,
  };
}

export default async function JobPage({ params }: Props) {
  const job = await findJob(params);
  if (!job) notFound();

  const apply = mailto(
    `Application: ${job.title}${job.location ? ` (${job.location})` : ""}`,
    `Hello,\n\nI would like to apply for the ${job.title} role.\n\nName:\nPhone:\nCurrent role:\n\nI have attached my CV.\n`,
  );

  return (
    <>
      <PageHeader label={job.department || "Open role"} title={job.title} intro={[job.location, job.type].filter(Boolean).join(" · ")} />

      <section className="on-light py-14 md:py-20">
        <div className="wrap grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Link href="/jobs" className="text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4">
              ← All open roles
            </Link>
            {usingSampleJobs && <p className="mt-6 text-sm text-muted">Sample listing, not a real opening.</p>}
            {job.description && (
              <>
                <h2 className="font-display mt-10 text-3xl">The role</h2>
                <p className="mt-4 whitespace-pre-line text-lg leading-relaxed">{job.description}</p>
              </>
            )}
            {job.requirements.length > 0 && (
              <>
                <h2 className="font-display mt-10 text-3xl">What you need</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-lg marker:text-gold">
                  {job.requirements.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </>
            )}
          </div>

          <aside className="h-fit border-t-3 border-gold bg-white/60 p-7 lg:sticky lg:top-32">
            <h2 className="font-display text-3xl">Apply</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The button opens an email with the role filled in. Attach your CV and send.
            </p>
            <a href={apply} className="btn btn-dark mt-6 w-full">Apply by email</a>
            <div className="mt-5"><CopyEmail /></div>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              We do not share your phone number or email address with employers.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
