import { K, strGet } from "@/lib/kv";
import { ID, jpegResponse } from "@/lib/totlliz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return jpegResponse(ID.test(id) ? await strGet(K.shortImg(id)) : null);
}
