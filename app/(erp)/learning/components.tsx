"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, X } from "lucide-react";

export function LearningHeader({
  title,
  addHref,
  addLabel,
  action,
}: {
  title: string;
  addHref?: string;
  addLabel?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">E-learning</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action ?? (addHref && (
        <Link href={addHref} className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
          <Plus size={14} />{addLabel}
        </Link>
      ))}
    </header>
  );
}

export function LearningDashboardPage() {
  const metrics = [
    ["Assigned", "0"], ["Completed", "0"], ["In progress", "0"], ["Not started", "0"], ["Overdue", "0"],
    ["Overdue compliance", "0"], ["Due soon", "0"], ["Published courses", "0"], ["Valid certificates", "0"], ["Certificates expiring in 30 days", "0"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Dashboard" />
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {metrics.map(([label, value]) => (
          <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-3">
            <p className="text-[9px] text-[#789096]">{label}</p><p className="mt-1 text-[18px] font-semibold">{value}</p>
          </section>
        ))}
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Overdue now</header>
        <p className="py-10 text-center text-[9px] text-[#789096]">Nothing is overdue.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">By course</header>
        <p className="py-10 text-center text-[9px] text-[#789096]">No assignments match.</p>
      </section>
    </div>
  );
}

export function MyLearningPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="My learning" />
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">Nothing here yet. Browse the course catalogue to start one.</p>
    </div>
  );
}

export function CataloguePage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Course catalogue" />
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">No published courses yet.</p>
    </div>
  );
}

export function CertificatesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Certificates" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">My certificates</header>
        <p className="py-10 text-center text-[9px] text-[#789096]">No certificates yet.</p>
        <header className="flex items-center border-y border-[#15383d] px-4 py-3 text-[10px] font-semibold">
          Everyone&apos;s certificates
          <button type="button" className="ml-auto h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px]">+ Issue a certificate</button>
        </header>
        <p className="py-10 text-center text-[9px] text-[#789096]">No certificates yet.</p>
      </section>
    </div>
  );
}

export function LearningScorePage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Learning Score" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">My score</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="grid size-[58px] place-items-center rounded-full border-4 border-[#15383d] text-[18px] font-semibold">0</div>
          <div className="text-[9px] text-[#91a5aa]">
            <p>No tier yet</p><p>Courses counted: 0</p><p>Period counted: The last 12 months</p><p>Worked out: 26 Dec 2026</p>
          </div>
        </div>
        <p className="mt-5 text-[9px] text-[#789096]">Complete a course to earn points.</p>
      </section>
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="flex items-center border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Leaderboard: Everyone <button type="button" className="ml-auto text-[9px] text-[#91a5aa]">Work out every score now</button></header>
        <div className="grid grid-cols-[60px_1.5fr_1fr_1fr_1fr] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Rank</span><span>Learner</span><span>Points</span><span>Tier</span><span>Courses counted</span></div>
        <div className="grid grid-cols-[60px_1.5fr_1fr_1fr_1fr] px-4 py-3 text-[9px]"><span>1</span><span>akash kumar · EMP-00001</span><span>0</span><span>No tier yet</span><span>0</span></div>
        <div className="grid grid-cols-[60px_1.5fr_1fr_1fr_1fr] border-t border-[#15383d] px-4 py-3 text-[9px]"><span>2</span><span>Shankar</span><span>0</span><span>No tier yet</span><span>0</span></div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Scoring rules</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            ["Period counted", "The last 12 months"], ["Points per hour of course", "10"],
            ["Least points for a course", "5"], ["Compliance bonus (%)", "20"],
            ["High score bonus (%)", "15"], ["Points above the pass mark for the bonus", "15"],
            ["Silver from", "50"], ["Gold from", "120"], ["Platinum from", "250"], ["Bronze starts from the first point", ""],
          ].map(([label, value]) => (
            <label key={label} className="block text-[9px] text-[#91a5aa]">{label}<input className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white" defaultValue={value} /></label>
          ))}
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}

