import { notFound } from "next/navigation";
import { ModulePage } from "../../module-ui";
import { posConfigs } from "../data";

export function generateStaticParams() {
  return Object.keys(posConfigs).filter((section) => section !== "tills").map((section) => ({ section }));
}

export default async function PointOfSaleSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = posConfigs[section];
  if (!config) notFound();
  return <ModulePage config={config} />;
}
