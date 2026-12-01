// STUDY NOTE: facts used on many pages live here, so you change them in one place.
export const SITE = {
  name: "JobsWatch",
  url: "https://jobswatch.net",
  email: "rathi@jobswatch.net",
  city: "Bengaluru, India",
  tagline: "Connecting dream teams to dream roles",
};

export const NAV_LINKS = [
  { href: "/jobs", label: "Open roles" },
  { href: "/employers", label: "For employers" },
  { href: "/about", label: "About" },
];

/** Builds a link that opens the visitor's email app with the message started. */
export function mailto(subject: string, body = "") {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SITE.email}?${query.join("&")}`;
}
