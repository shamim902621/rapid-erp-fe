"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  Sparkles,
  X,
} from "lucide-react";

export function MarketingHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-start">
      <div>
        <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Marketing</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action && (
        <button
          onClick={onAction}
          className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
        >
          + {action}
        </button>
      )}
    </div>
  );
}

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, value]) => (
        <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] px-4 py-3">
          <p className="text-[10px] text-[#789096]">{label}</p>
          <p className="mt-1 text-[16px] font-semibold">{value}</p>
        </section>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[11px] font-semibold text-[#f1d46a]">{title}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Drawer({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/55">
      <section className="absolute right-0 top-0 h-full w-full max-w-[390px] overflow-y-auto border-l border-[#15383d] bg-[#08252a] p-5 shadow-2xl">
        <div className="flex items-center">
          <h2 className="text-[14px] font-semibold">{title}</h2>
          <button aria-label="Close" onClick={onClose} className="ml-auto text-[#91a5aa]">
            <X size={18} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block text-[10px] text-[#dce5e6]">
      {label}
      <input
        type={type}
        className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]"
      />
    </label>
  );
}

function CampaignTabs({ active }: { active: string }) {
  const tabs = [
    ["All campaigns", "/marketing/campaigns"],
    ["Calendar", "/marketing/calendar"],
    ["Paid ads", "/marketing/team/ads"],
    ["Ads in campaigns", "/marketing/ads"],
    ["Budget", "/marketing/budget"],
    ["How campaigns did", "/marketing/analyst"],
  ];

  return (
    <div className="mt-5 flex flex-wrap gap-5 border-b border-[#15383d]">
      {tabs.map(([label, href]) => (
        <Link
          key={label}
          href={href}
          className={`pb-3 text-[10px] ${active === label ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

function CampaignSidebar() {
  return (
    <aside className="space-y-5">
      <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-start gap-3">
          <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#ff4f85,#8d35c8)]" />
          <div>
            <p className="text-[9px] font-semibold text-[#789096]">LATEST CAMPAIGN</p>
            <p className="mt-1 text-[10px] font-semibold">No campaigns yet</p>
          </div>
        </div>
        <p className="mt-4 text-[9px] leading-4 text-[#789096]">
          Campaigns are shown here when a plan has paid items in force.
        </p>
        <Link
          href="/marketing/campaigns/new"
          className="mt-4 flex h-[34px] w-full items-center justify-center rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
        >
          + New campaign
        </Link>
        <Link
          href="/marketing"
          className="mt-3 flex h-[34px] w-full items-center justify-center rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold"
        >
          Plan next week
        </Link>
      </section>
      <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
        <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
          <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
          <div>
            <p className="text-[10px] font-semibold">Switch on paid AI</p>
            <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
          </div>
        </div>
      </section>
    </aside>
  );
}

function CampaignShell({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Campaigns" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <CampaignSidebar />
        <main className="min-w-0">
          <Metrics items={[["Live campaigns", "0"], ["Drafts", "0"], ["Waiting approval", "0"], ["Posts sent - 7 days", "0"]]} />
          <CampaignTabs active={active} />
          {children}
        </main>
      </div>
    </div>
  );
}

export function MarketingHomePage() {
  const [tab, setTab] = useState("Today");
  const steps = [
    ["Switch on AI for your company", "The agents write and research with paid AI, paid from your company's AI credit.", "In MISBA: Settings > AI: switch AI on, accept the AI terms, allow the marketing features, and add credit."],
    ["Choose how the agents work", "Choose for each agent. Each agent follows its own setting on Settings > Agents (ask first, act alone or never)."],
    ["Set your goals", "Set your marketing goals so the agents know what to work toward."],
    ["Research your market", "The agents research your market and competitors before they plan or write."],
    ["Tell MISBA about your business", "Give the agents the facts about your business, products, customers and market."],
    ["Set your brand guidelines", "Tell MISBA about your brand voice, colours, words to avoid and the style it should use."],
    ["Name at least 3 competitors", "Add the competitors the agents should watch and compare."],
    ["Connect your social media and accounts", "Connect the channels and accounts the agents should work with."],
    ["Connect Google Analytics and Search Console", "Connect your website data so the agents can measure and improve marketing."],
    ["Approve a marketing plan", "Review and approve the plan before the agents begin work."],
    ["Switch the marketing agents on", "Turn on the agents you want to use for your marketing."],
    ["Plan your first week", "The agents prepare your first week of posts and campaigns."],
  ];

  const getStarted = (
    <div className="mt-5">
      <p className="text-[10px] leading-4 text-[#789096]">
        The steps that let MISBA&apos;s AI agents run your marketing: tell them about your business,
        set your brand, approve a plan, connect your channels and switch the agents on. Each step
        says what to do here and what you need outside MISBA.
      </p>
      <p className="mt-3 text-[10px] font-semibold text-[#f1d46a]">0/12 steps done</p>
      <div className="mt-5 space-y-2">
        {steps.map(([title, description, location], index) => (
          <section
            key={title}
            className={`rounded-[7px] border border-[#15383d] bg-[#08252a] ${
              index === 0 ? "p-4" : "px-4 py-3"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="size-4 rounded-full border-2 border-[#789096]" />
              <p className="text-[10px] font-semibold text-[#dce5e6]">
                {index + 1}. {title}
              </p>
              {index === 0 ? (
                <span className="ml-auto rounded-[4px] bg-[#1d3d43] px-2 py-1 text-[8px] text-[#f1d46a]">
                  Do this now
                </span>
              ) : (
                <span className="ml-auto text-[9px] text-[#789096]">Open</span>
              )}
            </div>
            {index === 0 && (
              <div className="ml-7 mt-3">
                <p className="text-[10px] leading-4 text-[#789096]">{description}</p>
                <p className="mt-2 text-[10px] leading-4 text-[#789096]">{location}</p>
                <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
                  Do this step now
                </button>
              </div>
            )}
            {index === 7 && (
              <div className="ml-7 mt-3 space-y-1 text-[9px] leading-4 text-[#789096]">
                <p><b className="text-[#dce5e6]">Instagram:</b> Can be connected now</p>
                <p>An Instagram professional account (business or creator).</p>
                <p><b className="text-[#dce5e6]">Facebook:</b> Can be connected now</p>
                <p>A Facebook Page you manage. If your business portfolio is Meta Business Suite.</p>
                <p><b className="text-[#dce5e6]">TikTok:</b> Not offered yet. MISBA is setting up.</p>
                <p><b className="text-[#dce5e6]">X:</b> Not offered yet.</p>
                <p><b className="text-[#dce5e6]">Snapchat:</b> Coming soon.</p>
                <p><b className="text-[#dce5e6]">LinkedIn:</b> Can be connected now.</p>
                <p><b className="text-[#dce5e6]">Google Ads:</b> Can be connected now.</p>
                <p><b className="text-[#dce5e6]">Meta ads:</b> Can be connected now.</p>
              </div>
            )}
          </section>
        ))}
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">How your agents work now</p>
        <p className="mt-2 text-[10px] leading-4 text-[#789096]">
          Choose for each agent. Each agent follows its own setting on Settings &gt; Agents
          (ask first, act alone or never).
        </p>
      </section>
    </div>
  );

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Home" action="Plan next week" />
      <div className="mt-5 flex gap-5 border-b border-[#15383d]">
        {["Today", "Get started"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
          >
            {item}
          </button>
        ))}
      </div>
      {tab === "Get started" ? getStarted : (
        <>
          <Metrics items={[["New leads", "0"], ["Posts published", "0"], ["People reached", "0"], ["Link clicks", "0"]]} />
          <div className="mt-5 grid gap-3 xl:grid-cols-[1fr_1fr_1fr]">
            <Panel title="This week">
              <p className="text-[10px] text-[#789096]">Next week has no posts yet.</p>
              <p className="mt-3 text-[10px] text-[#789096]">Posts published: 0</p>
              <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Plan next week</button>
            </Panel>
            <Panel title="Details">
              <p className="mt-10 text-center text-[10px] text-[#789096]">Nothing is planned for this week yet.</p>
            </Panel>
            <Panel title="Next steps">
              <p className="text-[10px] text-[#789096]">Switch on paid AI</p>
              <p className="mt-3 text-[10px] text-[#789096]">Hire your Marketing Head</p>
            </Panel>
          </div>
        </>
      )}
    </div>
  );
}