export function TeamLearningPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Team learning" />
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">No reports yet. Set up team learning reporting under Settings &gt; Users: Reports to.</p>
    </div>
  );
}

export function CoursesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Courses" addHref="/learning/courses/new" addLabel="New course" />
      <div className="mt-5 grid gap-2 md:grid-cols-[1fr_180px_180px_90px]">
        <input aria-label="Search courses" placeholder="Search" className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" />
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Status: All</option></select>
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Category: All</option></select>
        <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Filter</button>
      </div>
      <section className="mt-4 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Courses</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No courses yet.</p>
      </section>
    </div>
  );
}

export function NewCoursePage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="mx-auto max-w-[980px] px-[30px] pb-12 pt-[30px]">
      <Link href="/learning/courses" className="text-[10px] text-[#47a0af]">← Back to courses</Link>
      <LearningHeader title="New course" />
      <p className="mt-2 text-[10px] text-[#91a5aa]">Fill in the course details. You add the chapters and the quiz on the next page.</p>

      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-[#1d3d43] text-[9px]">1</span><b className="text-[11px]">About the course</b><p className="ml-8 mt-1 text-[9px] text-[#91a5aa]">What people see in the catalogue before they start.</p></header>
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Title *<input required className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Title in Arabic<span className="block text-[8px]">Optional</span><input dir="rtl" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Category<select className={field}><option>No category</option></select><button type="button" className="mt-1 text-[9px] text-[#47a0af]">+ Add new category</button></label>
          <label className="text-[9px] text-[#91a5aa]">Instructor<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] md:col-span-2">Description *<textarea rows={4} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa] md:col-span-2">Description in Arabic<textarea dir="rtl" rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">What learners will be able to do<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Objectives in Arabic<textarea dir="rtl" rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa] md:col-span-2">Picture<input type="file" accept="image/jpeg,image/png,image/webp" className="mt-1 block w-full text-[9px]" /><span className="mt-1 block text-[8px] text-[#789096]">JPG, PNG or WebP, at most 5 MB.</span></label>
        </div>
      </section>

      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-[#1d3d43] text-[9px]">2</span><b className="text-[11px]">Length and points</b></header>
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Length in minutes *<input defaultValue="30" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Fixed points<input className={field} /><span className="mt-1 block text-[8px] text-[#789096]">Empty: worked out from the length.</span></label>
        </div>
      </section>

      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-[#1d3d43] text-[9px]">3</span><b className="text-[11px]">Certificate and renewal</b></header>
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <label className="flex items-center gap-2 text-[9px] md:col-span-2"><input type="checkbox" />Compliance course</label>
          <label className="text-[9px] text-[#91a5aa]">Renew every (months)<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Certificate template<select className={field}><option>The company default</option></select></label>
        </div>
      </section>

      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-[#1d3d43] text-[9px]">4</span><b className="text-[11px]">Who takes it</b></header>
        <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Accountant","Admin","Auditor","Cashier","Expense Manager","Fleet Manager","HR Manager","HR Officer","Internal Auditor","Marketing Manager","Owner","Sales Executive","Store Manager"].map((item) => (
            <label key={item} className="flex items-center gap-2 text-[9px]"><input type="checkbox" />{item}</label>
          ))}
        </div>
      </section>
      <div className="mt-4 flex justify-end gap-2"><Link href="/learning/courses" className="h-[34px] rounded-[5px] border border-[#703b39] px-4 text-[10px] leading-[34px] text-[#ffaaa2]">Cancel</Link><button type="button" className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create the course and add chapters</button></div>
    </div>
  );
}

