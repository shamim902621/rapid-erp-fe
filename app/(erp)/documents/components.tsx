"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Upload } from "lucide-react";

export function DocumentsHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">Document management</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function DocumentsOverviewPage() {
  const metrics = [
    ["In approval", "0"],
    ["Awaiting me", "0"],
    ["Pushed back", "0"],
    ["Approved in the period", "0"],
    ["Rejected in the period", "0"],
    ["Late root", "0"],
    ["Hours for a needed-to-approve", "0"],
    ["Hours filed by an approve", "0"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <DocumentsHeader
        title="Overview"
        action={
          <button type="button" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
            <Upload size={13} />Upload document
          </button>
        }
      />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Overview</p>
        <p className="mt-2 text-[9px] text-[#789096]">
          What is in approval, what waits for you, what needs back, and where documents wait.
        </p>
        <div className="mt-4 flex gap-2 text-[9px]">
          {["Today", "Last 7 days", "Last 30 days", "This month", "Last month", "This year"].map((item) => (
            <button key={item} type="button" className={`h-[28px] rounded-full px-3 ${item === "Today" ? "bg-[#224d53] text-white" : "border border-[#1d3d43] text-[#91a5aa]"}`}>{item}</button>
          ))}
        </div>
      </section>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[9px] text-[#789096]">Documents are in approval; approval wait, rejection wait and approved counts are shown here.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(([label, value]) => (
            <div key={label} className="min-h-[68px] rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
              <p className="text-[10px] text-[#789096]">{label}</p>
              <p className="mt-1 text-[16px] font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">In approval by type</header>
        <div className="grid grid-cols-3 px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Where</span><span>Documents</span><span>Average wait</span></div>
        <p className="py-10 text-center text-[9px] text-[#789096]">Nothing in this period.</p>
      </section>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Waiting the longest first</header>
        <div className="grid grid-cols-6 px-4 py-3 text-[9px] uppercase text-[#91a5aa]">
          <span>Document</span><span>Title</span><span>Type</span><span>Stage</span><span>Raised on</span><span>Field</span><span>Late</span>
        </div>
        <p className="py-10 text-center text-[9px] text-[#789096]">Nothing in this period.</p>
      </section>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          ["All documents", "Every document with its type, status, stage and who asked it."],
          ["Approval steps", "Every approval step with when it started, was decided and how long it took."],
          ["Approved but never filed", "Approved documents which have not been sent to the archive."],
        ].map(([title, description]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold">{title}</p>
            <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

export function DocumentsListPage() {
  const [tab, setTab] = useState("In approval");
  const tabs = ["In approval", "Awaiting me", "Pushed back", "Approved", "Rejected", "Everything"];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <DocumentsHeader
        title="Documents"
        action={
          <button type="button" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
            <Upload size={13} />Upload document
          </button>
        }
      />
      <label className="mt-5 flex h-[36px] max-w-[620px] items-center rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3">
        <input placeholder="Search" className="h-full min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-[#789096]" />
      </label>
      <div className="mt-4 flex gap-1 overflow-x-auto border-b border-[#15383d]">
        {tabs.map((item) => (
          <button key={item} type="button" onClick={() => setTab(item)} className={`h-[34px] shrink-0 px-3 text-[9px] ${tab === item ? "border-b-2 border-[#61b36a] text-white" : "text-[#91a5aa]"}`}>{item} {item !== "In approval" ? "" : "0"}</button>
        ))}
      </div>
      <section className="mt-4 grid gap-2 md:grid-cols-[1fr_180px_180px_90px]">
        <input placeholder="Quick filters" className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" />
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Type: All</option></select>
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Raised by: All</option></select>
        <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Apply</button>
      </section>
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">No documents here.</p>
    </div>
  );
}

export function ApprovalFlowsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <DocumentsHeader
        title="Approval Flows"
        action={
          <Link href="/documents/flows/new" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
            <Plus size={14} />New flow
          </Link>
        }
      />
      <label className="mt-5 flex h-[36px] max-w-[620px] items-center rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3">
        <input placeholder="Search" className="h-full min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-[#789096]" />
      </label>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="grid gap-2 md:grid-cols-[1fr_120px_90px]">
          <div />
          <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>State: All</option></select>
          <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Apply</button>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No approval flows yet.</p>
      </section>
    </div>
  );
}

export function NewApprovalFlowPage() {
  const [levelCount, setLevelCount] = useState(1);
  const levels = Array.from({ length: levelCount }, (_, index) => index + 1);
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <DocumentsHeader title="Approval Flows" />
      <Link href="/documents/flows" className="mt-4 inline-flex text-[10px] text-[#47a0af]">← Back to approval flows</Link>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="mb-4 border-b border-[#15383d] pb-3">
          <p className="text-[11px] font-semibold">New approval flow</p>
          <p className="mt-1 text-[9px] text-[#789096]">A flow is the ordered set of choices a document walks through after it is submitted.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Flow name<input defaultValue="Vendor contract" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Description<textarea rows={2} defaultValue="What this flow is for. Uploads set it while choosing." className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Arabic name<input dir="rtl" className={field} /></label>
          <label className="flex items-start gap-2 text-[9px] md:col-span-2"><input type="checkbox" defaultChecked /><span><b>Offer this flow to uploaders</b><span className="block text-[8px] text-[#789096]">Switching it off hides it from the upload screen.</span></span></label>
        </div>
      </section>

      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">The chain</p>
        <p className="mt-1 text-[9px] text-[#789096]">Levels, in order after the submitter.</p>
        {levels.map((level) => (
          <div key={level} className="mt-4 rounded-[7px] border border-[#1d3d43] bg-[#061d21] p-3">
            <div className="flex items-center gap-3 border-b border-[#15383d] pb-3">
              <span className="grid size-6 place-items-center rounded-full bg-[#224d53] text-[9px] font-semibold">{level}</span>
              <div><p className="text-[10px] font-semibold">Level {level}</p><p className="text-[8px] text-[#789096]">One stage - any one approves; nobody picked yet.</p></div>
              {levelCount > 1 && (
                <button type="button" onClick={() => setLevelCount((count) => Math.max(1, count - 1))} className="ml-auto text-[9px] text-[#789096]">Remove</button>
              )}
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="text-[9px] text-[#91a5aa]">Level name<input defaultValue={level === 1 ? "Review" : "Review"} className={field} /></label>
              <label className="text-[9px] text-[#91a5aa]">To pass this level<select className={field}><option>Any one approves</option><option>Everyone approves</option></select></label>
              <label className="flex items-start gap-2 text-[9px] md:col-span-2"><input type="checkbox" /><span><b>Approvers must sign the document</b><span className="block text-[8px] text-[#789096]">They place their stored signature on the PDF before the approval is taken.</span></span></label>
              <label className="text-[9px] text-[#91a5aa]">Hours to decide<input type="number" defaultValue="24" className={field} /></label>
              <label className="text-[9px] text-[#91a5aa]">Who approves a PDF of the uploaded document<div className="mt-2 flex gap-2"><input placeholder="Search" className={field} /><select className={field}><option>Department: Any</option></select><select className={field}><option>Designation: Any</option></select></div></label>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => setLevelCount((count) => count + 1)} className="mt-3 h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">+ Add a level to the end</button>
      </section>
      <label className="mt-4 flex items-center gap-2 text-[9px]"><input type="checkbox" />Fully approved: one rejection or any level ends the run.</label>
      <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create flow</button>
    </div>
  );
}

export function SignaturePage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <DocumentsHeader title="My signature" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">My signature</p>
        <p className="mt-2 text-[9px] text-[#789096]">Draw your signature once, or upload a picture of it. It is placed on PDFs for approval levels that ask for a signature.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-[9px] font-semibold">Draw it</p>
            <canvas width={620} height={220} className="h-[220px] w-full rounded-[5px] border border-[#1d3d43] bg-white" />
            <button type="button" className="mt-2 h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">Clear</button>
            <button type="button" className="mt-2 ml-2 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save signature</button>
          </div>
          <div>
            <p className="mb-2 text-[9px] font-semibold">Or upload a picture</p>
            <p className="mb-2 text-[8px] text-[#789096]">Picture of your signature</p>
            <label className="block text-[9px] text-[#789096]">
              <span className="grid h-[100px] place-items-center rounded-[5px] border border-dashed border-[#1d3d43]">Choose a file</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-2 w-full text-[9px]" />
            </label>
            <p className="mt-2 text-[8px] leading-4 text-[#789096]">Sign or plain white page and take a photo of JPEG, PNG or WebP. The white page is removed, only the ink is placed on PDFs.</p>
            <button type="button" className="mt-3 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">Upload signature</button>
          </div>
        </div>
      </section>
    </div>
  );
}
