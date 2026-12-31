import { K, strGet } from "@/lib/kv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Short TOTL LIZ link: opens the tool with the saved words and look. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = /^\w{6,12}$/.test(id) ? await strGet(K.short(id)).catch(() => null) : null;
  return new Response(null, { status: 302, headers: { Location: s ? `/totlliz#s=${s}` : "/totlliz" } });
}