export function CategoriesPage() {
  const [drawer, setDrawer] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Categories" addHref="#" addLabel="New category" action={<button type="button" onClick={() => setDrawer(true)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-3.5 text-[10px] font-semibold">+ New category</button>} />
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">No categories yet.</p>
      {drawer && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <button type="button" aria-label="Close" onClick={() => setDrawer(false)} className="absolute inset-0 bg-black/60" />
          <aside role="dialog" aria-modal="true" className="relative h-full w-full max-w-[360px] border-l border-[#15383d] bg-[#08252a]">
            <header className="flex h-[52px] items-center justify-between border-b border-[#15383d] px-4"><h2 className="text-[12px] font-semibold">New category</h2><button type="button" onClick={() => setDrawer(false)}><X size={15} /></button></header>
            <div className="space-y-4 p-4">
              <label className="block text-[9px] text-[#91a5aa]">Name<input className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
              <label className="block text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
              <button type="button" onClick={() => setDrawer(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export function AssignCoursesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Assign courses" />
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">Only published courses can be assigned or taken.</p>
    </div>
  );
}

export function AssignmentsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Assignments" />
      <div className="mt-5 grid gap-2 md:grid-cols-[1fr_180px_180px_90px]">
        <input placeholder="Search" className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" />
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Course: All</option></select>
        <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Status: All</option></select>
        <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Filter</button>
      </div>
      <p className="mt-5 py-12 text-center text-[10px] text-[#789096]">No assignments match.</p>
    </div>
  );
}

export function CertificateTemplatesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Certificate templates" addLabel="New template" addHref="/learning/templates/new" />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Certificate templates</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No templates yet. Certificates use MISBA&apos;s standard look.</p>
      </section>
    </div>
  );
}

export function ComplianceTrainingPage() {
  const [drawer, setDrawer] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Compliance training" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Load the standard list</p>
        <p className="mt-2 text-[9px] text-[#91a5aa]">Adds the country&apos;s standard training and brings untouched entries up to date.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Construction","Healthcare","Education","Retail","Legal services","Banking and finance"].map((item) => (
            <label key={item} className="flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked={item === "Retail"} />{item}</label>
          ))}
        </div>
        <button type="button" className="mt-4 h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">Load the standard list</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="flex items-center border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">
          Compliance training
          <button type="button" onClick={() => setDrawer(true)} className="ml-auto h-[28px] rounded-[4px] bg-[#4bad4b] px-2 text-[9px]">+ Add your own</button>
        </header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No compliance training yet.</p>
      </section>
      {drawer && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <button type="button" aria-label="Close" onClick={() => setDrawer(false)} className="absolute inset-0 bg-black/60" />
          <aside role="dialog" aria-modal="true" className="relative h-full w-full max-w-[360px] border-l border-[#15383d] bg-[#08252a]">
            <header className="flex h-[52px] items-center justify-between border-b border-[#15383d] px-4"><h2 className="text-[12px] font-semibold">Add your own</h2><button type="button" onClick={() => setDrawer(false)}><X size={15} /></button></header>
            <div className="space-y-3 p-4">
              <label className="block text-[9px] text-[#91a5aa]">Training<input className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
              <label className="block text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
              <label className="block text-[9px] text-[#91a5aa]">Applies<select className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Every year</option><option>Every two years</option></select></label>
              <label className="block text-[9px] text-[#91a5aa]">Renew every (months)<input defaultValue="12" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
              <label className="block text-[9px] text-[#91a5aa]">Course that covers it<select className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>No course linked</option></select></label>
              <label className="flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />In use</label>
              <details className="border-t border-[#15383d] pt-3 text-[9px]"><summary>More details</summary><label className="mt-3 block text-[#91a5aa]">For<select className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Every company</option><option>Education</option><option>Construction</option></select></label></details>
              <button type="button" onClick={() => setDrawer(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export function LearningSettingsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LearningHeader title="Settings" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Settings</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Remind the learner every (days) while overdue<input defaultValue="3" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Tell the line manager after (days) overdue<input defaultValue="7" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Due soon means within (days)<input defaultValue="7" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Assign the course again (days) before a certificate expires<input defaultValue="30" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Run the nightly work now</p>
        <p className="mt-2 text-[9px] leading-4 text-[#91a5aa]">Every night MISBA expires certificates, assigns renewals, sends reminders and works out scores.</p>
        <button type="button" className="mt-3 h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">Run the nightly work now</button>
      </section>
    </div>
  );
}
