import { notFound } from "next/navigation";
import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import Experiment from "../../Experiment";
import { SCRIPTS } from "../list";

type Props = { params: Promise<{ id: string }> };
const own = SCRIPTS.filter((s) => s.href === `/totlliz/scripts/${s.id}`);

export const dynamicParams = false;
export const generateStaticParams = () => own.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => meta(`/totlliz/scripts/${(await params).id}`);

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!own.some((s) => s.id === id)) notFound();
  return <><PageData path={`/totlliz/scripts/${id}`} /><Experiment id={id} /></>;
}
