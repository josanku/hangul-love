import { pageData, type L } from "@/lib/seo";

/** One block of schema.org facts. */
export function Ld({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function PageData({ path, lang = "ko" }: { path: string; lang?: L }) {
  return <Ld data={pageData(path, lang)} />;
}
