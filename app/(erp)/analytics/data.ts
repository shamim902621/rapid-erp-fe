import type { Metric, ReportPanel } from "./components";

export type AnalyticsSection = {
  title: string;
  metrics: Metric[];
  chartTitle: string;
  reportPanels: ReportPanel[];
  extraPanels?: ReportPanel[];
};

const zero = (label: string, detail?: string): Metric => ({
  label,
  value: "AED 0.00",
  detail,
});

export const analyticsSections: Record<string, AnalyticsSection> = {
  sales: {
    title: "Sales",
    metrics: [
      zero("Net sales (before tax)", "vs the period before"),
      { label: "Sales", value: "0", detail: "vs the period before" },
      { label: "Average sale", value: "-", detail: "vs the period before" },
      zero("Returns", "vs the period before"),
      zero("Discounts given", "vs the period before"),
    ],
    chartTitle: "Sales by day",
    reportPanels: [
      { title: "By channel", empty: "Nothing in this period." },
      { title: "By location", empty: "Nothing in this period." },
      { title: "By salesperson or cashier", empty: "Nothing in this period." },
      { title: "Best sellers (top 20)", empty: "Nothing in this period." },
      {
        title: "Slowest sellers (sold the least)",
        empty: "Only items sold at least once in the period. Items not sold at all come with the stock dashboards.",
      },
      { title: "Busy hours", empty: "Nothing in this period." },
      {
        title: "Latest sales",
        empty: "Nothing in this period.",
        columns: ["NUMBER", "DAY", "LOCATION", "NET"],
      },
    ],
  },
  stock: {
    title: "Stock",
    metrics: [
      zero("Stock value", "today"),
      zero("Goods received", "vs the period before"),
      zero("Cost of sales", "vs the period before"),
      zero("Stock lost or found", "vs the period before"),
      zero("Dead stock", "nothing sold for 30 days"),
    ],
    chartTitle: "Stock value by location",
    reportPanels: [
      {
        title: "Stock by age",
        empty: "Age is the days since stock of an item last came in at that location.",
        rows: [
          ["Up to 30 days", "AED 0.00", "0%"],
          ["31 to 90 days", "AED 0.00", "0%"],
          ["91 to 180 days", "AED 0.00", "0%"],
          ["181 to 365 days", "AED 0.00", "0%"],
          ["Over a year or unknown", "AED 0.00", "0%"],
        ],
      },
      {
        title: "Dead stock (nothing sold for 30 days)",
        empty: "No dead stock.",
        columns: ["ITEM", "QUANTITY", "VALUE", "LAST SOLD"],
      },
      {
        title: "Running out (14 days or less)",
        empty: "Nothing is running out at the period's pace.",
        columns: ["ITEM", "QUANTITY", "DAYS OF COVER"],
      },
      {
        title: "Stock lost or found, by reason",
        empty: "No stock lost or found in the period.",
      },
    ],
  },
  profit: {
    title: "Profit",
    metrics: [
      zero("Sales (before tax)", "vs the period before"),
      zero("Cost of sales", "vs the period before"),
      zero("Gross profit", "vs the period before"),
      { label: "Gross margin", value: "-", detail: "points vs the period before" },
    ],
    chartTitle: "Gross profit by day",
    reportPanels: [
      { title: "By location", empty: "Nothing in this period." },
      { title: "By category", empty: "Nothing in this period." },
      { title: "By brand", empty: "Nothing in this period." },
      {
        title: "Most profitable items",
        empty: "Nothing in this period.",
        columns: ["ITEM", "SALES (BEFORE TAX)", "GROSS PROFIT", "MARGIN"],
      },
      {
        title: "Lowest margins",
        empty: "Nothing in this period.",
        columns: ["ITEM", "SALES (BEFORE TAX)", "GROSS PROFIT", "MARGIN"],
      },
    ],
  },
  purchasing: {
    title: "Purchasing",
    metrics: [
      zero("Purchases (before tax)", "vs the period before"),
      zero("Open purchase orders", "0 orders"),
      zero("Orders past their expected day", "today"),
      { label: "Delivery on time", value: "-", detail: "0 receipts" },
    ],
    chartTitle: "Purchases by day",
    reportPanels: [
      { title: "Purchases by supplier", empty: "Nothing in this period." },
      { title: "Open orders by supplier", empty: "Nothing in this period." },
      { title: "On time by supplier (worst first)", empty: "Nothing in this period." },
      {
        title: "Biggest cost changes",
        empty: "No item was received at different costs in the period.",
        columns: ["ITEM", "FIRST COST", "LATEST COST", "CHANGE"],
      },
    ],
  },
  customers: {
    title: "Customers",
    metrics: [
      { label: "Customers who bought", value: "0", detail: "vs the period before" },
      { label: "New customers", value: "0", detail: "AED 0.00" },
      { label: "Returning customers", value: "0", detail: "AED 0.00" },
      { label: "Spend per customer", value: "-", detail: "vs the period before" },
    ],
    chartTitle: "Top customers",
    reportPanels: [
      { title: "New leads", empty: "0", columns: ["LEADS", "VALUE"] },
      { title: "Won", empty: "AED 0.00", columns: ["DEALS", "VALUE"] },
      { title: "Win rate", empty: "-", columns: ["RATE", "PERIOD"] },
      { title: "Days to win", empty: "-", columns: ["DAYS", "AVERAGE"] },
      { title: "Leads by source", empty: "Nothing in this period." },
      {
        title: "Open pipeline",
        rows: [
          ["Discovery", "AED 0.00", "0%"],
          ["Needs analysis", "AED 0.00", "0%"],
          ["Proposal", "AED 0.00", "0%"],
          ["Negotiation", "AED 0.00", "0%"],
        ],
      },
      { title: "Won by person", empty: "Nothing in this period." },
      {
        title: "Activity by person",
        columns: ["PERSON", "ACTIVITIES DONE", "VISITS DONE", "VISITS STILL PLANNED"],
      },
    ],
  },
  marketing: {
    title: "Marketing",
    metrics: [
      { label: "Campaigns running", value: "0", detail: "in the period" },
      zero("Ad budget", "in the period"),
      zero("Sales with the campaigns' promotions", "in the period"),
      { label: "Consent given", value: "0", detail: "0 withdrawn" },
    ],
    chartTitle: "Campaign results",
    reportPanels: [
      {
        title: "Campaign results",
        empty: "Nothing in this period.",
        columns: ["CAMPAIGN", "GOAL", "STATUS", "AD BUDGET", "SALES", "SALES PER UNIT"],
      },
      {
        title: "Consent given and withdrawn, by channel",
        rows: [
          ["Email", "+0 / -0", "0%"],
          ["SMS", "+0 / -0", "0%"],
          ["WhatsApp", "+0 / -0", "0%"],
        ],
      },
    ],
  },
  finance: {
    title: "Finance",
    metrics: [
      zero("Income", "in the period"),
      zero("Net profit", "in the period"),
      zero("Owed to us", "today"),
      zero("Cash and bank", "today"),
    ],
    chartTitle: "Net profit by month (12 months)",
    reportPanels: [
      {
        title: "What customers owe, by age",
        rows: [
          ["Not yet due", "AED 0.00", "0%"],
          ["1 to 30 days late", "AED 0.00", "0%"],
          ["31 to 60 days late", "AED 0.00", "0%"],
          ["61 to 90 days late", "AED 0.00", "0%"],
          ["Over 90 days late", "AED 0.00", "0%"],
        ],
      },
      {
        title: "What we owe suppliers, by age",
        rows: [
          ["Not yet due", "AED 0.00", "0%"],
          ["1 to 30 days late", "AED 0.00", "0%"],
          ["31 to 60 days late", "AED 0.00", "0%"],
          ["61 to 90 days late", "AED 0.00", "0%"],
          ["Over 90 days late", "AED 0.00", "0%"],
        ],
      },
      {
        title: "Cash and bank",
        rows: [
          ["Main bank account", "AED 0.00", "0%"],
          ["Cash", "AED 0.00", "0%"],
        ],
      },
      {
        title: "Tax by month",
        empty: "Nothing in this period.",
        columns: ["MONTH", "CHARGED ON SALES", "RECOVERABLE ON PURCHASES", "NET TO PAY"],
      },
    ],
  },
};

export const overviewSection: AnalyticsSection = {
  title: "Overview",
  metrics: [
    zero("Stock value", "today"),
    zero("Gross profit"),
    zero("Purchases (before tax)"),
    zero("Owed to us"),
    zero("Cash and bank"),
    zero("Net sales (before tax)", "vs the period before"),
    { label: "Sales", value: "0", detail: "vs the period before" },
    { label: "Average sale", value: "-", detail: "vs the period before" },
    zero("Returns", "vs the period before"),
    zero("Discounts given", "vs the period before"),
  ],
  chartTitle: "Sales by day",
  reportPanels: [
    { title: "By channel", empty: "Nothing in this period." },
    { title: "By location", empty: "Nothing in this period." },
    { title: "Best sellers", empty: "Nothing in this period." },
    {
      title: "Forecast and unusual days",
      empty: "No unusual days in the period.",
    },
  ],
};
