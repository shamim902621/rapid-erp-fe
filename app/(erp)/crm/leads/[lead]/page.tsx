import { CRMHeader } from "../../components";

export function generateStaticParams() {
  return [{ lead: "example" }];
}

export default async function CRMLeadDetailPage({
  params,
}: {
  params: Promise<{ lead: string }>;
}) {
  const { lead } = await params;
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Lead detail" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">{lead}</p>
        <p className="mt-2 text-[10px] text-[#789096]">Lead details, activities, products and follow-up work.</p>
      </section>
      <div className="mt-5 grid gap-3 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Details</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[10px]">
            <span>Name: {lead}</span><span>Phone: 07852067635</span>
            <span>Company: {lead}</span><span>Status: Not contacted</span>
          </div>
          <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Products</p>
          <p className="mt-3 text-[10px] text-[#789096]">No products yet.</p>
          <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Activity</p>
          <p className="mt-3 text-[10px] text-[#789096]">No activities yet.</p>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Smart view</p>
          <p className="mt-3 text-[10px] text-[#789096]">Chance to become a customer: 40%</p>
          <p className="mt-4 text-[10px] text-[#789096]">No call, meeting or task planned.</p>
        </section>
      </div>
    </div>
  );
}
