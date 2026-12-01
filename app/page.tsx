import Link from "next/link";
import JobList from "@/components/JobList";
import Orbital from "@/components/Orbital";
import { getJobs } from "@/lib/jobs";

export const revalidate = 300;

export default async function HomePage() {
  const jobs = await getJobs();

  return (
    <>
      {/* Split hero. On phones the headline comes first and the art sits below. */}
      <section className="grid lg:min-h-[calc(100svh-6.5rem)] lg:grid-cols-[42fr_58fr]">
        <div className="relative order-2 flex h-72 items-center justify-center overflow-hidden bg-indigo sm:h-96 lg:order-1 lg:h-auto">
          <Orbital withMark className="absolute h-[125%] max-w-none lg:h-auto lg:w-[135%]" />
        </div>

        <div className="order-1 flex items-center px-6 py-14 md:px-14 lg:order-2 lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Recruitment consultancy</p>
            <h1 className="font-display mt-6 text-[clamp(2.75rem,6.4vw,6rem)] leading-[1.02]">
              Connecting <span className="mark-gold">dream teams</span> to dream roles.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
              10+ years of experience, built on trust. Every candidate we put forward is someone we have spoken to.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/jobs" className="btn btn-gold">See open roles →</Link>
              <Link href="/employers" className="btn btn-outline">I&rsquo;m hiring</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-light border-t border-line py-16 md:py-24">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Right now</p>
              <h2 className="font-display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">Open roles.</h2>
            </div>
            <Link href="/jobs" className="text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4">
              View all roles
            </Link>
          </div>
          <JobList jobs={jobs.slice(0, 5)} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-indigo py-20 text-white md:py-28">
        <Orbital className="pointer-events-none absolute -left-52 top-1/2 w-[40rem] -translate-y-1/2" />
        <div className="wrap relative text-center">
          <p className="font-display mx-auto max-w-4xl text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.08]">
            The right person changes <em className="text-gold">everything.</em>
          </p>
          <p className="mx-auto mt-6 max-w-md text-white/80">
            Personal calls, careful screening and one point of contact from first conversation to offer.
          </p>
        </div>
      </section>

      {/* Two doors: the page closes with the same split it opened with */}
      <section className="grid md:grid-cols-2">
        <div className="on-light px-6 py-16 md:px-14 md:py-20">
          <p className="eyebrow">Candidates</p>
          <h2 className="font-display mt-5 text-4xl leading-tight">Find your next role.</h2>
          <p className="mt-4 max-w-sm text-muted">Browse what is open, or send your CV and we will get in touch if a suitable role comes up.</p>
          <Link href="/jobs" className="btn btn-dark mt-8">See open roles</Link>
        </div>
        <div className="on-light border-t border-line bg-white/50 px-6 py-16 md:border-l md:border-t-0 md:px-14 md:py-20">
          <p className="eyebrow">Employers</p>
          <h2 className="font-display mt-5 text-4xl leading-tight">Fill a position.</h2>
          <p className="mt-4 max-w-sm text-muted">Tell us the role. We agree terms first, then bring you a shortlist.</p>
          <Link href="/employers" className="btn btn-gold mt-8">How we hire for you</Link>
        </div>
      </section>
    </>
  );
}
