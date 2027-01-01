import Link from "next/link";
import { ABOUT, LETTERS, STORY, WORDS, storyData, type Lang } from "./facts";

/** Server-rendered introduction in one language. */
export default function Story({ lang }: { lang: Lang }) {
  const s = STORY[lang], other = lang === "ko" ? "en" : "ko";
  const table = (head: readonly string[], rows: [string, string, Record<Lang, string>][]) => (
    <table>
      <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([ko, en, how]) => <tr key={ko}><th scope="row" lang="ko">{ko}</th><td>{en}</td><td>{how[lang]}</td></tr>)}</tbody>
    </table>
  );
  return (
    <article lang={lang} className="container-narrow prose" style={{ paddingTop: 40, wordBreak: "keep-all" }}>
      <h1 className="serif">{s.title}</h1>
      <p>{s.lead}</p>
      <p><Link href="/totlliz">{s.go}</Link> · <Link href={ABOUT[other]} hrefLang={other} lang={other}>{s.other}</Link></p>
      <h2>{s.beautyT}</h2>
      {s.beauty.map((p) => <p key={p}>{p}</p>)}
      <p><Link href="/totlliz/scripts">{s.world}</Link></p>
      <h2>{s.lettersT}</h2>
      <p>{s.letters}</p>
      {table(s.lettersH, LETTERS)}
      <h2>{s.wordsT}</h2>
      <p>{s.words}</p>
      {table(s.wordsH, WORDS)}
      <h2>{s.faqT}</h2>
      {s.faq.map(([q, a]) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}
      <h2>{s.makerT}</h2>
      <p>{s.maker}</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyData(lang)).replace(/</g, "\\u003c") }} />
    </article>
  );
}