export function MarketingTeamPage() {
  const [tab, setTab] = useState("Approvals");
  const tabs = ["Approvals", "This week", "Tasks", "Marketing plan", "Results", "Your team", "Head and hiring", "Playbook", "Cost", "About"];

  const teamCard = (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <div className="flex items-start gap-3">
        <span className="grid size-10 place-items-center rounded-[7px] bg-[#6236d7] text-white">
          <Sparkles size={18} />
        </span>
        <div>
          <p className="text-[9px] font-semibold text-[#789096]">YOUR AI TEAM</p>
          <p className="mt-1 text-[11px] font-semibold">Your Marketing Head is not hired yet</p>
          <span className="mt-2 inline-block rounded-full bg-[#f7df9a] px-3 py-1 text-[9px] font-semibold text-[#503500]">Not hired</span>
        </div>
      </div>
      <div className="mt-4 space-y-3 text-[10px] text-[#789096]">
        <p>Questions waiting <span className="ml-2 text-[#dce5e6]">0</span></p>
        <p>Open tasks <span className="ml-2 text-[#dce5e6]">0</span></p>
        <p>Playbook rules <span className="ml-2 text-[#dce5e6]">0</span></p>
      </div>
      <button className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">Open approvals</button>
      <div className="mt-4 border-t border-[#15383d] pt-4">
        <p className="text-[10px] font-semibold">This week</p>
        <p className="mt-2 text-[10px] text-[#789096]">Your team</p>
      </div>
    </section>
  );

  const nextSteps = (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
      <div className="mt-3 space-y-3">
        <div className="flex items-center gap-3">
          <span className="size-4 rounded-full border-2 border-[#ff8a3d]" />
          <div><p className="text-[10px] font-semibold">Switch on paid AI</p><p className="text-[8px] text-[#ff8a3d]">Stops the whole team</p></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="size-4 rounded-full border-2 border-[#6d58df]" />
          <div><p className="text-[10px] font-semibold">Hire your Marketing Head</p><p className="text-[8px] text-[#789096]">Today</p></div>
        </div>
      </div>
    </section>
  );

  const approvals = (
    <div className="space-y-4">
      <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-[7px] bg-[#dce5e6] text-[#5f7180]">
            <Sparkles size={18} />
          </span>
          <div>
            <p className="text-[9px] font-semibold text-[#789096]">YOUR MARKETING ASSISTANT</p>
            <p className="mt-1 text-[12px] font-semibold">Good evening, Shankar</p>
            <p className="mt-1 text-[10px] text-[#789096]">
              Nothing needs your answer right now. This week your agents did 0 things for the team.
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[["Waiting for you", "0"], ["Done this week", "0"], ["Acted on by people", "0"], ["Time saved this week", "0 h 0 min"]].map(([label, value]) => (
            <div key={label}>
              <p className="text-[9px] text-[#789096]">{label}</p>
              <p className="mt-1 text-[15px] font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <div>
            <p className="text-[11px] font-semibold text-[#f1d46a]">Your agents are not working yet</p>
            <p className="mt-2 text-[10px] text-[#789096]">
              Switch on an agent and choose who it works for. The ones marked Start here are a good first step.
            </p>
          </div>
          <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
            Set up agents
          </button>
        </div>
      </section>
      <Panel title="Needs your answer">
        <div className="flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
          <span className="text-[#789096]">⌾</span>
          <p className="text-[10px] text-[#789096]">All clear. Your agents will tell you when something needs you.</p>
        </div>
      </Panel>
      <Panel title="Done for you lately">
        <p className="text-[10px] text-[#789096]">
          Nothing yet. When your agents are on, what they do for you shows here.
        </p>
      </Panel>
    </div>
  );

  const thisWeek = (
    <div className="space-y-4">
      <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">This week</p>
        <p className="mt-2 text-[10px] leading-4 text-[#789096]">
          Review what the agents have done this week and what is still waiting for you.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {[["Posts published", "0"], ["Pieces scheduled", "0"], ["Questions waiting", "0"], ["Tasks completed", "0"]].map(([label, value]) => (
            <div key={label} className="rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <p className="text-[15px] font-semibold">{value}</p>
              <p className="mt-1 text-[9px] text-[#789096]">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <Panel title="This week&apos;s activity">
        <p className="text-[10px] text-[#789096]">No agent activity for this week yet.</p>
      </Panel>
      <Panel title="Waiting for you">
        <p className="text-[10px] text-[#789096]">Nothing is waiting for your answer.</p>
      </Panel>
    </div>
  );

  const tasks = (
    <div className="space-y-4">
      <Panel title="This team&apos;s goals">
        <p className="text-[10px] text-[#789096]">Why this team works. Every task is agents do points to a goal, so you can see why it was done.</p>
        <p className="mt-3 text-[10px] text-[#789096]">No goals yet. Add one so every task shows why it exists.</p>
      </Panel>
      <p className="text-[10px] text-[#789096]">Every piece of agent work is a task with one owner (the agent). What waits for you means first; a blocked task says what it waits for.</p>
      <div className="grid gap-3 md:grid-cols-5">
        {["Waiting for you", "To do", "Working", "Blocked", "Done (14 days)"].map((label) => (
          <div key={label} className="rounded-[5px] border border-[#15383d] bg-[#08252a] p-3"><p className="text-[10px] font-semibold">{label}</p><p className="mt-2 text-[15px] font-semibold">0</p><p className="mt-2 text-[9px] text-[#789096]">Nothing here.</p></div>
        ))}
      </div>
    </div>
  );

  const plan = (
    <div className="space-y-4">
      <p className="text-[10px] leading-4 text-[#789096]">Where the marketing is going for the next 30 days: positioning, what is for the content pillars, how often each channel is used, twelve weekly themes and the targets.</p>
      <Panel title="The plan in force"><p className="text-[10px] text-[#789096]">No plan is in force yet.</p></Panel>
      <Panel title="Draft with AI">
        <p className="text-[10px] text-[#789096]">The AI reads your company&apos;s facts and writes a draft for you to check. Nothing is approved by itself.</p>
        <p className="mt-2 text-[10px] text-[#ff9d45]">Agents are part of the AI add-on.</p>
        <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Write a plan by hand</button>
      </Panel>
      <Panel title="Drafts"><p className="text-[10px] text-[#789096]">No drafts.</p></Panel>
    </div>
  );

  const results = (
    <div className="space-y-4">
      <Panel title="Marketing scorecard">
        <p className="text-[10px] leading-4 text-[#789096]">Each month your Marketing Head reports with evidence: what was done, what it bought, what it thought, what it can learn, and what it will change.</p>
        <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Write last month&apos;s scorecard now</button>
      </Panel>
      <Panel title="Your KPIs">
        <p className="text-[10px] text-[#789096]">The numbers you judge marketing on. Set a target for each and MISBA measures it from your own records.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Field label="Measure" /><Field label="Target" /><Field label="By (for levels such as the website score)" /><Field label="Name (optional)" />
        </div>
        <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save the KPI</button>
      </Panel>
      <Panel title="Monthly marketing review">
        <p className="text-[10px] leading-4 text-[#789096]">Once a month your Marketing Head reviews marketing against your goals and proposes targets, where to move budget and effort.</p>
        <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Write this month&apos;s review now</button>
      </Panel>
      <Panel title="Is the team getting better? Weekly quality">
        <p className="text-[10px] leading-4 text-[#789096]">For each week the agents wrote: how many posts you approved as they were, changed first, or turned down.</p>
      </Panel>
    </div>
  );

  const yourTeam = (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {[
        ["Comments", "Reads new comments under your own posts on the accounts you connected."],
        ["Paid ads", "Once your Google Ads account is connected, it reads the account every few hours."],
        ["Website check", "Every week it reads your website the way a search engine does."],
        ["Web analytics", "Once Google is connected, it reads your Google Analytics figures."],
      ].map(([title, description]) => (
        <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] font-semibold">{title} agent <span className="text-[#789096]">Off</span></p>
          <p className="mt-3 text-[10px] leading-4 text-[#789096]">{description}</p>
          <div className="mt-4 flex gap-2"><button className="h-[30px] rounded-[5px] bg-[#4bad4b] px-3 text-[10px] font-semibold">Switch on</button><button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Settings</button></div>
        </section>
      ))}
    </div>
  );

  const head = (
    <Panel title="The Marketing Head (CMO) you want">
      <p className="text-[10px] leading-4 text-[#789096]">Describe the head this team should have: the traits and market it knows, how senior and how bold. The head then proposes its team and an agent for each hire.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Field label="Industry and trade" /><Field label="Market" /><Field label="Languages" /><Field label="Seniority" /><Field label="Style" /><Field label="Focus (optional)" />
      </div>
      <label className="mt-4 block text-[10px]">Must never (optional)<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
      <label className="mt-4 block text-[10px]">Job description (optional)<textarea rows={5} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
      <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save and see the proposed team</button>
    </Panel>
  );

  const playbook = (
    <div className="space-y-4">
      <Panel title="This team&apos;s playbook">
        <p className="text-[10px] text-[#789096]">The standing rules every agent of this team follows, sent with each piece of work.</p>
        <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-4">
          <p className="text-[10px] font-semibold">The coach (suggests rules)</p>
          <p className="mt-2 text-[10px] leading-4 text-[#789096]">Off unless you switch it on. Once a week it counts why no marketing posts had to be rewritten.</p>
        </div>
      </Panel>
      <p className="text-[10px] text-[#789096]">No rules yet. They appear when you turn something down with a reason, or you can add your own.</p>
    </div>
  );

  const cost = (
    <div className="space-y-4">
      <p className="text-[10px] leading-4 text-[#789096]">What each agent&apos;s AI work cost this month (your company&apos;s calendar month), against its budget.</p>
      <Panel title="This team this month">
        <p className="text-[15px] font-semibold">$0.00</p>
        <p className="mt-2 text-[10px] text-[#789096]">No team budget: each agent&apos;s own budget applies.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {["Comment reply agent", "Paid ads agent", "Website check (SEO) agent", "Web analytics agent"].map((name) => (
            <div key={name} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3"><p className="text-[10px] font-semibold">{name}</p><p className="mt-2 text-[15px] font-semibold">$0.00</p><p className="mt-2 text-[9px] text-[#789096]">0 thing(s) done this month</p></div>
          ))}
        </div>
      </Panel>
    </div>
  );

  const about = (
    <div className="space-y-4">
      <Panel title="How your AI marketing team works">
        <ol className="list-decimal space-y-3 pl-5 text-[10px] leading-4 text-[#789096]">
          <li><b className="text-[#dce5e6]">What it needs from you first</b><br />Five things, once: your brand profile, what you sell and who buys it, your brand guidelines, logo, colours, words to avoid, market research, one click.</li>
          <li><b className="text-[#dce5e6]">What it reads every week</b><br />Before it writes a week of posts it reads your profile and guidelines, the plan, your approved plan, and your own posts.</li>
          <li><b className="text-[#dce5e6]">The head plans, assigns and reviews</b><br />The Marketing Head picks the work, gives the writing to the marketing agent and the articles to the content agent.</li>
          <li><b className="text-[#dce5e6]">Practice mode first</b><br />A newly hired agent starts in practice mode. It only read and writes, nothing is made or posted.</li>
        </ol>
      </Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="What this team does"><p className="text-[10px] leading-4 text-[#789096]">Plans your marketing, writes posts and articles from your brand profile, guidelines and plan.</p></Panel>
        <Panel title="Who does what"><p className="text-[10px] leading-4 text-[#789096]">The head of the team: Marketing Head (CMO). Plans the month and the week, briefs each marketing agent.</p></Panel>
        <Panel title="How you give them instructions"><p className="text-[10px] leading-4 text-[#789096]">Through your brand profile, brand guidelines and the approved marketing plan.</p></Panel>
        <Panel title="What the agents never do"><p className="text-[10px] leading-4 text-[#789096]">Closed list: an agent only does what is listed here.</p></Panel>
      </div>
    </div>
  );

  const content: Record<string, React.ReactNode> = {
    Approvals: approvals,
    "This week": thisWeek,
    Tasks: tasks,
    "Marketing plan": plan,
    Results: results,
    "Your team": yourTeam,
    "Head and hiring": head,
    Playbook: playbook,
    Cost: cost,
    About: about,
  };

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="AI team" />
      <Metrics items={[["Agents at work", "0 / 4"], ["Questions waiting", "0"], ["Open tasks", "0"], ["Playbook rules", "0"]]} />
      <div className="mt-5 flex flex-wrap gap-5 border-b border-[#15383d]">
        {tabs.map((item) => (
          <button key={item} onClick={() => setTab(item)} className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}>{item}</button>
        ))}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">{teamCard}{nextSteps}</aside>
        <main>{content[tab]}</main>
      </div>
    </div>
  );
}

export function CampaignsPage() {
  return (
    <CampaignShell active="All campaigns">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="flex h-[52px] items-center border-b border-[#15383d] px-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Latest campaign</p>
          <Link href="/marketing/campaigns/new" className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 py-2 text-[10px] font-semibold">+ New campaign</Link>
        </div>
        <div className="grid grid-cols-7 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]">
          <span>NUMBER</span><span>NAME</span><span>GOAL</span><span>CHANNELS</span><span>TOTAL BUDGET</span><span>DATES</span><span>STATUS</span>
        </div>
        <p className="py-8 text-center text-[10px] text-[#789096]">No campaigns yet.</p>
      </section>
    </CampaignShell>
  );
}

export function CampaignWizardPage() {
  const [step, setStep] = useState(0);
  const steps = ["Goal", "Platforms", "Budget and dates", "Audience", "Content"];
  const goals = ["Awareness", "Reach", "Website traffic", "Engagement", "Lead generation", "Messages", "Sales", "Store visits", "Video views"];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Campaigns" />
      <Metrics items={[["Live campaigns", "0"], ["Drafts", "0"], ["Waiting approval", "0"], ["Posts sent - 7 days", "0"]]} />
      <div className="mt-5 flex flex-wrap gap-2">
        {steps.map((item, index) => (
          <button key={item} onClick={() => setStep(index)} className={`h-[30px] rounded-full px-3 text-[10px] ${step === index ? "bg-[#dce5e6] text-[#10242a]" : "border border-[#15383d]"}`}>{index + 1}. {item}</button>
        ))}
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        {step === 0 && (
          <>
            <p className="text-[11px] font-semibold">What do you want this campaign to do?</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {goals.map((goal) => <button key={goal} className="rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3 text-left text-[10px]">{goal}</button>)}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="text-[11px] font-semibold">Where should it run?</p>
            <p className="mt-2 text-[10px] text-[#789096]">Only the platforms that can serve “Sales” are shown.</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {["Facebook", "Instagram", "X", "LinkedIn", "TikTok", "Snapchat", "Google Business Profile", "Email", "SMS", "WhatsApp"].map((platform) => (
                <label key={platform} className="flex items-center gap-2 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3 text-[10px]"><input type="checkbox"/>{platform}</label>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Start date" type="date"/><Field label="End date" type="date"/><Field label="Total budget"/><Field label="Daily budget"/>
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Audience"/><Field label="Country"/><Field label="Age from" type="number"/><Field label="Age to" type="number"/>
          </div>
        )}
        {step === 4 && (
          <div className="space-y-4">
            <Field label="Campaign name"/><label className="block text-[10px]">Post text<textarea rows={5} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
          </div>
        )}
        <div className="mt-5 flex gap-3">
          {step > 0 && <button onClick={() => setStep(step - 1)} className="h-[34px] rounded-[5px] border border-[#15383d] px-4 text-[10px]">Back</button>}
          <button onClick={() => setStep(Math.min(step + 1, steps.length - 1))} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">{step === steps.length - 1 ? "Create" : "Next"}</button>
        </div>
      </section>
    </div>
  );
}

export function CalendarPage() {
  const days = [30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3];
  return (
    <CampaignShell active="Calendar">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center"><p className="text-[11px] font-semibold">December 2026</p><div className="ml-auto flex gap-2"><button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Previous month</button><button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">This month</button><button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Next month</button></div></div>
        <div className="mt-4 grid grid-cols-7 gap-px overflow-hidden rounded-[5px] bg-[#15383d]">
          {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day) => <div key={day} className="bg-[#08252a] px-2 py-2 text-[9px]">{day}</div>)}
          {days.map((day, index) => <div key={`${day}-${index}`} className="min-h-[74px] bg-[#061d21] px-2 py-2 text-[9px] text-[#789096]">{day}</div>)}
        </div>
      </section>
    </CampaignShell>
  );
}

export function AdsPage() {
  return (
    <CampaignShell active="Paid ads">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Paid ads (Google Ads and Meta ads)</p>
        <p className="mt-3 text-[10px] leading-4 text-[#789096]">
          Run Google search ads and Facebook or Instagram ads from MISBA, with your own ad accounts and your own money.
          Inside MISBA, you set the campaign and the money. MISBA will not take your money.
        </p>
        <ul className="mt-3 space-y-1 text-[10px] leading-4 text-[#789096]">
          <li>Nothing is created in Google Ads or Meta until you press Create, and it is always created paused.</li>
          <li>Nothing is spent until a person with the right to spend presses Start.</li>
          <li>Every campaign&apos;s daily budget stays within your daily limit, and every campaign is shown only in your own country.</li>
          <li>When the most paid campaign is not enough, MISBA never creates a second campaign and tells you what to do.</li>
          <li>MISBA never changes campaigns it did not create, and never pays for ads.</li>
        </ul>
        <Panel title="Your Google Ads account">
          <p className="text-[10px] font-semibold">Before you connect: what you need</p>
          <p className="mt-2 text-[10px] leading-4 text-[#789096]">
            MISBA connects to your own accounts. Have these ready first, then press Connect and sign in.
          </p>
          <p className="mt-3 text-[10px] leading-4 text-[#789096]">
            A Google Ads account with billing set up, that you manage, and the Google Page your ads will speak for.
            You will type the ad account number (act_...) from your Google Ads Manager.
          </p>
          <p className="mt-3 text-[10px] leading-4 text-[#789096]">Don&apos;t have one yet?</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[10px] leading-4 text-[#789096]">
            <li>Sign up at ads.google.com. You can create the account without making a campaign.</li>
            <li>In billing, choose your billing country and add a payment method.</li>
            <li>If someone else created the account, ask its Admin to give you Standard or Admin access.</li>
          </ol>
          <p className="mt-3 text-[9px] text-[#789096]">Official help</p>
          <p className="mt-1 text-[9px] text-[#789096]">Sign in with the same account that holds these. MISBA never sees your password.</p>
          <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect Google Ads</button>
        </Panel>
        <Panel title="Meta ads (Facebook and Instagram)">
          <p className="text-[10px] font-semibold">Before you connect: what you need</p>
          <p className="mt-2 text-[10px] leading-4 text-[#789096]">
            MISBA connects to your own accounts. Have these ready first, then press Connect and sign in.
          </p>
          <p className="mt-3 text-[10px] leading-4 text-[#789096]">
            An active Meta ad account with a payment method that you manage, and the Facebook Page your ads will speak for.
            You will type the ad account number (act_...) from Meta Ads Manager.
          </p>
          <p className="mt-3 text-[9px] text-[#789096]">Official help</p>
          <p className="mt-1 text-[9px] text-[#789096]">Sign in with the same account that holds these. MISBA never sees your password.</p>
          <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect Meta</button>
        </Panel>
      </section>
    </CampaignShell>
  );
}

export function AdsInCampaignsPage() {
  return (
    <CampaignShell active="Ads in campaigns">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Total ad budgets (all campaigns): AED 0.00</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          Ad money is paid by your company directly to each platform once ads are connected stage (14). MISBA never holds it.
        </p>
        <div className="mt-4 grid grid-cols-5 border-b border-[#15383d] pb-3 text-[9px] font-semibold text-[#789096]">
          <span>CAMPAIGN</span>
          <span>CHANNEL</span>
          <span>TOTAL BUDGET</span>
          <span>DATES</span>
          <span>STATUS</span>
        </div>
        <p className="py-8 text-center text-[10px] text-[#789096]">No ads yet.</p>
      </section>
    </CampaignShell>
  );
}

export function BudgetPage() {
  return (
    <CampaignShell active="Budget">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] text-[#789096]">Propose a budget for the upcoming months. The total is split by how your own sales rose and fell through the year.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <Field label="Start month"/><Field label="Months"/><Field label="Growth on last year's spend (%)"/><Field label="Total budget (optional)"/>
        </div>
        <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Show the plan</button>
        <Panel title="Saved plans"><p className="text-[10px] text-[#789096]">No saved plans yet.</p></Panel>
      </section>
    </CampaignShell>
  );
}

export function AnalystPage() {
  return (
    <CampaignShell active="How campaigns did">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] leading-4 text-[#789096]">Your Marketing Head reads your campaign results, and the AI analyst reads the figures and tells you what to do next.</p>
        <p className="mt-8 text-center text-[10px] text-[#789096]">No campaign with spend or leads in this period.</p>
      </section>
    </CampaignShell>
  );
}

export function ArticlesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Articles" />
      <Metrics items={[["Drafts", "0"], ["Approved", "0"], ["Published", "0"], ["Your keywords", "0"]]} />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <div className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-center gap-3">
              <span className="size-10 rounded-[7px] bg-[#12a3b1]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">LATEST ARTICLE</p>
                <p className="mt-1 text-[10px] font-semibold">No articles yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Articles are written when the plan has organic items in force.
            </p>
            <button className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">
              Marketing plan
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </div>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] leading-4 text-[#789096]">
            What the content agent writes for your website from the approved plan&apos;s organic items:
            problem-solving guides, comparison pages and free tool briefs, in English and Arabic.
            Every article is a draft until you approve it. Once approved, MISBA publishes it on your website
            when it is connected (misba.ai or WordPress). Publish on my website, or by itself when you
            choose MISBA&apos;s AI team. Otherwise you publish it yourself.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {["Draft", "Approved", "Published", "Plan items without an article"].map((label) => (
              <div key={label} className="rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
                <p className="text-[15px] font-semibold">0</p>
                <p className="mt-1 text-[9px] text-[#789096]">{label}</p>
              </div>
            ))}
          </div>
          <Panel title="What the plan still needs">
            <p className="text-[10px] leading-4 text-[#789096]">
              Organic items of the plan in force that have no article yet. The content agent drafts them
              one by one when it is on.
            </p>
            <p className="mt-2 text-[10px] leading-4 text-[#789096]">
              Every organic item of the plan in force has its article, or no plan with organic items is in force.
            </p>
          </Panel>
          <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">All articles</p>
            <div className="mt-4 grid grid-cols-5 border-b border-[#15383d] pb-3 text-[9px] font-semibold text-[#789096]">
              <span>TITLE</span>
              <span>KIND</span>
              <span>STATUS</span>
              <span>WORDS</span>
              <span>DRAFTED</span>
            </div>
            <p className="py-8 text-center text-[10px] text-[#789096]">No articles yet.</p>
          </section>
        </section>
      </div>
    </div>
  );
}

export function CreativePage() {
  const [tab, setTab] = useState("Picture designs");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Creative" />
      <Metrics items={[["Designs", "0"], ["Pictures and videos", "0"], ["Posts sent - 7 days", "0"], ["Drafts", "0"]]} />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#6d58df,#a647d8)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">LATEST DESIGN</p>
                <p className="mt-1 text-[10px] font-semibold">No designs yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Designs are shown here when a plan has creative items in force.
            </p>
            <button
              type="button"
              onClick={() => setTab("Write a post")}
              className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
            >
              Write a post
            </button>
            <button
              type="button"
              onClick={() => setTab("Picture library")}
              className="mt-3 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold"
            >
              Picture library
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <div className="flex gap-5 border-b border-[#15383d]">
            {["Picture designs", "Write a post", "Picture library"].map((item) => <button key={item} onClick={() => setTab(item)} className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}>{item}</button>)}
          </div>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">New design</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <Field label="Name"/><label className="text-[10px]">Size<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Square post (1080 × 1080)</option></select></label><label className="text-[10px]">Layout<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Photo with words</option></select></label>
            </div>
            <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Start the design</button>
            <Panel title="Your designs"><p className="text-[10px] text-[#789096]">No designs yet.</p></Panel>
          </section>
        </main>
      </div>
    </div>
  );
}

function JourneyTabs({ active }: { active: string }) {
  const tabs = [
    ["Journeys", "/marketing/journeys"],
    ["Messages to send", "/marketing/journeys/messages"],
    ["Replies", "/marketing/journeys/replies"],
    ["Ad audiences", "/marketing/journeys/audiences"],
    ["Settings", "/marketing/journeys/settings"],
  ];
  return (
    <div className="mt-5 flex flex-wrap gap-5 border-b border-[#15383d]">
      {tabs.map(([label, href]) => (
        <Link key={label} href={href} className={`pb-3 text-[10px] ${active === label ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}>
          {label}
        </Link>
      ))}
    </div>
  );
}

function JourneyShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Journeys" action="New journey" />
      <Metrics items={[["Live journeys", "0"], ["People on a journey", "0"], ["Reached the goal - 30 days", "0"], ["Drafts", "0"]]} />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-center gap-3">
              <span className="size-10 rounded-[7px] bg-[#12a3b1]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">LATEST JOURNEY</p>
                <p className="mt-1 text-[10px] font-semibold">No journeys yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Start one from a ready path below or from a blank one.
            </p>
            <Link href="/marketing/journeys/new/welcome" className="mt-4 flex h-[34px] items-center justify-center rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">
              New journey
            </Link>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="size-4 rounded-full border-2 border-[#ff8a3d]" />
              <div><p className="text-[10px] font-semibold">Switch on paid AI</p><p className="text-[8px] text-[#ff8a3d]">Stops the whole team</p></div>
            </div>
          </section>
        </aside>
        <main>
          <JourneyTabs active={active} />
          {children}
        </main>
      </div>
    </div>
  );
}

export function JourneysPage() {
  const [tab, setTab] = useState("All");
  const [openCategory, setOpenCategory] = useState("Welcome and loyalty");
  const ready = [
    ["Welcome and loyalty", [
      ["Welcome a new customer", "WhatsApp welcome — wait 7 days — no purchase yet"],
      ["Thank you for the first purchase", "WhatsApp thank you and ask for a review — wait 2 days"],
      ["Birthday treat", "WhatsApp wishes with a treat — tag birthday offer"],
      ["Customer anniversary", "The day they joined — email thanks with an offer"],
      ["Make big spenders VIP", "Every day for a segment — tag vip"],
      ["Win back quiet customers", "Every day for a segment — email — wait 7 days"],
    ]],
    ["After a sale", [
      ["Thank you after a purchase", "Buy an item — wait 1 day — WhatsApp thank you"],
      ["Bought X, offer Y", "Buy an item — wait 3 days — offer"],
      ["Time to restock", "Buy an item — wait 30 days — WhatsApp"],
      ["Survey after a purchase", "Buy an item — wait 1 day — WhatsApp survey"],
      ["Win them back after a return", "Returns goods — wait 3 days — WhatsApp offer"],
      ["Quotation follow-up", "Quotation without an answer for 3 days — tell the sales agent"],
      ["Layaway reminder", "Layaway due in 3 days — SMS reminder"],
      ["Enjoy your purchase", "Layaway collected — wait 2 days — WhatsApp thanks"],
    ]],
    ["Delivery and service", [
      ["Review after delivery", "Order delivered — wait 3 days — WhatsApp asks for a review"],
      ["Delivery reminder", "Delivery tomorrow — SMS reminder"],
      ["Warranty ending: extend it", "Warranty ends in 30 days — WhatsApp extended warranty offer"],
      ["How did we do?", "Case closed — wait 1 day — WhatsApp asks how it went"],
      ["Ask happy customers for a review", "Give a good survey score — wait 1 hour — WhatsApp with link"],
      ["Thank you for the review", "Gives a review — WhatsApp thanks"],
    ]],
    ["Money and credit", [
      ["Payment reminder", "Payment overdue — email reminder"],
      ["Bounced cheque", "Cheque bounced — tell the sales agent"],
    ]],
    ["Online store", [
      ["Abandoned cart", "Leaves the cart — browser push — wait 1 day"],
      ["Looked but did not buy", "Looks at an item online — wait 1 day — not bought"],
      ["Thank you for ordering online", "Orders online — wait 1 day — WhatsApp"],
      ["A/B test two offers", "An invoiced item — wait 2 days — A/B split"],
    ]],
    ["More", [
      ["New year greetings", "On the day — WhatsApp greeting"],
      ["Chinese New Year greetings", "On the day — WhatsApp greeting"],
      ["Ramadan season", "7 days before — WhatsApp offer"],
      ["Valentine's Day offers", "2 days before — WhatsApp offer"],
    ]],
    ["Occasions", [
      ["New Year greetings", "On the day — WhatsApp greeting"],
      ["Chinese New Year greetings", "On the day — WhatsApp greeting"],
      ["Ramadan season", "7 days before — WhatsApp offer"],
      ["Valentine's Day offers", "2 days before — WhatsApp offer"],
      ["Eid al-Fitr greetings", "On the day — WhatsApp greeting"],
      ["Mother's Day offers", "2 days before — WhatsApp offer"],
      ["Eid al-Adha greetings", "On the day — WhatsApp greeting"],
      ["Islamic New Year greetings", "On the day — WhatsApp greeting"],
      ["The Prophet's Birthday greetings", "On the day — WhatsApp greeting"],
      ["Emirati Women's Day greetings", "On the day — WhatsApp greeting"],
      ["Flag Day greetings", "On the day — WhatsApp greeting"],
      ["White Friday offers", "2 days before — WhatsApp offer"],
      ["Commemoration Day greetings", "On the day — WhatsApp greeting"],
      ["UAE National Day offers", "3 days before — WhatsApp offer"],
      ["Christmas greetings", "On the day — WhatsApp greeting"],
      ["Back to school season", "7 days before — email with the season's packs"],
      ["Dubai Shopping Festival offers", "3 days before — WhatsApp offer"],
      ["Dubai Summer Surprises offers", "3 days before — WhatsApp offer"],
      ["Diwali greetings", "On the day — WhatsApp greeting"],
      ["Year-end sale offers", "3 days before — WhatsApp offer"],
    ]],
  ] as const;
  return (
    <JourneyShell active="Journeys">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="flex items-center gap-3 px-4 py-3">
          <input placeholder="Search journeys" className="h-[34px] w-full max-w-[420px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
          <Link href="/marketing/journeys/new/welcome" className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 py-2 text-[10px] font-semibold">+ New journey</Link>
        </div>
        <div className="flex gap-5 border-b border-[#15383d] px-4 py-3">
          {["All", "Running", "Paused", "Draft", "Ended"].map((item) => <button key={item} onClick={() => setTab(item)} className={`text-[10px] ${tab === item ? "rounded-[4px] bg-[#4bad4b] px-3 py-1.5" : "text-[#789096]"}`}>{item}</button>)}
        </div>
        <div className="grid grid-cols-6 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]"><span>JOURNEY</span><span>STARTS WHEN</span><span>STEPS</span><span>STATUS</span><span>PEOPLE</span><span>UPDATED</span></div>
        <p className="py-8 text-center text-[10px] text-[#789096]">No journeys yet. Start one from a ready path below or from a blank one.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Ready paths</p>
        <div className="mt-4 space-y-3">
          {ready.map(([category, paths]) => (
            <section key={category} className="rounded-[5px] border border-[#15383d] bg-[#061d21]">
              <button onClick={() => setOpenCategory(openCategory === category ? "" : category)} className="flex w-full items-center px-3 py-3 text-left text-[10px] font-semibold">
                <span className="mr-2">{openCategory === category ? "▼" : "▶"}</span>
                {category} ({paths.length})
              </button>
              {openCategory === category && (
                <div className="grid gap-3 border-t border-[#15383d] p-3 md:grid-cols-3">
                  {paths.map(([title, description]) => (
                    <Link key={title} href="/marketing/journeys/new/welcome" className="rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-3">
                      <p className="text-[10px] font-semibold">{title}</p>
                      <p className="mt-1 text-[9px] leading-4 text-[#789096]">{description}</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </section>
    </JourneyShell>
  );
}

export function JourneyStatusPage({ status }: { status: string }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  if (status === "messages") {
    return (
      <JourneyShell active="Messages to send">
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] leading-4 text-[#789096]">Messages go out by themselves once your WhatsApp, email or SMS account is connected. Set up message providers.</p>
          <p className="mt-8 text-center text-[10px] text-[#789096]">Nothing to send.</p>
        </section>
      </JourneyShell>
    );
  }
  if (status === "replies") {
    return (
      <JourneyShell active="Replies">
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="mt-8 text-center text-[10px] text-[#789096]">No replies yet. They appear here once a provider passes them on.</p>
        </section>
      </JourneyShell>
    );
  }
  if (status === "audiences") {
    return (
      <JourneyShell active="Ad audiences">
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] font-semibold text-[#f1d46a]">New audience</p>
          <div className="mt-4 flex items-end gap-3">
            <Field label="Audience name" />
            <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New audience</button>
          </div>
          <div className="mt-5 grid grid-cols-2 border-b border-[#15383d] pb-3 text-[9px] font-semibold text-[#789096]"><span>AUDIENCE NAME</span><span>CUSTOMERS</span></div>
          <p className="py-8 text-center text-[10px] text-[#789096]">No audiences yet.</p>
        </section>
      </JourneyShell>
    );
  }
  if (status === "settings") {
    return (
      <JourneyShell active="Settings">
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] font-semibold text-[#f1d46a]">Journey settings</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <Field label="Quiet hours from" /><Field label="Quiet hours to" />
          </div>
          <p className="mt-2 text-[9px] text-[#789096]">Messages are held during these hours and go when they end.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Field label="Most messages per customer in 7 days" /><Field label="They leave items in the online cart" />
          </div>
          <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
        </section>
      </JourneyShell>
    );
  }
  return (
    <JourneyShell active="Journeys">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="flex gap-5 border-b border-[#15383d] px-4 py-3 text-[10px]">
          {["All","Running","Paused","Draft","Ended"].map((item) => <span key={item} className={item === label ? "border-b-2 border-[#dce5e6] pb-3" : "text-[#789096]"}>{item}</span>)}
        </div>
        <p className="py-8 text-center text-[10px] text-[#789096]">No journeys in this status.</p>
      </section>
    </JourneyShell>
  );
}

export function SurveysPage() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Surveys");
  const [startFrom, setStartFrom] = useState("NPS");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Surveys" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#ffad29,#ff5b20)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">LATEST SURVEY</p>
                <p className="mt-1 text-[10px] font-semibold">No surveys yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Surveys are shown here when a plan has a survey in force.
            </p>
            <button
              type="button"
              onClick={() => setTab("Surveys")}
              className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
            >
              All surveys
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Live surveys", "0"], ["Answers - 30 days", "0"], ["Live journeys", "0"], ["Segments", "0"]]} />
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
            <div className="flex h-[52px] items-center border-b border-[#15383d] px-4">
              <div>
                <p className="text-[11px] font-semibold text-[#f1d46a]">Customer surveys</p>
                <button className="mt-1 text-[9px] text-[#789096]">See the analytics dashboard</button>
              </div>
              <button onClick={() => setOpen(true)} className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New survey</button>
            </div>
            <div className="flex gap-5 border-b border-[#15383d] px-4">
              {["Surveys", "After each moment"].map((item) => (
                <button
                  key={item}
                  onClick={() => setTab(item)}
                  className={`pb-3 pt-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            {tab === "Surveys" ? (
              <div className="grid min-h-[230px] place-items-center text-center">
                <div>
                  <span className="mx-auto grid size-10 place-items-center rounded-[5px] border border-[#789096] text-[#789096]">
                    <span className="text-[18px]">▤</span>
                  </span>
                  <p className="mt-3 text-[11px] font-semibold">No surveys yet</p>
                  <p className="mt-2 max-w-[430px] text-[10px] leading-4 text-[#789096]">
                    Start from a ready form (NPS, satisfaction, effort or three questions) and change it as you like.
                  </p>
                  <button onClick={() => setOpen(true)} className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New survey</button>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-[10px] font-semibold text-[#f1d46a]">Surveys after each moment</p>
                <p className="mt-3 text-[10px] leading-4 text-[#789096]">
                  A survey can follow any moment a customer is served: a till sale, an invoice, an online order, a delivery,
                  a return, a visit, an appointment or a resolved complaint. Send it from a journey that starts on that moment,
                  or print it on till receipts. Each answer counts for the location, store brand and person that served the customer.
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                    <p className="text-[10px] font-semibold">Survey on till receipts</p>
                    <label className="mt-3 block text-[9px] text-[#789096]">None
                      <select className="mt-2 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 text-[10px] text-[#dce5e6]">
                        <option>None</option>
                      </select>
                    </label>
                    <p className="mt-2 text-[8px] leading-4 text-[#789096]">
                      Print a link to a survey on a till receipt. A short link and a QR code to this survey are printed for the location.
                    </p>
                  </div>
                  <div className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                    <p className="text-[10px] font-semibold">Review page</p>
                    <label className="mt-3 block text-[9px] text-[#789096]">https://
                      <input defaultValue="" className="mt-2 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 text-[10px]" />
                    </label>
                    <p className="mt-2 text-[8px] leading-4 text-[#789096]">
                      Ask happy customers for a review. The link to the Google review page comes first.
                    </p>
                  </div>
                </div>
                <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
              </div>
            )}
          </section>
        </main>
      </div>
      {open && (
        <Drawer title="New survey" onClose={() => setOpen(false)}>
          <div className="mt-5">
            <p className="text-[10px] leading-4 text-[#789096]">
              Choose a ready form to start from. You can change every question before it goes live.
            </p>
            <Field label="Survey name"/>
            <p className="mt-4 text-[10px] font-semibold">Start from</p>
            <div className="mt-2 space-y-1">
              {[
                ["NPS", "NPS: how likely to recommend (0 to 10)"],
                ["CSAT", "Satisfaction (CSAT): how happy (1 to 5)"],
                ["CES", "Effort (CES): how easy it was (1 to 7)"],
                ["Three", "Three questions: a score, what was good, what to improve"],
                ["Blank", "Blank: my own questions"],
              ].map(([value, label]) => (
                <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-[5px] border px-3 py-3 text-[10px] ${startFrom === value ? "border-[#789096] bg-[#0b3137]" : "border-[#15383d]"}`}>
                  <input type="radio" name="survey-start" checked={startFrom === value} onChange={() => setStartFrom(value)} />
                  {label}
                </label>
              ))}
            </div>
            <button onClick={() => setOpen(false)} className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create survey</button>
          </div>
        </Drawer>
      )}
    </div>
  );
}

export function SegmentsPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Segments" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#14b9d1,#1378bd)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">LATEST SEGMENT</p>
                <p className="mt-1 text-[10px] font-semibold">No segments yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Segments are made from customer rules. Add one to group customers for journeys and surveys.
            </p>
            <button
              type="button"
              className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
            >
              All segments
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Segments", "0"], ["Live journeys", "0"], ["Said yes - 30 days", "0"], ["Said stop - 30 days", "0"]]} />
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
            <div className="flex h-[52px] items-center border-b border-[#15383d] px-4">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
              >
                + New segment
              </button>
            </div>
            <div className="grid grid-cols-3 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]">
              <span>NAME</span>
              <span>RULES</span>
              <span>STATUS</span>
            </div>
            <p className="py-8 text-center text-[10px] text-[#789096]">No segments yet.</p>
          </section>
        </main>
      </div>
      {open && (
        <Drawer title="New segment" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <Field label="Name" />
            <Field label="Name (Arabic)" />
            <label className="block text-[10px]">
              Customers who match
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>every rule</option>
                <option>any rule</option>
              </select>
            </label>
            <p className="text-[10px] text-[#789096]">No rules: every customer</p>
            <label className="block text-[10px]">
              <select className="h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Spent</option>
                <option>Has bought</option>
                <option>Location</option>
                <option>Last visit</option>
              </select>
            </label>
            <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">
              Add rule
            </button>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" defaultChecked />
              Active
            </label>
            <button
              onClick={() => setOpen(false)}
              className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
            >
              Save
            </button>
          </div>
        </Drawer>
      )}
    </div>
  );
}

export function ConsentPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Consent" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#58a6be,#374f80)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">CONSENT</p>
                <p className="mt-1 text-[10px] font-semibold">Who agreed to hear from you</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Only customers who agreed to a channel can be sent messages on it. The latest choice counts.
            </p>
            <div className="mt-4 space-y-3 border-t border-[#15383d] pt-4">
              <p className="flex justify-between text-[9px] text-[#789096]">
                Said yes, 30 days <span className="text-[#dce5e6]">0</span>
              </p>
              <p className="flex justify-between text-[9px] text-[#789096]">
                Said stop, 30 days <span className="text-[#dce5e6]">0</span>
              </p>
            </div>
            <button
              type="button"
              className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
            >
              Open consent
            </button>
            <button
              type="button"
              className="mt-3 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold"
            >
              Segments
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Said yes - 30 days", "0"], ["Said stop - 30 days", "0"], ["Segments", "0"], ["Live journeys", "0"]]} />
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
            <div className="grid gap-px border-b border-[#15383d] bg-[#15383d] md:grid-cols-3">
              {[
                ["Agreed to Email", "0"],
                ["Agreed to SMS", "0"],
                ["Agreed to WhatsApp", "0"],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#08252a] px-4 py-3">
                  <p className="text-[9px] text-[#789096]">{label}</p>
                  <p className="mt-1 text-[15px] font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="px-4 py-3 text-[9px] leading-4 text-[#789096]">
              Only customers who agreed to a channel can be sent messages on it. The latest choice counts.
            </p>
          </section>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Record a choice</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div>
                <label className="text-[10px]">Customer</label>
                <div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]">
                  <Search size={13} className="mr-2" />
                  Name, phone, email or code
                </div>
              </div>
              <label className="text-[10px]">
                Channel
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                  <option>Email</option>
                  <option>SMS</option>
                  <option>WhatsApp</option>
                </select>
              </label>
              <label className="text-[10px]">
                Choice
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                  <option>Agreed</option>
                  <option>Stopped</option>
                </select>
              </label>
              <label className="text-[10px]">
                How it was given
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                  <option>In the store</option>
                  <option>On a website</option>
                  <option>By phone</option>
                </select>
              </label>
            </div>
            <label className="mt-4 block text-[10px]">
              Note
              <textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" />
            </label>
            <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
          </section>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Unsubscribed (0)</p>
            <p className="mt-3 text-[10px] text-[#789096]">Nobody has unsubscribed.</p>
          </section>
        </main>
      </div>
    </div>
  );
}

export function ProfilePage({ initialTab = "Profile" }: { initialTab?: string }) {
  const [tab, setTab] = useState(initialTab);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Brand" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#f21d50,#cc2028)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">YOUR BRAND</p>
                <p className="mt-1 text-[10px] font-semibold">Your brand profile</p>
                <span className="mt-2 inline-block rounded-full bg-[#f7df9a] px-3 py-1 text-[9px] font-semibold text-[#503500]">0% filled in</span>
              </div>
            </div>
            <div className="mt-4 space-y-3 border-t border-[#15383d] pt-4">
              <p className="flex justify-between text-[9px] text-[#789096]">Competitors <span className="text-[#dce5e6]">0</span></p>
              <p className="flex justify-between text-[9px] text-[#789096]">Market research <span className="text-[#dce5e6]">Not done yet</span></p>
            </div>
            <button onClick={() => setTab("Profile")} className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">Edit the profile</button>
            <button onClick={() => setTab("Guidelines")} className="mt-3 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold">Guidelines</button>
            <button onClick={() => setTab("Competitors")} className="mt-3 h-[34px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold">Competitors</button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div><p className="text-[10px] font-semibold">Switch on paid AI</p><p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p></div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Competitors", "0"], ["Playbook rules", "0"], ["Pictures and videos", "0"], ["Your keywords", "0"]]} />
          <div className="mt-5 flex gap-5 border-b border-[#15383d]">
            {["Profile","Guidelines","Research","Competitors"].map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}>{item}</button>
            ))}
          </div>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            {tab === "Profile" ? (
              <>
                <p className="text-[10px] leading-4 text-[#789096]">What your marketing agents know about you. Fill it once; every plan, week of posts and article the AI drafts starts from these facts, so it writes for your customer, in your tone, with only the claims you allow.</p>
                <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[10px] font-semibold">0% of the profile is filled.</p>
                  <p className="mt-1 text-[9px] text-[#ff8a3d]">Fill in at least what you sell and who your ideal customer is, before the agents draft anything.</p>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Brand profile</p>
                <p className="mt-3 text-[9px] text-[#789096]">Saves by itself as you type.</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <Field label="Industry" />
                  <Field label="Markets" />
                </div>
                <p className="mt-1 text-[8px] text-[#789096]">For example: cloud ERP for retailers, tiles and flooring showroom.</p>
                <p className="mt-1 text-[8px] text-[#789096]">Where you sell: cities, countries.</p>
                <label className="mt-4 block text-[10px]">What you sell<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <p className="mt-1 text-[8px] text-[#789096]">Two or three sentences: what it is and the headline it cures.</p>
                <label className="mt-4 block text-[10px]">Ideal customer<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">What you replace<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">Claims you may make<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">Competitors<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">Tone of voice<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save the profile</button>
              </>
            ) : tab === "Guidelines" ? (
              <>
                <p className="text-[10px] leading-4 text-[#789096]">How your brand looks and sounds: your logos, colours, fonts, the way you write and the kind of pictures you use. Every marketing writer and the creative studio follows these, so everything MISBA makes looks and sounds like your brand.</p>
                <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[10px] font-semibold">0% of your guidelines are filled in.</p>
                  <p className="mt-1 text-[9px] text-[#ff8a3d]">Add your main logo and at least one colour so pictures can be made in your brand.</p>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Logo and tagline</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <Field label="Tagline (English)" />
                  <Field label="Tagline (Arabic)" />
                  <label className="text-[10px]">Main logo<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>No logo chosen</option></select></label>
                  <label className="text-[10px]">Logo for dark backgrounds<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>No logo chosen</option></select></label>
                  <label className="text-[10px]">Small icon (square)<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>No logo chosen</option></select></label>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Colours</p>
                <p className="mt-2 text-[9px] text-[#789096]">Up to 8 colours: a name, the colour code and where it is used.</p>
                <div className="mt-3 space-y-2">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="grid gap-2 md:grid-cols-[120px_120px_1fr]">
                      <input placeholder="Name" className="h-[34px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
                      <input placeholder="#1F6FEB" className="h-[34px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
                      <input placeholder="Where it is used" className="h-[34px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Fonts</p>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {["Font for headings","Font for text","Arabic font"].map((label) => (
                    <label key={label} className="text-[10px]">{label}<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Not chosen</option></select></label>
                  ))}
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">How you write</p>
                <label className="mt-3 block text-[10px]">How we write<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <label className="text-[10px]">Emoji<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>One or two at most</option></select></label>
                  <Field label="Our usual call to action" />
                </div>
                <label className="mt-4 block text-[10px]">Our hashtags<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">Posts we like<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Your name in videos</p>
                <div className="mt-3 flex items-center gap-3">
                  <input className="h-[36px] flex-1 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
                  <button className="h-[36px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">◖) Play</button>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Pictures and logo use</p>
                <label className="mt-3 block text-[10px]">Our kind of pictures<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <label className="mt-4 block text-[10px]">How our logo is used<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <label className="text-[10px]">Always do<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                  <label className="text-[10px]">Never do<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                </div>
                <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save guidelines</button>
              </>
            ) : tab === "Research" ? (
              <>
                <p className="text-[10px] leading-4 text-[#789096]">Not sure what to write in your brand profile? Let the AI research it. It reads your website, your competitors and your market on the web, then proposes your profile, a table of your competitors and notes on your customers and gaps.</p>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Research my business</p>
                <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[9px] text-[#ff8a3d]">AI is not part of your plan.</p>
                  <Field label="Your website" />
                  <p className="mt-1 text-[8px] text-[#789096]">Optional: when you name competitors.</p>
                </div>
                <label className="mt-4 block text-[10px]">Your competitors<textarea rows={5} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <p className="mt-1 text-[8px] text-[#789096]">Up to 5: one per line: a name or a website.</p>
                <label className="mt-4 block text-[10px]">Anything the AI should know<textarea rows={5} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
                <p className="mt-1 text-[8px] text-[#789096]">For example: we only sell to contractors in Dubai and Sharjah.</p>
              </>
            ) : (
              <>
                <p className="text-[10px] leading-4 text-[#789096]">Follow your competitors&apos; Instagram accounts. Every week MISBA reads their public posts (the caption, the format, likes and comments; never their pictures), ranks what works best for them, and the marketing agent learns from it before it writes your week. It never copies their words or pictures.</p>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Competitors you follow</p>
                <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[9px] text-[#ff8a3d]">Not connected yet: connect your Facebook Page (with its Instagram business account linked) under Marketing &gt; Connections.</p>
                  <p className="mt-3 text-[9px] text-[#789096]">No competitors yet.</p>
                  <div className="mt-3 flex gap-2">
                    <input placeholder="For example: rak_ceramics or https://www.instagram.com/rak_ceramics/" className="h-[36px] flex-1 rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 text-[10px]" />
                    <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Add</button>
                  </div>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">What works for them (last 90 days)</p>
                <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[9px] text-[#789096]">Nothing read yet.</p>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">What we recommend, from your competitors</p>
                <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[9px] leading-4 text-[#789096]">The AI looks at your competitors&apos; best posts (their pictures too, looked at once and never kept), this week&apos;s research and the posts you like, then recommends your own creative, since campaigns, marketing agent and more.</p>
                  <button className="mt-3 h-[34px] rounded-[5px] border border-[#15383d] px-4 text-[10px]">Recommend now</button>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Posts you like (any platform)</p>
                <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[9px] text-[#789096]">Paste a post you admire, from LinkedIn, X, TikTok or anywhere, with its link if you like. The agent learns the style for it. It never copies the words.</p>
                  <label className="mt-3 block text-[10px]">The post&apos;s text<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-2"/></label>
                  <Field label="Link (optional)" />
                  <button className="mt-3 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Keep this example</button>
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export function AccountsPage() {
  const [tab, setTab] = useState("Social and Google");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Connections" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#1ba1e5,#2565d9)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">CONNECTIONS</p>
                <p className="mt-1 text-[10px] font-semibold">Nothing connected yet</p>
                <span className="mt-2 inline-block rounded-full bg-[#f7df9a] px-3 py-1 text-[9px] font-semibold text-[#503500]">Not connected</span>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              Connect one account to let MISBA read figures, post or run campaigns.
            </p>
            <button
              type="button"
              onClick={() => setTab("Social and Google")}
              className={`mt-4 h-[34px] w-full rounded-[5px] text-[10px] font-semibold ${tab === "Social and Google" ? "bg-[#4bad4b]" : "border border-[#15383d] bg-[#061d21]"}`}
            >
              Social and Google
            </button>
            <button
              type="button"
              onClick={() => setTab("Other integrations")}
              className={`mt-3 h-[34px] w-full rounded-[5px] text-[10px] font-semibold ${tab === "Other integrations" ? "bg-[#4bad4b]" : "border border-[#15383d] bg-[#061d21]"}`}
            >
              Other integrations
            </button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Accounts connected", "0"], ["Need signing in again", "0"], ["Posts sent - 7 days", "0"], ["Live campaigns", "0"]]} />
          <div className="mt-5 flex gap-5 border-b border-[#15383d]">
            {["Social and Google","Other integrations"].map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
              >
                {item}
              </button>
            ))}
          </div>
          {tab === "Social and Google" ? (
            <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
              <p className="text-[10px] leading-4 text-[#789096]">
                Every account MISBA works with is connected here. Once each Google for your website figures,
                your ad accounts, and your social media. Each platform shows what it can do and what you need
                before you connect.
              </p>
              <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Website figures and paid ads</p>
              <div className="mt-3 space-y-3">
                <div className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[10px] font-semibold">Google: Search Console and Google Analytics</p>
                  <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                    Read-only. The web analytics agent reads your visitors, searches, clicks and Google position every day,
                    and your Marketing Head plans with these real figures.
                  </p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[9px] font-semibold text-[#dce5e6]">Before you connect: what you need</summary>
                    <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                      A Google account that can read the website in Search Console and Analytics. MISBA never sees your password.
                    </p>
                  </details>
                  <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect Google</button>
                </div>
                <div className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[10px] font-semibold">Google Ads</p>
                  <p className="mt-2 text-[9px] text-[#789096]">Search campaigns created paused in your own Google Ads account.</p>
                  <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect Google Ads</button>
                </div>
                <div className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                  <p className="text-[10px] font-semibold">Meta ads (Facebook and Instagram ads)</p>
                  <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                    Your own Meta ad account and your own money, with the same rules: created paused, inside your limits,
                    started by a person.
                  </p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[9px] font-semibold text-[#dce5e6]">Before you connect: what you need</summary>
                    <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                      A Meta account with access to the ad account and Facebook Page. MISBA never sees your password.
                    </p>
                  </details>
                  <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect Meta</button>
                </div>
              </div>
              <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Social media</p>
              <div className="mt-3 space-y-3">
                {[
                  ["Instagram", "Connect the business or creator account once. Instagram shows its own sign-in window."],
                  ["Facebook Pages", "Connect once through Facebook&apos;s own window and choose your Pages."],
                  ["LinkedIn", "Sign in through LinkedIn&apos;s own window with your LinkedIn account."],
                  ["X", "Connect your X account once through X&apos;s own window."],
                  ["TikTok", "Connect your TikTok account once through TikTok&apos;s own window."],
                ].map(([name, description]) => (
                  <div key={name} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                    <p className="text-[10px] font-semibold">{name}</p>
                    <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
                    <details className="mt-3">
                      <summary className="cursor-pointer text-[9px] font-semibold text-[#dce5e6]">Before you connect: what you need</summary>
                      <p className="mt-2 text-[9px] leading-4 text-[#789096]">An account you manage and permission to post to it.</p>
                    </details>
                    <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Connect {name}</button>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
              <p className="text-[10px] leading-4 text-[#789096]">
                Connections that push your ads and campaigns out. Connections that bring leads in are in CRM &gt; Integrations.
              </p>
              <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Ad push (pushing ads out)</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                MISBA prepares campaigns; nothing is spent until a person starts it, within the limits you set.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {[
                  ["Google Ads", "Search campaigns created paused in your own Google Ads account."],
                  ["Meta ads", "Facebook and Instagram ad campaigns in your own Meta ad account."],
                ].map(([name, description]) => (
                  <div key={name} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                    <div className="flex items-center">
                      <p className="text-[10px] font-semibold">{name}</p>
                      <span className="ml-auto text-[9px] text-[#789096]">Not connected</span>
                    </div>
                    <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
                    <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Open</button>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Posting to social media</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                Your Instagram, Facebook, LinkedIn, X and TikTok accounts for posts.
              </p>
              <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                <div className="flex items-center">
                  <p className="text-[10px] font-semibold">Social accounts</p>
                  <span className="ml-auto text-[9px] text-[#789096]">Not connected</span>
                </div>
                <p className="mt-2 text-[9px] text-[#789096]">Pages and profiles MISBA posts to.</p>
                <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Open</button>
              </div>
              <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Other platforms</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                Platforms MISBA does not connect yet, and messages, which are set up under Settings.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {[
                  ["Snapchat", "Coming later"],
                  ["Google Business Profile", "Coming later"],
                  ["Email", "In Settings"],
                  ["SMS", "In Settings"],
                  ["WhatsApp", "In Settings"],
                ].map(([name, status]) => (
                  <div key={name} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                    <div className="flex items-center">
                      <p className="text-[10px] font-semibold">{name}</p>
                      <span className="ml-auto text-[8px] text-[#789096]">{status}</span>
                    </div>
                    <p className="mt-2 text-[9px] leading-4 text-[#789096]">
                      {status === "Coming later" ? "Not offered yet. Snapchat lets only its chosen partners post." : "Message providers"}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export function SEOLayout({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  const tabs = [
    ["Overview", "/marketing/seo"],
    ["Keywords", "/marketing/seo/keywords"],
    ["Website check", "/marketing/seo/website"],
    ["Product descriptions", "/marketing/seo/products"],
    ["Website leads", "/marketing/seo/leads"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="SEO" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-start gap-3">
              <span className="size-10 shrink-0 rounded-[7px] bg-[linear-gradient(135deg,#7d43d9,#873bd3)]" />
              <div>
                <p className="text-[9px] font-semibold text-[#789096]">SEO</p>
                <p className="mt-1 text-[10px] font-semibold">Your website is not checked yet</p>
              </div>
            </div>
            <p className="mt-4 text-[9px] leading-4 text-[#789096]">
              MISBA checks your website and tells you what to fix.
            </p>
            <div className="mt-4 border-t border-[#15383d] pt-4">
              <p className="flex justify-between text-[9px] text-[#789096]">
                Your keywords <span className="text-[#dce5e6]">0</span>
              </p>
            </div>
            <Link href="/marketing/seo/website" className="mt-4 flex h-[34px] items-center justify-center rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">
              Website check
            </Link>
            <Link href="/marketing/seo/keywords" className="mt-3 flex h-[34px] items-center justify-center rounded-[5px] border border-[#15383d] bg-[#061d21] text-[10px] font-semibold">
              Your keywords
            </Link>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[10px] font-semibold text-[#f1d46a]">Next steps</p>
            <div className="mt-3 flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
              <span className="size-4 shrink-0 rounded-full border-2 border-[#ff8a3d]" />
              <div>
                <p className="text-[10px] font-semibold">Switch on paid AI</p>
                <p className="mt-1 text-[8px] text-[#ff8a3d]">Stops the whole team</p>
              </div>
            </div>
          </section>
        </aside>
        <main className="min-w-0">
          <Metrics items={[["Website check", "-"], ["Your keywords", "0"], ["Fixes waiting", "0"], ["Published", "0"]]} />
          <div className="mt-5 flex flex-wrap gap-5 border-b border-[#15383d]">
            {tabs.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className={`pb-3 text-[10px] ${active === label ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
              >
                {label}
              </Link>
            ))}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

export function SEOPage() {
  return (
    <SEOLayout active="Overview">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center gap-3">
          <p className="text-[10px] leading-4 text-[#789096]">
            Connect Google (read only) to see your organic visits, clicks, positions and how each of your keywords does.
            Until then the website check and AI answers still run.
          </p>
          <button className="ml-auto h-[34px] shrink-0 rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Connect Google</button>
        </div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">What to do next</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          The steps that move you to Google, worked out from your own figures, most important first.
        </p>
        {[
          ["1. Connect Google (read only)", "MISBA needs your Search Console and Google Analytics figures to see how you rank and what to do next.", "Connect Google"],
          ["2. Tell MISBA your keywords", "Your agents work towards the searches you choose: titles, articles, posts and fixes.", "Add keywords"],
          ["3. Get your pages on Google", "Google can only show pages it has. Today it shows your website 0 time(s) in 28 days.", "Open Search Console"],
          ["4. Get found on other websites", "Google trusts a website that other websites mention and link to.", "Google Business Profile"],
          ["5. Pages that answer your keywords", "The content agent writes articles your Marketing Head plans from your keywords.", "Open articles"],
        ].map(([title, description, action], index) => (
          <div key={title} className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
            <div className="flex items-start">
              <div>
                <p className="text-[10px] font-semibold">{index + 1}. {title.replace(/^\d\. /, "")}</p>
                <p className="mt-1 text-[9px] leading-4 text-[#789096]">{description}</p>
              </div>
              <span className="ml-auto text-[8px] text-[#789096]">Do this first</span>
            </div>
            <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">{action}</button>
          </div>
        ))}
      </section>
      <p className="mt-5 text-[10px] font-semibold text-[#f1d46a]">Last 28 days, against the 28 before</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {["Visits from Google&apos;s organic results","Clicks from Google search","Times shown in Google search","Average Google position","Your keywords on page one","Website check score","Named in AI answers"].map((label) => (
          <div key={label} className="rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-3">
            <p className="text-[9px] text-[#789096]">{label}</p>
            <p className="mt-1 text-[15px] font-semibold">-</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] font-semibold text-[#f1d46a]">Your keywords</p>
          <p className="mt-3 text-[9px] leading-4 text-[#789096]">You have not said which keywords matter for your business. Add them and every agent works towards them.</p>
          <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">Add your keywords</button>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] font-semibold text-[#f1d46a]">Searches close to page one</p>
          <p className="mt-3 text-[9px] leading-4 text-[#789096]">Google already shows you for these. Just below the top ten. A better page or title can move them up.</p>
        </section>
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <p className="text-[10px] font-semibold text-[#f1d46a]">Your SEO KPIs</p>
          <button className="ml-auto text-[9px] text-[#789096]">Change KPIs</button>
        </div>
        <p className="mt-3 text-[9px] text-[#789096]">No SEO KPIs yet. Set the usual ones starting from today&apos;s figures.</p>
        <button className="mt-3 h-[30px] rounded-[5px] bg-[#4bad4b] px-3 text-[9px] font-semibold">Set the usual SEO KPIs</button>
      </section>
    </SEOLayout>
  );
}

export function KeywordsPage() {
  return (
    <SEOLayout active="Keywords">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Add keywords</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-[10px]">Keywords<textarea rows={5} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2"/></label>
          <div>
            <label className="block text-[10px]">Page that should rank (optional)<input className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"/></label>
            <p className="mt-2 text-[8px] text-[#789096]">The address on your website, for example https://www.example.com/tiles/</p>
            <label className="mt-4 block text-[10px]">How important<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Important</option><option>Normal</option></select></label>
          </div>
        </div>
        <p className="mt-2 text-[8px] text-[#789096]">One per line, as buyers would type them, for example: tile shop dubai</p>
        <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Add</button>
        <p className="mt-2 text-[8px] text-[#789096]">Up to 50 keywords.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Your keywords</p>
        <p className="mt-3 text-[10px] text-[#789096]">No keywords yet.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Suggested by your keyword planner</p>
        <p className="mt-3 text-[10px] text-[#789096]">No suggestions yet.</p>
      </section>
    </SEOLayout>
  );
}
