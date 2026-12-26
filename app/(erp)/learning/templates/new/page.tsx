"use client";

export default function NewCertificateTemplatePage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">E-learning</p>
      <h1 className="mt-1 text-[23px] font-semibold">New certificate template</h1>
      <section className="mt-5 max-w-[800px] rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Certificate title<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Footer text<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}
