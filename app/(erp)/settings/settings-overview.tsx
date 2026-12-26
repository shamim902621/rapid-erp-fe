"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { settingsGroups } from "./settings-data";

export function SettingsOverview() {
  const [query, setQuery] = useState("");
  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return settingsGroups;

    return settingsGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          `${group.title} ${item.title} ${item.description}`
            .toLowerCase()
            .includes(normalizedQuery),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <div id="all-settings" className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <header>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          Settings
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">All settings</h1>
        <p className="mt-2 max-w-[1100px] text-[11px] leading-4 text-[#91a5aa]">
          Everything you can set up in Rapid ERP, in one place. Only the settings your role may open
          are listed; type a word to find one.
        </p>
      </header>

      <label className="mt-[18px] flex h-[34px] w-full max-w-[350px] items-center gap-2 rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[#91a5aa] focus-within:border-[#47a0af]">
        <Search size={14} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a setting..."
          aria-label="Find a setting"
          className="h-full min-w-0 flex-1 bg-transparent text-[11px] text-white outline-none placeholder:text-[#71898e]"
        />
      </label>

      <div className="mt-[18px] space-y-[18px]">
        {filteredGroups.map((group) => (
          <section key={group.title} aria-labelledby={`settings-${group.title}`}>
            <h2
              id={`settings-${group.title}`}
              className="mb-[9px] text-[10px] font-semibold uppercase tracking-[0.04em] text-[#91a5aa]"
            >
              {group.title}
            </h2>
            <div className="grid gap-[9px] md:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    href={`/settings/${item.slug}`}
                    key={item.slug}
                    className="flex min-h-[74px] scroll-mt-5 items-start gap-[10px] rounded-[7px] border border-[#15383d] bg-[#08252a] px-3 py-[11px] transition-colors hover:border-[#285c63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#47a0af]"
                  >
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-[6px] bg-[#1d3d43] text-[#c1d0d2]">
                      <Icon size={15} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#e5eeee]">
                        {item.title}
                      </span>
                      {item.description && (
                        <span className="mt-1 block text-[10px] leading-[14px] text-[#91a5aa]">
                          {item.description}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
        {filteredGroups.length === 0 && (
          <p className="rounded-[7px] border border-[#15383d] bg-[#08252a] px-4 py-6 text-[11px] text-[#91a5aa]">
            No settings found.
          </p>
        )}
      </div>
    </div>
  );
}
