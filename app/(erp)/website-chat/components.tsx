"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Plus, Trash2, X } from "lucide-react";

export function WebsiteChatHeader({
  title,
  description,
  addLabel,
  onAdd,
}: {
  title: string;
  description: string;
  addLabel?: string;
  onAdd?: () => void;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          Website chat
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="mt-2 max-w-[1000px] text-[11px] leading-4 text-[#91a5aa]">
          {description}
        </p>
      </div>
      {addLabel && (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white hover:bg-[#55bd55]"
        >
          <Plus size={14} />
          {addLabel}
        </button>
      )}
    </header>
  );
}

export function ConversationsPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Waiting for a person", "Mine", "Leads made", "Left without details"];

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader
        title="Conversations"
        description="View visitors chatting with the website bot, and take over a conversation when a person is needed."
      />
      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`h-[28px] rounded-full px-3 text-[9px] ${
              filter === item
                ? "bg-[#224d53] text-white"
                : "border border-[#1d3d43] text-[#91a5aa]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <section className="mt-4 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr] border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#91a5aa]">
          <span>Visitor</span><span>Last line</span><span>Last moved</span><span>Status</span><span>Lead</span>
        </div>
        <div className="py-10 text-center text-[10px] text-[#789096]">No chats have yet.</div>
      </section>
    </div>
  );
}

export function BotsPage() {
  const [newBotOpen, setNewBotOpen] = useState(false);
  const [bots, setBots] = useState([
    { name: "Complaint bot", status: "Ready made", chats: 0, leads: 0 },
    { name: "bot 2", status: "Draft", chats: 0, leads: 0 },
  ]);
  const [botName, setBotName] = useState("Website assistant");
  const [startMode, setStartMode] = useState("empty");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader
        title="Bots"
        description="A chat window for your website. You draw the conversation as cards on a canvas."
        addLabel="Create bot"
        onAdd={() => setNewBotOpen(true)}
      />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="flex items-center border-b border-[#15383d] px-4 py-3">
          <span className="text-[11px] font-semibold">All bots</span>
          <span className="ml-2 rounded-full bg-[#1d3d43] px-2 py-0.5 text-[9px] text-[#91a5aa]">{bots.length}</span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">
            <thead className="bg-[#0b3035] text-[9px] uppercase tracking-[0.06em] text-[#91a5aa]">
              <tr><th className="px-4 py-2.5">Bot</th><th className="px-4 py-2.5">Status</th><th className="px-4 py-2.5">Chats</th><th className="px-4 py-2.5">Leads</th><th className="px-4 py-2.5 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {bots.map((bot) => (
                <tr key={bot.name} className="border-t border-[#15383d] text-[10px] text-[#dce5e6]">
                  <td className="px-4 py-3 font-medium">{bot.name}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-1 text-[8px] ${bot.status === "Online" ? "bg-[#224d53] text-[#b6dfc1]" : "bg-[#493719] text-[#f4c368]"}`}>
                      {bot.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#91a5aa]">{bot.chats}</td>
                  <td className="px-4 py-3 text-[#91a5aa]">{bot.leads}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href="/website-chat/bots/flow" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px] leading-[28px]">Open</Link>
                      <button
                        type="button"
                        onClick={() => setBots((current) => current.filter((item) => item.name !== bot.name))}
                        className="h-[28px] rounded-[4px] bg-[#bd4b46] px-2 text-[9px] text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {newBotOpen && (
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <div className="mb-4 border-b border-[#15383d] pb-3">
            <p className="text-[11px] font-semibold">New bot</p>
          </div>
          <label className="block text-[9px] text-[#91a5aa]">
            Name of the bot
            <input
              value={botName}
              onChange={(event) => setBotName(event.target.value)}
              className="mt-1 h-[34px] w-full max-w-[620px] rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white"
            />
          </label>
          <fieldset className="mt-4 space-y-2 text-[10px]">
            <legend className="mb-1 text-[9px] text-[#91a5aa]">Start with</legend>
            <label className="flex items-start gap-2">
              <input type="radio" name="start-mode" checked={startMode === "empty"} onChange={() => setStartMode("empty")} />
              <span><span className="block">An empty canvas</span><span className="block text-[9px] text-[#789096]">One welcome card. You add the rest on the canvas.</span></span>
            </label>
            <label className="flex items-start gap-2">
              <input type="radio" name="start-mode" checked={startMode === "demo"} onChange={() => setStartMode("demo")} />
              <span><span className="block">The demo flow</span><span className="block text-[9px] text-[#789096]">A ready example: welcome, menu, questions, lead and person handover.</span></span>
            </label>
          </fieldset>
          <button
            type="button"
            onClick={() => {
              setBots((current) => [...current, { name: botName || "Website assistant", status: "Draft", chats: 0, leads: 0 }]);
              setNewBotOpen(false);
            }}
            className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
          >
            Create the bot
          </button>
        </section>
      )}
    </div>
  );
}

