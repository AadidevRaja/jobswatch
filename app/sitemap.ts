import type { MetadataRoute } from "next";
import { getJobs, usingSampleJobs } from "@/lib/jobs";
import { SITE } from "@/lib/site";

export const revalidate = 300;

// Tells search engines which pages exist.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = usingSampleJobs ? [] : await getJobs();
  const paths = ["", "/jobs", "/employers", "/about", "/contact", ...jobs.map((job) => `/jobs/${job.slug}`)];
  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
