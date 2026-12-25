"use client";

import { useState } from "react";
import {
  HelpCircle,
} from "lucide-react";

function StatusCard({
  title,
  ok,
  children,
}: {
  title: string;
  ok: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
      <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
        <h3 className="text-[12px] font-semibold text-[#f1d46a]">{title}</h3>
        <span className="ml-auto text-[#82989d]">⋮</span>
      </div>
      <div className="flex h-[55px] items-center gap-3 px-4 text-[12px] text-[#a8bbbe]">
        <span
          className={`grid size-5 place-items-center rounded-full ${
            ok ? "bg-[#173f35] text-[#55d69b]" : "bg-[#374930] text-[#a9ce75]"
          }`}
        >
          ✓
        </span>
        {children}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const [setupClosed, setSetupClosed] = useState(false);

  return (
    <div className="mx-auto max-w-[1710px] px-[30px] pb-12 pt-[32px]">
          <div className="flex items-start">
            <div>
              <h1 className="text-[23px] font-semibold tracking-[-0.02em]">Welcome, Shankar</h1>
              <p className="mt-1 text-[11px] text-[#97aeb2]">Rapiderp pvt ltd</p>
            </div>
            <button
              aria-label="Dashboard help"
              className="ml-auto grid size-7 place-items-center text-[#879c9f]"
            >
              <HelpCircle size={18} />
            </button>
          </div>

          {!setupClosed && (
            <section className="mt-[26px] rounded-[8px] border border-[#1b4d67] bg-[linear-gradient(100deg,#0c2f3e,#243b87_53%,#2354c5)] px-[25px] py-[19px]">
              <div className="flex items-start">
                <div>
                  <h2 className="text-[16px] font-semibold">Welcome, Shankar</h2>
                  <p className="mt-2 text-[12px] text-[#d2dde0]">
                    Your company is ready at <strong>Image Infosystem pvt ltd.rapiderp</strong>.
                    Sign in there with <strong>shankar@image.</strong>
                  </p>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="h-[34px] rounded-[5px] bg-white px-4 text-[11px] font-semibold text-[#2c4d73]">
                    Finish setting up
                  </button>
                  <button
                    onClick={() => setSetupClosed(true)}
                    className="h-[34px] rounded-[5px] border border-[#87a3cc] px-4 text-[11px] font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </section>
          )}

          <section className="mt-[20px] rounded-[8px] border border-[#15383d] bg-[#08252a] px-[26px] py-[22px]">
            <h2 className="text-[13px] font-semibold text-[#f1d46a]">Start here</h2>
            <p className="mt-1 text-[11px] text-[#95a8ac]">
              Picked for a general retail business. Each page opens with its how this works guide.
            </p>
            <div className="mt-[14px] grid gap-[14px] md:grid-cols-2 xl:grid-cols-4">
              {[
                ["5 MINUTES", "Add your first product", "A name and a price are enough."],
                ["NEXT", "Add your other shops", "Add 2 or 3 branches & stores."],
                ["YOUR CHOICE", "Import your products", "Download the template, fill it, upload it."],
                ["TEAM", "Add your team", "Each person gets their own role."],
              ].map(([eyebrow, title, description]) => (
                <button
                  key={title}
                  className="min-h-[92px] rounded-[6px] border border-[#173d42] bg-[#061d21] px-[14px] py-[14px] text-left hover:border-[#285c63]"
                >
                  <span className="text-[9px] font-semibold text-[#64b8c5]">{eyebrow}</span>
                  <span className="mt-2 block text-[12px] font-semibold text-[#f1d46a]">{title}</span>
                  <span className="mt-1 block text-[10px] text-[#91a5a9]">{description}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-[10px] text-[#759095]">
              Rapid ERP also emails you on day 1, 3 and 7 of the trial with the next thing worth trying.
              Need a hand? Write to hello@rapid.
            </p>
          </section>

          <p className="mt-[21px] text-[10px] text-[#759095]">
            Drag cards to arrange your dashboard. Saved for you on every device.
          </p>

          <div className="mt-[16px] space-y-[16px]">
            <StatusCard title="Waiting for me" ok>
              Nothing is waiting for your decision.
            </StatusCard>
            <StatusCard title="Needs your attention" ok={false}>
              You&apos;re all caught up. Nothing needs your action right now.
            </StatusCard>
            <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
              <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
                <h3 className="text-[12px] font-semibold text-[#f1d46a]">My day</h3>
                <span className="ml-auto text-[#82989d]">⋮</span>
              </div>
              <div className="grid min-h-[115px] grid-cols-1 md:grid-cols-2">
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-[#d3dedf]">Visits today</p>
                  <div className="mt-3 flex items-center gap-3 text-[10px] text-[#91a4a8]">
                    <span className="grid size-5 place-items-center rounded-full bg-[#173f35] text-[#55d69b]">
                      ✓
                    </span>
                    No visits planned for today.
                    <button className="ml-auto text-[10px] text-[#e6ecec]">Plan visits →</button>
                  </div>
                </div>
                <div className="border-t border-[#15383d] p-4 md:border-l md:border-t-0">
                  <p className="text-[11px] font-semibold text-[#d3dedf]">To-dos due (0)</p>
                  <div className="mt-3 flex items-center gap-3 text-[10px] text-[#91a4a8]">
                    <span className="grid size-5 place-items-center rounded-full bg-[#173f35] text-[#55d69b]">
                      ✓
                    </span>
                    No to-dos due today.
                    <button className="ml-auto text-[10px] text-[#e6ecec]">Open my planner →</button>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
              <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
                <h3 className="text-[12px] font-semibold text-[#f1d46a]">Sales work, everyone</h3>
                <span className="ml-auto text-[#82989d]">⋮</span>
              </div>
              <div className="px-4 py-4">
                <div className="grid gap-3 md:grid-cols-5">
                  {[
                    ["0", "New leads to contact"],
                    ["0", "Overdue to-dos"],
                    ["0", "To-dos today"],
                    ["0", "Visits today"],
                    ["0", "Deals past their close date"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-[5px] border border-[#173d42] bg-[#061d21] px-3 py-3">
                      <p className="text-[19px] font-semibold text-white">{value}</p>
                      <p className="mt-1 text-[9px] text-[#6b9299]">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-[11px] font-semibold text-[#d4dedf]">
                    Open deals by stage
                    <span className="ml-auto text-[9px] font-normal text-[#6c9299]">0 · AED 0.00</span>
                  </div>
                  <p className="mt-2 text-[10px] text-[#8ea1a5]">No open deals yet.</p>
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-semibold text-[#d4dedf]">By person</p>
                  {["Shankar", "akash kumar"].map((person) => (
                    <div
                      key={person}
                      className="mt-3 flex items-start border-b border-[#15383d] pb-3 text-[10px]"
                    >
                      <div>
                        <p className="font-semibold text-[#e1e8e9]">{person}</p>
                        <p className="mt-1 text-[#789096]">
                          New leads to contact: 0 · Overdue to-dos: 0
                        </p>
                      </div>
                      <span className="ml-auto text-[#6c9299]">0 · AED 0.00</span>
                    </div>
                  ))}
                  <button className="mt-3 text-[10px] text-[#e0e9ea]">Open CRM →</button>
                </div>
              </div>
            </section>

            <div className="grid gap-[16px] xl:grid-cols-2">
              <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
                <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
                  <h3 className="text-[12px] font-semibold text-[#f1d46a]">Accounting</h3>
                  <span className="ml-auto text-[#82989d]">⋮</span>
                </div>
                <div className="p-4">
                  <div className="rounded-[5px] border border-[#173d42] bg-[#061d21] px-4 py-4">
                    <p className="text-[20px] font-semibold">1</p>
                    <p className="mt-1 text-[10px] text-[#6d9299]">Drafts waiting to post</p>
                  </div>
                </div>
              </section>

              <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
                <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
                  <h3 className="text-[12px] font-semibold text-[#f1d46a]">Get set up</h3>
                  <span className="ml-auto text-[#82989d]">⋮</span>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-[5px] flex-1 rounded-full bg-[#1d454b]">
                      <div className="h-full w-1/4 rounded-full bg-[#dce7e8]" />
                    </div>
                    <span className="text-[9px] text-[#879da1]">1/4</span>
                  </div>
                  <div className="mt-4 space-y-2">
                    {[
                      "Add your company details and tax number",
                      "Add your stores and warehouses",
                      "Invite your team",
                      "Connect your other systems",
                    ].map((task, index) => (
                      <button
                        key={task}
                        className="flex h-[38px] w-full items-center gap-3 rounded-[5px] border border-[#173d42] bg-[#061d21] px-3 text-left text-[10px] text-[#d2dcde]"
                      >
                        <span
                          className={`grid size-5 place-items-center rounded-full ${
                            index === 2 ? "bg-[#44c888] text-[#06251b]" : "bg-[#17353b]"
                          }`}
                        >
                          {index === 2 ? "✓" : ""}
                        </span>
                        {task}
                        <span className="ml-auto">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
              <div className="flex h-[43px] items-center border-b border-[#15383d] px-4">
                <h3 className="text-[12px] font-semibold text-[#f1d46a]">Recent activity</h3>
                <span className="ml-auto text-[#82989d]">⋮</span>
              </div>
              <div className="px-4 py-3">
                {[
                  ["user.invoice.accepted", "25 Dec 2026, 5:02 PM"],
                  ["journal.create", "25 Dec 2026, 4:58 PM"],
                  ["auth.login", "25 Dec 2026, 4:55 PM"],
                  ["user.invite", "25 Dec 2026, 3:02 PM"],
                  ["user.add", "25 Dec 2026, 3:32 PM"],
                  ["employee.create", "25 Dec 2026, 3:32 PM"],
                ].map(([activity, time]) => (
                  <div
                    key={activity}
                    className="flex h-[28px] items-center border-b border-[#15383d] text-[10px] last:border-0"
                  >
                    <span className="text-[#d2dcde]">{activity}</span>
                    <span className="ml-auto text-[#789096]">{time}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
    </div>
  );
}
