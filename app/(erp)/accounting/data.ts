import type { ModuleConfig } from "../module-ui";

const table = (title: string, columns: string[], empty: string, description?: string): ModuleConfig => ({
  eyebrow: "Accounting",
  title,
  description,
  columns,
  empty,
});

export const accountingConfigs: Record<string, ModuleConfig> = {
  balances: table("Customer balances", ["CUSTOMER", "OWED TO US", "NOT YET DUE", "1 TO 30 DAYS", "31 TO 60 DAYS", "61 TO 90 DAYS", "OVER 90 DAYS"], "No customer owes anything."),
  receipts: table("Customer receipts", ["NUMBER", "DATE", "CUSTOMER", "PAID INTO", "AMOUNT", "STATUS"], "No receipts yet.", "Money received from customers, set against their invoices."),
  refunds: table("Customer refunds", ["NUMBER", "DATE", "CUSTOMER", "PAY FROM", "AMOUNT", "STATUS"], "No refunds yet.", "Money paid back to customers out of their credit, a deposit given back, an overpayment, a credit note paid out."),
  cheques: table("Cheques", ["NUMBER", "CHEQUE DATE", "CUSTOMER OR SUPPLIER", "CHEQUE NUMBER", "AMOUNT", "STATUS"], "No cheques here.", "Post-dated and security cheques from customers, and cheques issued to suppliers."),
  "card-settlements": table("Card settlements", ["NUMBER", "DATE", "PROVIDER", "SETTLED BEFORE THEIR FEE", "THEIR SHARE", "THEIR FEE", "PAID INTO"], "No settlements yet.", "When a card acquirer or an instalment provider pays you for card and instalment sales."),
  "bad-debt": table("Bad debts", ["CUSTOMER", "DOCUMENT", "DATE", "STILL OWED", "AGE"], "Nothing here.", "Customers' amounts long overdue. Writing one off closes it as a bad debt."),
  payables: table("Supplier balances", ["SUPPLIER", "OWED", "NOT YET DUE", "1 TO 30 DAYS", "31 TO 60 DAYS", "61 TO 90 DAYS", "OVER 90 DAYS"], "Nothing is owed to suppliers.", "What you owe each supplier, by how overdue it is."),
  bills: {
    ...table("Bills", ["NUMBER", "DATE", "SUPPLIER", "SUPPLIER'S INVOICE NUMBER", "TOTAL", "STATUS"], "No bills yet.", "Supplier bills without a purchase order: rent, utilities, services, freight, a forwarder's bill for landed costs."),
    action: "New bill",
    fields: ["Supplier", "Supplier's invoice number", "Date", "Due date", "Currency", "From outside the country", "Note"],
  },
  payments: {
    ...table("Supplier payments", ["NUMBER", "DATE", "SUPPLIER", "PAY FROM", "AMOUNT", "STATUS"], "No supplier payments yet.", "Payments to suppliers from your bank or cash accounts."),
    action: "New payment",
    fields: ["Supplier", "Pay from", "Amount", "Date", "Reference", "Note"],
  },
  "supplier-statements": table("Supplier statements", ["SUPPLIER", "STATEMENT DATE", "THEIR CLOSING BALANCE", "STATUS"], "No statement checks yet."),
  bank: {
    eyebrow: "Accounting",
    title: "Bank and cash",
    description: "Your bank and cash accounts. Import a statement to match it against what is in the books.",
    columns: ["NAME", "TYPE", "LEDGER ACCOUNT", "BALANCE IN THE BOOKS", "TO MATCH"],
    empty: "No accounts yet.",
    action: "Add account",
    fields: ["Name", "Type", "Ledger account", "Currency", "Bank", "IBAN"],
  },
  transfers: {
    ...table("Bank and cash transfers", ["NUMBER", "DATE", "FROM", "TO", "AMOUNT", "REFERENCE"], "No transfers yet."),
    action: "New transfer",
    fields: ["From", "To", "Amount", "Date", "Reference", "Note"],
  },
  journal: {
    ...table("Journal entries", ["NUMBER", "DATE", "DESCRIPTION", "TYPE", "DEBIT", "STATUS"], "No journal entries yet.", "Every entry in the books. Documents post their own entries; manual and opening entries are added here."),
    action: "New journal entry",
    fields: ["Date", "Description", "Opening balances"],
  },
  accounts: {
    eyebrow: "Accounting",
    title: "Chart of accounts",
    description: "Your accounts, grouped under headings. Rename, add or switch off accounts as you need.",
    columns: ["CODE", "NAME", "TYPE", "CORPORATE TAX REPORT TAG", "BALANCE"],
    empty: "No accounts yet.",
    action: "Add account",
    fields: ["Code", "Name", "Name (Arabic)", "Under", "Type", "Corporate tax report tag", "Heading only"],
  },
  "trial-balance": table("Trial balance", ["CODE", "NAME", "DEBIT", "CREDIT"], "Nothing posted yet.", "The balance of every account at the end of a day."),
  "profit-loss": {
    eyebrow: "Accounting",
    title: "Profit and loss",
    description: "Income and expenses for a period, and the profit or loss.",
    metrics: [["Total income", "AED 0.00"], ["Total expenses", "AED 0.00"], ["Profit", "AED 0.00"]],
  },
  "balance-sheet": {
    eyebrow: "Accounting",
    title: "Balance sheet",
    description: "What the company owns and owes at the end of a day.",
    metrics: [["Total assets", "AED 0.00"], ["Total liabilities", "AED 0.00"], ["Equity", "AED 0.00"]],
  },
  vat: {
    eyebrow: "Accounting",
    title: "VAT return",
    description: "Worked out from the tax lines in your books for the period.",
    columns: ["BOX", "DESCRIPTION", "AMOUNT", "VAT AMOUNT", "ADJUSTMENT"],
    empty: "No VAT return data yet.",
  },
  "corporate-tax": {
    eyebrow: "Accounting",
    title: "Corporate tax report",
    description: "The period's accounting profit and the accounts tagged for corporate tax.",
    metrics: [["Accounting profit", "AED 0.00"], ["Taxable profit", "AED 0.00"], ["Tax", "AED 0.00"]],
  },
  opening: {
    eyebrow: "Accounting",
    title: "Opening balances",
    description: "Bring balances over from your old system. Account balances become a draft opening entry to check and post.",
    action: "Import",
    fields: ["Statement file", "Choose File", "Columns: account, debit, credit, description"],
  },
};
