/** English pages live under this address. */
export const EN = "/en";
export const isEn = (path: string) => path === EN || path.startsWith(`${EN}/`);
/** The page itself, whatever its language: likes, comments and counts are shared by both addresses. */
export const plain = (path: string) => (isEn(path) ? path.slice(EN.length) || "/" : path);
/** A link that keeps an English reader on the English pages. Only for paths that have one. */
export const stay = (here: string, href: string) => (!isEn(here) || !href.startsWith("/") ? href : href === "/" ? EN : href === "/totlliz/about" ? `${href}/en` : EN + href);
/** The 59 Hangul front page, a page of its own outside the app (public/59): open it with a plain <a>. */
export const front59 = (lang: string) => (lang === "ko" ? "/59/ko" : "/59");
/** The language a page's own HTML is written in. */
export const langOf = (path: string) => (isEn(path) || path === "/totlliz/about/en" || path.startsWith("/read/en/") ? "en" : "ko");
