"use client";

import { MarketingHeader, SEOLayout } from "./components";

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

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[11px] font-semibold text-[#f1d46a]">{title}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function DashboardCard({ title, description }: { title: string; description: string }) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[10px] font-semibold">{title}</p>
      <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
    </section>
  );
}

export function AnalyticsHomePage() {
  const cards = [
    ["Marketing dashboard", "Campaigns, budgets by platform, reach by channel, consent and segments."],
    ["Campaign performance", "Which campaigns paid and which did not, judged by the leads they brought, leads, return on ad spend and the value won."],
    ["Customer journeys", "Who entered each journey, day by day, how many were messaged, opened, replied and bought."],
    ["Customer surveys", "How customers felt, survey by survey, from promoters, passives and detractors."],
    ["Campaign performance", "Sales, orders, customers, leads, return on ad spend and cost per order for each campaign."],
    ["Return on ad spend (ROAS)", "Sales from campaigns against what you spend, over time and by campaign, platform."],
    ["Channel performance", "Sales by where customers heard about you: each platform and messaging channel."],
    ["Medium performance", "Paid, social, organic, messages, search, in store and referral compared."],
    ["Product performance in campaigns", "The items compared, sold and how much of each item's sales came through campaigns."],
    ["Audience and consent", "Who can be reached on each channel, consent given and withdrawal."],
    ["Content and budget pacing", "Posts, ads and messages planned in the period, by channel and how much of each campaign's time."],
    ["Platform metrics", "Impressions, reach, clicks, cost per click and platform leads."],
  ];

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Analytics" />
      <Metrics items={[["New leads - 7 days", "0"], ["Posts sent - 7 days", "0"], ["Live journeys", "0"], ["Answers - 30 days", "0"]]} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <div>
            <p className="text-[10px] font-semibold">Next step: Switch on AI for your company</p>
            <p className="text-[9px] text-[#789096]">0/12 · Step 1 of 12: Switch on AI for your company</p>
          </div>
          <button className="ml-auto h-[30px] rounded-[5px] bg-[#4bad4b] px-3 text-[10px] font-semibold">Go to it</button>
        </div>
      </section>
      <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Dashboards</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {cards.map(([title, description]) => (
          <DashboardCard key={title} title={title} description={description} />
        ))}
      </div>
    </div>
  );
}

export function AnalyticsReportPiecesPage() {
  const reports = [
    ["Marketing dashboard", "Campaigns, budgets by platform, reach by channel, consent and segments."],
    ["Campaign performance", "Which campaigns paid and which did not, judged by the leads they brought."],
    ["Customer journeys", "Who entered each journey, day by day, and how many were messaged."],
    ["Customer surveys", "How customers felt, survey by survey, from promoters, passives and detractors."],
    ["Campaign performance", "Sales, orders, customers, leads, return on ad spend and cost per order."],
    ["Return on ad spend (ROAS)", "Sales from campaigns against what you spend, over time."],
    ["Channel performance", "Sales by where customers heard about you: each platform and channel."],
    ["Medium performance", "Paid, social, organic, messages, search, in store and referral."],
    ["Product performance in campaigns", "The items compared, sold and how much of each item's sales came through campaigns."],
    ["Audience and consent", "Who can be reached on each channel, consent given and withdrawal."],
    ["Content and budget pacing", "Posts, ads and messages planned in the period, by channel."],
    ["Platform metrics", "Impressions, reach, clicks, cost per click and platform leads."],
  ];

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Analytics" />
      <p className="mt-5 text-[11px] font-semibold text-[#f1d46a]">Reports</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(([title, description]) => (
          <DashboardCard key={title} title={title} description={description} />
        ))}
      </div>
    </div>
  );
}

export function AnalyticsSurveysPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Analytics" />
      <Metrics items={[["Live surveys", "0"], ["Answers - 30 days", "0"], ["Live journeys", "0"], ["Segments", "0"]]} />
      <Panel title="Customer surveys">
        <p className="text-[10px] leading-4 text-[#789096]">
          See the analytics dashboard for surveys, answers and customer sentiment.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <DashboardCard title="Surveys" description="No surveys yet." />
          <DashboardCard title="After each moment" description="No automated survey moments yet." />
          <DashboardCard title="Answers" description="No answers in the selected period." />
        </div>
      </Panel>
    </div>
  );
}

export function TeamWebsiteLeadsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="AI team" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Next steps</p>
        <div className="mt-3 rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3">
          <p className="text-[10px] font-semibold">Switch on paid AI</p>
          <p className="mt-1 text-[9px] text-[#789096]">Stops the whole team</p>
        </div>
      </section>
      <div className="mt-5 grid gap-3">
        <Panel title="3. Open Tags, then New Tag">
          <p className="text-[10px] leading-4 text-[#789096]">
            In Tag Manager, open Tags, then New. Name it Lead sent. In Tag Configuration choose Custom Event.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-[5px] bg-[#061d21] p-3 text-[9px] text-[#dce5e6]">
            {`window.dataLayer = window.dataLayer || [];\nwindow.dataLayer.push({ event: "generate_lead" });`}
          </pre>
        </Panel>
        <Panel title="Your website has only the Google tag">
          <p className="text-[10px] leading-4 text-[#789096]">
            Add the line below to the website. Google only counts events placed below the Google tag.
          </p>
          <pre className="mt-3 rounded-[5px] bg-[#061d21] p-3 text-[9px] text-[#dce5e6]">
            {`gtag("event", "generate_lead");`}
          </pre>
        </Panel>
        <Panel title="Last step in Google Analytics">
          <p className="text-[10px] leading-4 text-[#789096]">
            Send one test enquiry, then mark generate_lead as a key event in Google Analytics.
          </p>
        </Panel>
      </div>
    </div>
  );
}

