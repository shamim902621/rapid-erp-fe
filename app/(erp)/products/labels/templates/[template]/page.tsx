export function generateStaticParams() {
  return [{ template: "default" }];
}

export default async function LabelTemplateEditorPage({
  params,
}: {
  params: Promise<{ template: string }>;
}) {
  const { template } = await params;
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Products</p>
      <h1 className="mt-1 text-[23px] font-semibold">Labels</h1>
      <p className="mt-2 text-[10px] text-[#789096]">← Label templates <span className="ml-2">{template}</span></p>
      <div className="mt-5 grid gap-4 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Label size</h2>
          <label className="mt-4 block text-[10px]">Name<input defaultValue={template} className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-[10px]">Paper<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Roll (one label per page)</option></select></label>
            <label className="text-[10px]">Inner margin (mm)<input defaultValue="1.5" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
            <label className="text-[10px]">Width (mm)<input defaultValue="50" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
            <label className="text-[10px]">Height (mm)<input defaultValue="25" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          </div>
          <h3 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">On the label</h3>
          {["Name", "Arabic name", "Price", "SKU", "Brand", "Company name", "Your own line"].map((item) => (
            <div key={item} className="mt-3 flex h-[40px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]">
              <input type="checkbox" defaultChecked={!["Brand", "Company name", "Your own line"].includes(item)} className="mr-2" />{item}
            </div>
          ))}
          <h3 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Barcode</h3>
          <div className="mt-3 space-y-3 text-[10px]">
            <label className="flex gap-2"><input type="checkbox" defaultChecked />Barcode</label>
            <label className="flex gap-2"><input type="checkbox" defaultChecked />Print the code under the barcode</label>
            <label>Barcode height (mm)<input defaultValue="7" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          </div>
          <div className="mt-5 flex gap-3"><button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button><button className="h-[34px] rounded-[5px] bg-[#c64d39] px-4 text-[10px] font-semibold">Delete</button></div>
        </section>
        <section className="h-fit rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Preview</h2>
          <div className="mt-4 grid h-[145px] place-items-center rounded-[5px] bg-white text-black">
            <div className="text-center"><p className="text-[9px]">Sample</p><div className="mt-2 h-[34px] w-[130px] bg-[repeating-linear-gradient(90deg,#000_0,#000_2px,#fff_2px,#fff_4px)]" /><p className="mt-1 text-[8px]">012345678901</p></div>
          </div>
        </section>
      </div>
    </div>
  );
}
