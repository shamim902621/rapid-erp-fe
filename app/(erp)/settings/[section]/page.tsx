import { Suspense } from "react";
import { notFound } from "next/navigation";
import { RolesSettings } from "../roles-settings";
import { DepartmentsSettings, DesignationsSettings } from "../departments-settings";
import { CurrenciesSettings } from "../currencies-settings";
import { ModulesSettings } from "../modules-settings";
import { SettingsEditor } from "../settings-editor";
import { UsersSettings } from "../users-settings";
import { VatCodesSettings } from "../vat-codes-settings";
import { getSettingBySlug, settingsGroups } from "../settings-data";

export function generateStaticParams() {
  return settingsGroups.flatMap((group) =>
    group.items.map((item) => ({ section: item.slug })),
  );
}

async function SettingDetailContent({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const result = getSettingBySlug(section);
  if (!result) notFound();
  if (result.item.slug === "roles-permissions") return <RolesSettings />;
  if (result.item.slug === "users") return <UsersSettings />;
  if (result.item.slug === "departments") return <DepartmentsSettings />;
  if (result.item.slug === "designations") return <DesignationsSettings />;
  if (result.item.slug === "vat-codes") return <VatCodesSettings />;
  if (result.item.slug === "currencies") return <CurrenciesSettings />;
  if (result.item.slug === "modules") return <ModulesSettings />;

  const item = {
    title: result.item.title,
    slug: result.item.slug,
    description: result.item.description,
    sections: result.item.sections,
  };
  return <SettingsEditor groupTitle={result.group.title} item={item} />;
}

export default function SettingDetailPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1710px] px-[24px] pt-[24px]">
          <div className="h-6 w-40 animate-pulse rounded bg-[#15383d]" />
          <div className="mt-3 h-4 w-72 animate-pulse rounded bg-[#15383d]" />
        </div>
      }
    >
      <SettingDetailContent params={params} />
    </Suspense>
  );
}
