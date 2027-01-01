/** Proposals sent from /propose. Shared by the form, the API and the operator page. */
export const ABOUTS = ["work", "license", "press", "other"] as const;
export type About = (typeof ABOUTS)[number];
export const ABOUT_KO: Record<About, string> = { work: "함께 하고 싶은 일", license: "사용 허가", press: "취재와 강연", other: "그 밖" };
export type Proposal = { id: string; about: About; name: string; org: string; email: string; text: string; ts: string; mailed?: boolean };
export const isEmail = (s: string) => s.length <= 120 && /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:".]{2,}$/.test(s);
