export function generateStaticParams() {
  return [{ report: "landed-costs" }];
}

export default async function PurchasingReportPage({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  const title = report === "landed-costs" ? "Landed costs" : report.replaceAll("-", " ");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Purchasing</p>
      <h1 className="mt-1 text-[23px] font-semibold capitalize">{title}</h1>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-6 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]">
          <span>ITEM</span><span>SUPPLIER</span><span>PO</span><span>FREIGHT</span><span>DUTY</span><span>LANDED COST</span>
        </div>
        <p className="py-8 text-center text-[10px] text-[#789096]">Nothing in this period.</p>
      </section>
    </div>
  );
}
