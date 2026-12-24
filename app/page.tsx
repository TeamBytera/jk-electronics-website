import { Home } from "@/components/Home";
import { getCatalogSnapshot } from "@/lib/catalog-snapshot";

export default async function Page() {
  return <Home snapshot={await getCatalogSnapshot()} />;
}
