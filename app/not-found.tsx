import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader label="404" title="This page has moved on." intro="The role may have been filled, or the link may be wrong." />
      <div className="on-light wrap py-16">
        <Link href="/jobs" className="btn btn-dark">See open roles</Link>
      </div>
    </>
  );
}
