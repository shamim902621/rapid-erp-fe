import { notFound } from "next/navigation";
import { ModulePage } from "../../module-ui";
import { ecommerceConfigs } from "../data";

export function generateStaticParams() {
  return Object.keys(ecommerceConfigs).filter((section) => section !== "orders").map((section) => ({ section }));
}

export default async function EcommerceSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = ecommerceConfigs[section];
  if (!config) notFound();
  return <ModulePage config={config} />;
}
