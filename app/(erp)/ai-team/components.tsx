"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Crown,
  Lightbulb,
  Target,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

export function AIPageHeader() {
  const [active, setActive] = useState(false);

  return (
    <div className="flex items-center">
      <h1 className="text-[18px] font-semibold text-[#e8edf4]">Your AI team</h1>
      <button
        type="button"
        aria-label="Show AI team tip"
        aria-pressed={active}
        onClick={() => setActive((value) => !value)}
        className={`ml-auto grid size-8 place-items-center rounded-[6px] transition-colors ${
          active
            ? "bg-[#ffb547] text-[#402500] shadow-[0_0_18px_rgba(255,152,0,.28)]"
            : "bg-[#ff9800] text-white"
        }`}
      >
        <Lightbulb size={17} />
      </button>
    </div>
  );
}

export function AIBlockerCard({
  number,
  title,
  description,
  action,
  critical = false,
}: {
  number: number;
  title: string;
  description: string;
  action: string;
  critical?: boolean;
}) {
  return (
    <article className="h-[74px] overflow-hidden rounded-[7px] border border-[#343b45] bg-[#171b22] px-[16px] py-[9px]">
      <div className="flex items-start gap-3">
        <span className="text-[12px] font-medium text-[#9aa6b5]">{number}.</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[12px] font-semibold text-[#e8edf4]">{title}</h3>
          <p className="mt-1 text-[11px] leading-4 text-[#9aa6b5]">{description}</p>
          <button className="mt-1 text-[11px] font-medium text-[#e8edf4] hover:text-white">
            {action}
          </button>
        </div>
        <span
          className={`mt-0.5 rounded-[4px] px-2 py-1 text-[9px] ${
            critical
              ? "bg-[#743329] text-[#ffb3a7]"
              : "bg-[#243247] text-[#9eb2c9]"
          }`}
        >
          {critical ? "Stops the whole team" : "You do this"}
        </span>
      </div>
    </article>
  );
}

export function MarketingHeadPanel() {
  return (
    <section className="h-[84px] overflow-hidden rounded-[8px] border border-[#343b45] bg-[#171b22] px-[16px] py-[12px]">
      <h2 className="text-[13px] font-semibold text-[#e8edf4]">From your Marketing Head</h2>
      <p className="mt-1 text-[11px] leading-4 text-[#9aa6b5]">
        I am responsible for everything my team does. These are the things holding us back,
        most important first, with exactly what to do.
      </p>
      <div className="mt-4 space-y-[10px]">
        <AIBlockerCard
          number={1}
          title="Paid AI is not switched on"
          description="None of my agents can plan, write or check anything until it is on."
          action="Open Settings > AI"
          critical
        />
        <AIBlockerCard
          number={2}
          title="I am not at work yet"
          description="Without me nobody briefs the agents, reviews their work or follows up what is stuck."
          action="Hire the head"
        />
      </div>
    </section>
  );
}

type Goal = {
  id: number;
  name: string;
  description: string;
  targetDate: string;
  priority: string;
};

export function AddGoalDialog({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (goal: Omit<Goal, "id">) => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), description, targetDate, priority });
    setName("");
    setDescription("");
    setTargetDate("");
    setPriority("Medium");
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/70 px-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-goal-title"
        className="w-full max-w-[480px] rounded-[8px] border border-[#343b45] bg-[#171b22] p-5 shadow-2xl"
      >
        <div className="flex items-center">
          <h2 id="add-goal-title" className="text-[16px] font-semibold text-[#e8edf4]">
            Add a goal
          </h2>
          <button
            type="button"
            aria-label="Close add goal dialog"
            onClick={onClose}
            className="ml-auto text-[#9aa6b5] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block text-[11px] text-[#c6ced8]">
            Goal name
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 h-10 w-full rounded-[5px] border border-[#343b45] bg-[#0d1117] px-3 text-[12px] text-[#e8edf4] outline-none focus:border-[#ff9800]"
            />
          </label>
          <label className="block text-[11px] text-[#c6ced8]">
            Description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              className="mt-2 w-full resize-none rounded-[5px] border border-[#343b45] bg-[#0d1117] px-3 py-2 text-[12px] text-[#e8edf4] outline-none focus:border-[#ff9800]"
            />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-[11px] text-[#c6ced8]">
              Target date
              <input
                type="date"
                value={targetDate}
                onChange={(event) => setTargetDate(event.target.value)}
                className="mt-2 h-10 w-full rounded-[5px] border border-[#343b45] bg-[#0d1117] px-3 text-[12px] text-[#e8edf4] outline-none focus:border-[#ff9800]"
              />
            </label>
            <label className="block text-[11px] text-[#c6ced8]">
              Priority
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="mt-2 h-10 w-full rounded-[5px] border border-[#343b45] bg-[#0d1117] px-3 text-[12px] text-[#e8edf4] outline-none focus:border-[#ff9800]"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-[5px] border border-[#343b45] px-4 text-[11px] text-[#c6ced8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-[5px] bg-[#ff9800] px-4 text-[11px] font-semibold text-white"
            >
              Save
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function CompanyGoalsCard() {
  const [open, setOpen] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);

  function saveGoal(goal: Omit<Goal, "id">) {
    setGoals((current) => [...current, { ...goal, id: Date.now() }]);
    setOpen(false);
  }

  return (
    <>
      <section className="min-h-[253px] rounded-[8px] border border-[#343b45] bg-[#171b22] px-[16px] py-[16px]">
        <div className="flex items-start">
          <div>
            <h2 className="flex items-center gap-2 text-[13px] font-semibold text-[#e8edf4]">
              <Target size={14} />
              Company goals
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-[#9aa6b5]">
              What the whole business wants this year. Each department&apos;s goals serve one of these.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ml-auto h-8 rounded-[5px] bg-[#ff9800] px-3 text-[11px] font-semibold text-white"
          >
            Add a goal
          </button>
        </div>
        {goals.length === 0 ? (
          <p className="mt-2 text-[11px] text-[#9aa6b5]">
            No goals yet. Add one so every task shows why it exists.
          </p>
        ) : (
          <div className="mt-4 space-y-2">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="rounded-[6px] border border-[#343b45] bg-[#0d1117] px-3 py-3"
              >
                <div className="flex items-center">
                  <p className="text-[12px] font-semibold text-[#e8edf4]">{goal.name}</p>
                  <span className="ml-auto rounded bg-[#243247] px-2 py-1 text-[9px] text-[#9eb2c9]">
                    {goal.priority}
                  </span>
                </div>
                {goal.description && (
                  <p className="mt-1 text-[10px] text-[#9aa6b5]">{goal.description}</p>
                )}
                {goal.targetDate && (
                  <p className="mt-2 text-[9px] text-[#778493]">Target: {goal.targetDate}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
      <AddGoalDialog open={open} onClose={() => setOpen(false)} onSave={saveGoal} />
    </>
  );
}

export function AIManagementCard() {
  return (
    <section className="mx-auto w-full max-w-[500px] rounded-[7px] border border-[#343b45] bg-[#f4f5f6] px-[16px] py-[14px] text-[#111827]">
      <div className="flex items-start gap-3">
        <Crown size={18} className="mt-0.5 shrink-0" />
        <div>
          <h2 className="text-[12px] font-semibold">You and your managers</h2>
          <p className="mt-1 text-[11px] leading-5 text-[#52606f]">
            Set the direction and approve what you chose to approve. The agents never act outside
            your instructions and limits.
          </p>
        </div>
      </div>
    </section>
  );
}

export function HierarchyConnector() {
  return (
    <div aria-hidden="true" className="mx-auto h-[35px] w-px bg-[#343b45]">
      <div className="mx-auto h-full w-px border-l border-dashed border-[#343b45]" />
    </div>
  );
}

export function AIChiefOfStaffCard() {
  return (
    <section className="mx-auto h-[70px] w-full max-w-[500px] overflow-hidden rounded-[7px] border border-dashed border-[#343b45] bg-[#171b22] px-[16px] py-[10px]">
      <div className="flex items-start gap-3">
        <UserRound size={18} className="mt-0.5 shrink-0 text-[#9aa6b5]" />
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[12px] font-semibold text-[#e8edf4]">AI Chief of Staff</h2>
            <span className="text-[9px] text-[#778493]">Coming after the department heads</span>
          </div>
          <p className="mt-1 text-[11px] leading-4 text-[#9aa6b5]">
            One point of contact for every department: a morning brief, and your requests sent to
            the right team.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MarketingHeadDetails() {
  return (
    <section className="rounded-[8px] border border-[#343b45] bg-[#171b22] px-[16px] py-[16px]">
      <div className="flex items-start gap-3">
        <span className="grid size-9 place-items-center rounded-[6px] bg-[#202936] text-[#9aa6b5]">
          <UsersRound size={18} />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-[#e8edf4]">Marketing Head (CMO)</p>
          <p className="mt-1 text-[10px] leading-4 text-[#778493]">
            Not hired yet. Until the head arrives, you manage these agents directly on this page.
          </p>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-[10px] text-[#9aa6b5]">
        <p>○ Comment reply agent</p>
        <p>◎ Paid ads agent</p>
        <p>◎ Website check (SEO) agent</p>
        <p>□ Web analytics agent</p>
      </div>
      <div className="mt-4 flex items-center text-[10px] text-[#9aa6b5]">
        <span>0 of 4 agents on</span>
        <button className="ml-auto text-[#e8edf4]">Open the team</button>
      </div>
    </section>
  );
}