export function SEOWebsitePage() {
  return (
    <SEOLayout active="Website check">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <div>
            <p className="text-[11px] font-semibold text-[#f1d46a]">Website check</p>
            <p className="mt-2 text-[9px] leading-4 text-[#789096]">
              Each week the SEO agent reads your website the way a search engine does and lists what to fix.
            </p>
            <p className="mt-2 text-[9px] text-[#789096]">Add your website in the brand profile</p>
          </div>
          <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Check the website now</button>
        </div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Where you stand</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <DashboardCard title="Google check" description="Not checked yet." />
          <DashboardCard title="Named by AI assistants" description="Not checked yet." />
        </div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">What happens next</p>
        <div className="mt-3 space-y-3">
          {[
            ["1. Add your website to the brand profile", "So the agents can check it."],
            ["2. AI answers are read again to see whether your business is named more often", "MISBA on 1 Jan 2027"],
          ].map(([title, description]) => (
            <div key={title} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
              <p className="text-[10px] font-semibold">{title}</p>
              <p className="mt-1 text-[9px] text-[#789096]">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Waiting for you</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          The website agent wrote these fixes, and your Marketing Head reviewed, corrected and approved each one before passing it to you.
        </p>
        <p className="mt-3 text-[9px] text-[#789096]">Nothing is waiting for you.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">How fixes reach your website</p>
        <div className="mt-3 space-y-3">
          {[
            ["Guide my web team", "MISBA gives a team every change: the page, what is there now, what to change it to, and how."],
            ["MISBA updates my website", "MISBA makes changes on your website itself and keeps the old text."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
              <p className="text-[10px] font-semibold">{title}</p>
              <p className="mt-1 text-[9px] leading-4 text-[#789096]">{description}</p>
            </div>
          ))}
        </div>
        <button className="mt-3 h-[30px] rounded-[5px] bg-[#4bad4b] px-3 text-[9px] font-semibold">Save</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Your Google figures (Search Console and Google Analytics)</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          Connect your own Google account, read-only, and the web analytics agent reads your real figures every day.
        </p>
        <details className="mt-3">
          <summary className="cursor-pointer text-[9px] font-semibold text-[#dce5e6]">Before you connect: what you need</summary>
          <p className="mt-2 text-[9px] leading-4 text-[#789096]">A Google account that can read the website in Search Console and Analytics.</p>
        </details>
        <button className="mt-3 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">Connect Google</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Full details of the last check</p>
        <p className="mt-3 text-[9px] text-[#789096]">No check yet. It runs each week once the agents on and your website is in the brand profile.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <p className="text-[10px] font-semibold text-[#f1d46a]">In AI answers</p>
          <button className="ml-auto h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">Check AI answers now</button>
        </div>
        <p className="mt-2 text-[9px] text-[#789096]">No reading yet. It runs each month once the AI search agent is hired.</p>
      </section>
    </SEOLayout>
  );
}

export function SEOProductsPage() {
  return (
    <SEOLayout active="Product descriptions">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Product texts for Google</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          For each product you sell online, the product SEO agent drafts what Google shows: the page title and snippet,
          a full description and an Arabic description when you write in Arabic.
        </p>
        <p className="mt-3 text-[9px] text-[#789096]">No product is sold in your online store yet (tick Sell in the online store on a product).</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[9px] leading-4 text-[#789096]">
          Every online product has its Google title, snippet, description and picture words.
        </p>
      </section>
    </SEOLayout>
  );
}

export function SEOLeadsPage() {
  return (
    <SEOLayout active="Website leads">
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Count your website leads</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          When someone sends an enquiry from your website, Google Analytics should then generate_lead.
        </p>
        <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
          <p className="text-[10px] font-semibold">Your website uses Google Tag Manager</p>
          <p className="mt-2 text-[9px] leading-4 text-[#789096]">Add the generate_lead event to your tag, then publish the change.</p>
        </div>
        <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
          <p className="text-[10px] font-semibold">Your website has only the Google tag</p>
          <p className="mt-2 text-[9px] text-[#789096]">Add the event line below the Google tag.</p>
        </div>
      </section>
    </SEOLayout>
  );
}

export function JourneyTemplatePage({ path }: { path: string }) {
  const isWelcome = path === "welcome";
  const title = isWelcome ? "Welcome a new customer" : "First purchase";
  const description = isWelcome
    ? "Welcome a new customer — WhatsApp welcome — wait 7 days"
    : "Thank you for the first purchase — WhatsApp — wait 2 days";

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <MarketingHeader title="Journeys" action="New journey" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">{title}</p>
        <p className="mt-2 text-[10px] text-[#789096]">{description}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["Start", "Wait", "Send message"].map((step) => (
            <div key={step} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
              <p className="text-[10px] font-semibold">{step}</p>
              <p className="mt-2 text-[9px] text-[#789096]">Configure this step for the journey.</p>
            </div>
          ))}
        </div>
        <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create journey</button>
      </section>
    </div>
  );
}
