import { parseCsv } from "./csv";
import { SAMPLE_CSV } from "./sample-jobs";

export type Job = {
  slug: string;
  title: string;
  location: string;
  type: string;
  department: string;
  description: string;
  requirements: string[];
};

const SHEET_URL = process.env.JOBS_SHEET_CSV_URL?.trim();

export const usingSampleJobs = !SHEET_URL;

// STUDY NOTE: "revalidate: 300" means Next.js keeps a saved copy of the sheet
// and fetches a fresh one at most every 5 minutes. Visitors get fast pages,
// and an edit in the sheet appears without redeploying.
async function readCsv(): Promise<string> {
  if (!SHEET_URL) return SAMPLE_CSV;
  const res = await fetch(SHEET_URL, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Jobs sheet request failed (${res.status})`);
  return res.text();
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function toJobs(csv: string): Job[] {
  const [header = [], ...rows] = parseCsv(csv.replace(/^﻿/, ""));
  // Columns are found by name, so reordering them in the sheet is safe.
  const names = header.map((h) => h.trim().toLowerCase());
  // Throwing (instead of showing nothing) lets Next.js keep the last good copy.
  if (!names.includes("title") || !names.includes("status")) {
    throw new Error('Jobs sheet needs "Title" and "Status" columns');
  }

  const seen = new Map<string, number>();
  const jobs: Job[] = [];

  for (const row of rows) {
    const get = (name: string) => {
      const i = names.indexOf(name);
      return i === -1 ? "" : (row[i] ?? "").trim();
    };
    const title = get("title");
    if (!title || get("status").toLowerCase() !== "open") continue;

    const location = get("location");
    const base = slugify(`${title} ${location}`) || "role";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);

    jobs.push({
      slug: count === 1 ? base : `${base}-${count}`,
      title,
      location,
      type: get("type"),
      department: get("department"),
      description: get("description"),
      requirements: get("requirements").split("\n").map((s) => s.trim()).filter(Boolean),
    });
  }
  return jobs;
}

export async function getJobs() {
  return toJobs(await readCsv());
}
