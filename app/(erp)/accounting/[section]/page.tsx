import { notFound } from "next/navigation";
import { ModulePage } from "../../module-ui";
import { accountingConfigs } from "../data";

export function generateStaticParams() {
  return Object.keys(accountingConfigs)
    .filter((section) => section !== "balances")
    .map((section) => ({ section }));
}

export default async function AccountingSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = accountingConfigs[section];
  if (!config) notFound();
  return <ModulePage config={config} />;
}
