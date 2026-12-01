import Site from "@/components/Site";
import { getContent } from "@/lib/getContent";
export const dynamic = "force-dynamic";
export default async function Page() { return <Site c={await getContent()} />; }