export function BotDetailPage({ tab }: { tab: string }) {
  const tabLabels: Record<string, string> = {
    flow: "Flow",
    look: "Look and settings",
    publish: "Publish",
    chats: "Chats",
    reports: "Reports",
    test: "Test your bot",
  };
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader title="Bots" description="Design, configure and publish the website assistant." />
      <div className="mt-5 flex flex-wrap gap-1 border-b border-[#15383d]">
        {Object.entries(tabLabels).map(([slug, label]) => (
          <Link
            key={slug}
            href={`/website-chat/bots/${slug}`}
            className={`h-[34px] px-3 text-[10px] leading-[34px] ${
              slug === tab
                ? "border-b-2 border-[#61b36a] text-white"
                : "text-[#91a5aa]"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      {tab === "flow" && (
        <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="flex h-[44px] items-center gap-2 border-b border-[#15383d] px-3">
            <span className="text-[10px] font-medium text-[#dce5e6]">Bot</span>
            <span className="text-[9px] text-[#789096]">bot 2</span>
            <button type="button" className="ml-auto h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px] text-[#dce5e6]">+ Add a card</button>
            <button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px] text-[#dce5e6]">Demo flow</button>
            <button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px] text-[#dce5e6]">Save draft</button>
            <button type="button" className="h-[28px] rounded-[4px] bg-[#4bad4b] px-3 text-[9px] font-semibold text-white">Publish</button>
          </header>
          <div className="grid min-h-[570px] grid-cols-[1fr_290px]">
            <div className="relative min-w-0 overflow-hidden border-r border-[#15383d] bg-[radial-gradient(#1a4147_1px,transparent_1px)] [background-size:18px_18px]">
              <div className="absolute left-[5%] top-[36%] w-[170px] rounded-[6px] border border-[#1d3d43] bg-[#08252a] p-2 shadow-lg">
                <p className="text-[9px] font-semibold text-[#91a5aa]">Start</p>
                <div className="mt-2 rounded-[4px] border border-[#1d3d43] px-2 py-2 text-[9px]">Welcome card</div>
              </div>
              <div className="absolute left-[31%] top-[31%] w-[190px] rounded-[6px] border border-[#24778a] bg-[#08252a] p-2 shadow-lg">
                <p className="text-[9px] font-semibold text-[#91a5aa]">Main menu</p>
                <p className="mt-2 text-[10px]">Please choose an option:</p>
                {["Get a quote", "I have a question", "Talk to a person"].map((item) => (
                  <div key={item} className="mt-1.5 rounded-[4px] border border-[#1d3d43] px-2 py-1.5 text-[8px] text-[#c1d0d2]">{item}</div>
                ))}
              </div>
              <div className="absolute left-[57%] top-[17%] w-[190px] rounded-[6px] border border-[#1d3d43] bg-[#08252a] p-2">
                <p className="text-[9px] font-semibold text-[#91a5aa]">Common questions</p>
                {["Opening hours", "Where are you?", "Back to the menu"].map((item) => (
                  <div key={item} className="mt-1.5 rounded-[4px] border border-[#1d3d43] px-2 py-1.5 text-[8px]">{item}</div>
                ))}
              </div>
              <div className="absolute left-[57%] top-[47%] w-[190px] rounded-[6px] border border-[#1d3d43] bg-[#08252a] p-2">
                <p className="text-[9px] font-semibold text-[#91a5aa]">Get name</p>
                <p className="mt-2 text-[8px] text-[#789096]">Great. What is your name?</p>
              </div>
              <div className="absolute bottom-[8%] left-[57%] w-[190px] rounded-[6px] border border-[#1d3d43] bg-[#08252a] p-2">
                <p className="text-[9px] font-semibold text-[#91a5aa]">Talk to a person</p>
                <p className="mt-2 text-[8px] text-[#789096]">Please wait while we connect you.</p>
              </div>
            </div>
            <aside className="overflow-y-auto p-3">
              <p className="text-[10px] font-semibold">Send message</p>
              <p className="mt-1 text-[8px] text-[#789096]">Channel compatibility</p>
              <label className="mt-3 block text-[9px] text-[#91a5aa]">
                Name
                <input className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white" defaultValue="Welcome" />
              </label>
              <label className="mt-3 block text-[9px] text-[#91a5aa]">
                Message
                <textarea className="mt-1 min-h-[78px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 py-2 text-[10px] text-white" defaultValue={"Hello! Welcome. How can we help you today?"} />
              </label>
              <label className="mt-3 block text-[9px] text-[#91a5aa]">
                Next card
                <select className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white">
                  <option>Main menu</option>
                </select>
              </label>
              <label className="mt-3 block text-[9px] text-[#91a5aa]">
                Card wait time
                <select className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white">
                  <option>None</option>
                </select>
              </label>
              <div className="mt-4 flex gap-2 border-t border-[#15383d] pt-3">
                <button type="button" className="h-[32px] flex-1 rounded-[5px] border border-[#1d3d43] text-[9px]">Cancel</button>
                <button type="button" className="h-[32px] flex-1 rounded-[5px] bg-[#4bad4b] text-[9px] font-semibold">Save</button>
              </div>
            </aside>
          </div>
        </section>
      )}

      {tab === "look" && (
        <section className="mt-5 grid gap-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold">Look</p>
            {["Brand colour", "Bot name in the window", "Bot name in Arabic", "Image", "Greeting above the button", "Languages", "Line under the chat"].map((label) => (
              <label key={label} className="block text-[9px] text-[#91a5aa]">{label}<input className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white" /></label>
            ))}
          </div>
          <div className="space-y-3">
            <p className="text-[11px] font-semibold">When a person answers</p>
            <label className="block text-[9px] text-[#91a5aa]">From<input type="time" className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2" /></label>
            <label className="block text-[9px] text-[#91a5aa]">To<input type="time" className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2" /></label>
            <p className="pt-2 text-[10px] font-semibold">Allowed websites</p>
            <textarea className="h-[80px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 py-2 text-[9px]" placeholder="www.example.com" />
          </div>
        </section>
      )}

      {tab === "publish" && (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold">Publish</p>
            <ol className="mt-3 space-y-2 text-[10px] text-[#c1d0d2]"><li>1. Check your flow.</li><li>2. Press Publish.</li><li>3. Copy the snippet.</li><li>4. Add it to your website.</li></ol>
            <button className="mt-4 h-[32px] rounded-[5px] bg-[#4bad4b] px-3 text-[10px] font-semibold">Publish</button>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold">Your snippet</p>
            <pre className="mt-3 overflow-auto rounded-[5px] border border-[#1d3d43] bg-[#061d21] p-3 text-[9px] text-[#91a5aa]">{`<script src="https://example.com/chatbot/widget.js"></script>`}</pre>
            <button className="mt-3 h-[32px] rounded-[5px] border border-[#1d3d43] px-3 text-[10px]">Copy snippet</button>
          </section>
        </div>
      )}

      {tab === "chats" && (
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <div className="flex gap-4 border-b border-[#15383d] px-4 py-3 text-[10px]"><span className="text-white">All</span><span className="text-[#91a5aa]">Waiting for a person</span><span className="text-[#91a5aa]">Mine</span></div>
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Visitor</span><span>Last line</span><span>Status</span><span>Lead</span></div>
          <p className="py-12 text-center text-[10px] text-[#789096]">No chats here yet.</p>
        </section>
      )}

      {tab === "reports" && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Chats started", "0"], ["Used the bot", "0"], ["Gave a phone or email", "0"], ["Leads made", "0"]].map(([label, value]) => (
            <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4"><p className="text-[10px] text-[#91a5aa]">{label}</p><p className="mt-2 text-[22px] font-semibold">{value}</p></section>
          ))}
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 sm:col-span-2"><p className="text-[10px] font-semibold">Chats each day</p><p className="mt-8 text-[9px] text-[#789096]">No chat activity in this period.</p></section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 sm:col-span-2"><p className="text-[10px] font-semibold">How visitors went</p><p className="mt-8 text-[9px] text-[#789096]">Nothing yet.</p></section>
        </div>
      )}

      {tab === "test" && (
        <section className="mt-5 flex min-h-[520px] items-end justify-center rounded-[7px] border border-[#15383d] bg-[#08252a] p-5">
          <div className="w-full max-w-[390px] rounded-t-[8px] border border-[#1d3d43] bg-[#061d21] p-3">
            <div className="border-b border-[#1d3d43] pb-3 text-[11px] font-semibold">Bot</div>
            <div className="space-y-2 py-4"><div className="w-fit rounded-[5px] bg-[#1d3d43] px-3 py-2 text-[10px]">Hello! How can we help you today?</div></div>
            <div className="flex gap-2"><input className="h-[34px] min-w-0 flex-1 rounded-[4px] border border-[#1d3d43] bg-[#08252a] px-2 text-[10px]" placeholder="Type your message" /><button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-3 text-[10px]">Send</button></div>
          </div>
        </section>
      )}
    </div>
  );
}

export function AssignmentRulesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader title="Assignment rules" description="Route chats and leads to the people who should answer them." />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Your rules, in order</header>
        <div className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_70px] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>#</span><span>Name</span><span>When</span><span>Give to</span><span>Then</span><span /></div>
        <p className="py-10 text-center text-[10px] text-[#789096]">No rule yet.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold">New rule</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white" /></label>
          <label className="text-[9px] text-[#91a5aa]">Bot<select className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white"><option>Any bot</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Give to<select className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white"><option>Only give it to the people</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Then<select className="mt-1 h-[34px] w-full rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] text-white"><option>Keep as it is</option></select></label>
        </div>
        <label className="mt-4 flex gap-2 text-[10px]"><input type="checkbox" defaultChecked />On</label>
        <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Add rule</button>
      </section>
    </div>
  );
}

export function ShortcutsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [shortcuts, setShortcuts] = useState([
    ["/mobile", "Could you please share your mobile number?", "Mobile number"],
    ["/email", "Could you please share your email address?", "Email address"],
    ["/name", "May I have your full name, please?", "Name"],
    ["/company", "Which company are you with?", "Company"],
    ["/hello", "Hello, thank you for reaching out.", "Greeting"],
    ["/thanks", "Thank you for chatting with us.", "No field"],
  ]);
  const [draft, setDraft] = useState({
    shortcut: "/mobile",
    message: "Could you please share your mobile number?",
    arabic: "",
    askFor: "Mobile number",
  });
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader
        title="Shortcuts"
        description="Ready answers for the people who reply to website chats."
        addLabel="Add a shortcut"
        onAdd={() => setDrawerOpen(true)}
      />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-[170px_1fr_160px_130px] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase tracking-[0.06em] text-[#91a5aa]"><span>Shortcut</span><span>What the visitor sees</span><span>Also ask for</span><span>Actions</span></div>
        {shortcuts.map(([shortcut, message, ask]) => (
          <div key={shortcut} className="grid grid-cols-[170px_1fr_160px_130px] items-center border-b border-[#15383d] px-4 py-3 text-[10px]">
            <code className="text-[#dce5e6]">{shortcut}</code><span className="pr-4 text-[#c1d0d2]">{message}</span><span className="text-[#91a5aa]">{ask}</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft({ shortcut, message, arabic: "", askFor: ask });
                  setDrawerOpen(true);
                }}
                className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2"
              >
                Change
              </button>
              <button
                type="button"
                aria-label={`Delete ${shortcut}`}
                onClick={() => setShortcuts((current) => current.filter((item) => item[0] !== shortcut))}
                className="grid size-[28px] place-items-center rounded-[4px] text-[#ffaaa2]"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </section>
      {drawerOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <button type="button" aria-label="Close shortcut form" onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-black/60" />
          <aside role="dialog" aria-modal="true" aria-label="Shortcut" className="relative flex h-full w-full max-w-[360px] flex-col border-l border-[#15383d] bg-[#08252a] shadow-2xl">
            <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#15383d] px-4">
              <h2 className="text-[12px] font-semibold">Add a shortcut</h2>
              <button type="button" aria-label="Close" onClick={() => setDrawerOpen(false)} className="grid size-8 place-items-center rounded-[5px] text-[#91a5aa]">
                <X size={15} />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-4">
              <label className="block text-[9px] text-[#dce5e6]">
                Shortcut
                <input
                  value={draft.shortcut}
                  onChange={(event) => setDraft((current) => ({ ...current, shortcut: event.target.value }))}
                  className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"
                />
                <span className="mt-1 block text-[8px] text-[#789096]">Letters, digits and dashes. Your team types / then this shortcut.</span>
              </label>
              <label className="mt-4 block text-[9px] text-[#dce5e6]">
                What the visitor sees
                <textarea
                  value={draft.message}
                  onChange={(event) => setDraft((current) => ({ ...current, message: event.target.value }))}
                  rows={3}
                  className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white"
                />
              </label>
              <label className="mt-4 block text-[9px] text-[#dce5e6]">
                What the visitor sees in Arabic (optional)
                <textarea
                  value={draft.arabic}
                  onChange={(event) => setDraft((current) => ({ ...current, arabic: event.target.value }))}
                  rows={3}
                  dir="rtl"
                  className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white"
                />
                <span className="mt-1 block text-[8px] text-[#789096]">Used when the chat is in Arabic. If empty, the English words are sent.</span>
              </label>
              <label className="mt-4 block text-[9px] text-[#dce5e6]">
                Also ask for
                <div className="relative mt-1">
                  <select
                    value={draft.askFor}
                    onChange={(event) => setDraft((current) => ({ ...current, askFor: event.target.value }))}
                    className="h-[36px] w-full appearance-none rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 pr-8 text-[10px] text-white"
                  >
                    {["Nothing, just send the words", "Name", "Mobile number", "Email address", "Company", "A note"].map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown size={13} className="pointer-events-none absolute right-3 top-[11px] text-[#789096]" />
                </div>
              </label>
            </div>
            <footer className="flex shrink-0 gap-2 border-t border-[#15383d] px-4 py-3">
              <button type="button" onClick={() => setDrawerOpen(false)} className="h-[34px] flex-1 rounded-[5px] border border-[#1d3d43] text-[10px]">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setShortcuts((current) => [
                    ...current.filter((item) => item[0] !== draft.shortcut),
                    [draft.shortcut, draft.message, draft.askFor],
                  ]);
                  setDrawerOpen(false);
                }}
                className="h-[34px] flex-1 rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
              >
                Save
              </button>
            </footer>
          </aside>
        </div>
      )}
    </div>
  );
}

export function WebsiteChatAnalyticsPage() {
  const [period, setPeriod] = useState(30);
  const [selectedBot, setSelectedBot] = useState("All bots");
  const metrics = [
    ["0", "Chats started"],
    ["0", "Used the bot"],
    ["0", "Left a phone or email"],
    ["0", "Leads made"],
    ["0", "Cases opened"],
    ["0", "Asked for a person"],
    ["0", "Answered by a person"],
    ["0", "Waiting for a reply now"],
    ["0", "Never answered"],
    ["-", "Middle time to first reply"],
    ["-", "Average time to first reply"],
    ["0%", "Answered within 5 minutes"],
    ["0%", "Answered within an hour"],
    ["0", "Visitor messages per chat"],
    ["0", "Chats marked done"],
    ["-", "Middle time to finish a chat"],
  ];
  const days = Array.from({ length: period }, (_, index) => index);
  const hours = Array.from({ length: 24 }, (_, index) => index);
  const botNames = ["Complaint bot", "bot 2", "bot 3"];
  const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const funnel = [
    ["Chats started", "0"],
    ["Used the bot", "0"],
    ["Left a phone or email", "0"],
    ["Asked for a person", "0"],
    ["Answered by a person", "0"],
    ["Leads made", "0"],
    ["Cases opened", "0"],
  ];

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <WebsiteChatHeader title="Analytics" description="How your website chat is doing: visitors, handovers, response speed and resulting leads or cases." />
      <p className="mt-4 text-[10px] leading-4 text-[#91a5aa]">
        How your website chat is doing: how many visitors chat, how many need a person, how fast your team answers, and what became a lead or a case. It covers the chats you may see.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[7, 30, 90].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setPeriod(value)}
            className={`h-[28px] rounded-full px-3 text-[9px] ${
              period === value
                ? "border border-[#47a0af] bg-[#183c43] text-white"
                : "border border-[#1d3d43] text-[#91a5aa]"
            }`}
          >
            Last {value} days
          </button>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-[#1d3d43] sm:block" />
        {["All bots", ...botNames].map((bot) => (
          <button
            key={bot}
            type="button"
            onClick={() => setSelectedBot(bot)}
            className={`h-[28px] max-w-full truncate rounded-full px-3 text-[9px] ${
              selectedBot === bot
                ? "border border-[#47a0af] bg-[#183c43] text-white"
                : "border border-[#1d3d43] text-[#91a5aa]"
            }`}
          >
            {bot}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.map(([value, label]) => (
          <section key={label} className="min-w-0 rounded-[7px] border border-[#15383d] bg-[#08252a] p-3">
            <p className="text-[20px] font-semibold">{value}</p>
            <p className="mt-1 text-[9px] text-[#91a5aa]">{label}</p>
          </section>
        ))}
      </div>

      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">What this tells you</h2></header>
        <div className="px-4 py-3">
          <ul className="list-disc space-y-1 pl-5 text-[10px] text-[#c1d0d2]">
            <li>Few visitors used the chat in this period.</li>
          </ul>
        </div>
      </section>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">Chats each day</h2></header>
          <div className="p-4">
            <div className="flex h-[145px] items-end gap-px" role="img" aria-label="Chats each day">
              {days.map((day) => (
                <div key={day} className="flex h-full min-w-0 flex-1 items-end">
                  <div className="h-0 w-full rounded-t-sm bg-[#47a0af]" />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[8px] text-[#789096]"><span>Last {period} days</span><span>Today</span></div>
          </div>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">How far visitors went</h2></header>
          <div className="space-y-2 p-4">
            {funnel.map(([label, value]) => (
              <div key={label}>
                <p className="flex justify-between text-[9px]"><span>{label}</span><b>{value} <span className="font-normal text-[#789096]">(0%)</span></b></p>
                <div className="mt-1 h-[10px] rounded bg-[#15383d]"><div className="h-full w-0 rounded bg-[#47a0af]" /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">By hour of the day</h2></header>
          <div className="p-4">
            <div className="flex h-[112px] items-end gap-px">
              {hours.map((hour) => (
                <div key={hour} title={`${hour}:00 - 0 chats`} className="flex h-full min-w-0 flex-1 items-end">
                  <div className="h-0 w-full rounded-t-sm bg-[#47a0af]" />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[8px] text-[#789096]"><span>0:00</span><span>12:00</span><span>23:00</span></div>
          </div>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">By day of the week</h2></header>
          <div className="p-4">
            {weekDays.map((day) => (
              <p key={day} className="flex h-[26px] items-center justify-between text-[9px]"><span>{day}</span><b>0</b></p>
            ))}
          </div>
        </section>
      </div>

      {[
        ["By bot", ["Name", "Chats", "Asked for a person", "Answered", "Leads"]],
        ["By person", ["Name", "Chats", "Asked for a person", "Answered", "Leads"]],
        ["By assignment rule", ["Name", "Chats", "Asked for a person", "Answered", "Leads"]],
      ].map(([title, columns]) => (
        <section key={String(title)} className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">{String(title)}</h2></header>
          <div className="overflow-x-auto">
            <div className="grid min-w-[620px] grid-cols-5 border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]">
              {(columns as string[]).map((column) => <span key={column}>{column}</span>)}
            </div>
            <p className="py-8 text-center text-[9px] text-[#789096]">Nothing yet.</p>
          </div>
        </section>
      ))}

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {[
          ["Pages visitors chat from", "Nothing yet."],
          ["Languages", "Nothing yet."],
          ["Words the bot did not understand", "Nothing yet."],
        ].map(([title, empty]) => (
          <section key={title} className="overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
            <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">{title}</h2></header>
            <p className="py-8 text-center text-[9px] text-[#789096]">{empty}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
