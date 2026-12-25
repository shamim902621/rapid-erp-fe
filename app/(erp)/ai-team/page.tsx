"use client";

import { Sparkles } from "lucide-react";
import {
  AIChiefOfStaffCard,
  AIManagementCard,
  AIPageHeader,
  CompanyGoalsCard,
  HierarchyConnector,
  MarketingHeadDetails,
  MarketingHeadPanel,
} from "./components";

export default function AITeamPage() {
  return (
    <div className="mx-auto max-w-[1710px] px-[30px] pb-12 pt-[32px] text-white">
          <AIPageHeader />

          <div className="mt-[26px]">
            <MarketingHeadPanel />
          </div>

          <div className="mt-[20px]">
            <CompanyGoalsCard />
          </div>

          <div className="mt-[22px] w-full max-w-[1236px]">
            <AIManagementCard />
            <HierarchyConnector />
            <AIChiefOfStaffCard />
          </div>

          <div className="mt-[22px]">
            <MarketingHeadDetails />
          </div>

          <section className="mt-[16px] rounded-[8px] border border-[#15383d] bg-[#08252a] px-[26px] py-[22px]">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Supervisor</p>
            <p className="mt-2 text-[10px] leading-5 text-[#9aa6b5]">
              Checks every hour for stuck work, reminds you of questions left waiting, reports work
              blocked on AI credit, sets aside work that stopped halfway and starts again an agent
              that went silent. It never approves, spends or deletes.
            </p>
            <p className="mt-2 text-[10px] text-[#9aa6b5]">
              Nothing needed its help in the last seven days.
            </p>
          </section>

          <div className="mt-[26px]">
            <h2 className="text-[14px] font-semibold text-[#e8edf4]">
              Every question from every agent
            </h2>
            <p className="mt-1 text-[10px] text-[#9aa6b5]">
              Questions from all departments in one place, the oldest first. You only see the ones
              your rights allow you to answer.
            </p>
          </div>

          <section className="mt-[16px] rounded-[8px] border border-[#15383d] bg-[#08252a] px-[26px] py-[22px]">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-[7px] bg-[#dbe4e8] text-[#5f7180]">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="text-[9px] font-semibold text-[#9aa6b5]">YOUR AI TEAM</p>
                <p className="mt-1 text-[12px] font-semibold text-[#e8edf4]">
                  Good evening, Shankar
                </p>
                <p className="mt-1 text-[10px] text-[#9aa6b5]">
                  Nothing needs your answer right now. This week your agents did 0 things for the team.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-4">
              {[
                ["Waiting for you", "0"],
                ["Done this week", "0"],
                ["Acted on by people", "0"],
                ["Time saved this week", "0 h 0 min"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[9px] text-[#778493]">{label}</p>
                  <p className="mt-1 text-[15px] font-semibold text-[#e8edf4]">{value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-[16px] rounded-[8px] border border-[#15383d] bg-[#08252a] px-[26px] py-[22px]">
            <div className="flex items-center">
              <div>
                <p className="text-[12px] font-semibold text-[#e8edf4]">
                  Your agents are not working yet
                </p>
                <p className="mt-1 text-[10px] text-[#9aa6b5]">
                  Switch on an agent and choose who it works for. The ones marked Start here are a
                  good first step.
                </p>
              </div>
              <button className="ml-auto h-8 rounded-[5px] bg-[#42ad49] px-3 text-[10px] font-semibold">
                Set up agents
              </button>
            </div>
          </section>

          <section className="mt-[16px] rounded-[8px] border border-[#15383d] bg-[#08252a] px-[26px] py-[22px]">
            <p className="text-[11px] font-semibold text-[#e8edf4]">Needs your answer</p>
            <p className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3 text-[10px] text-[#97aeb2]">
              All clear. Your agents will tell you when something needs you.
            </p>
            <p className="mt-4 text-[11px] font-semibold text-[#e8edf4]">Done for you lately</p>
            <p className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3 text-[10px] text-[#97aeb2]">
              Nothing yet. When your agents are on, what they do for you shows here.
            </p>
            <div className="mt-4 flex gap-5 text-[10px] text-[#e8edf4]">
              <button>See the full impact →</button>
              <button>Manage agents →</button>
            </div>
          </section>
    </div>
  );
}
