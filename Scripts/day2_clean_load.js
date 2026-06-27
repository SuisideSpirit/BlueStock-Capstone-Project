const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const ROOT = path.resolve(__dirname, "..");
const RAW = path.join(ROOT, "data", "raw");
const PROCESSED = path.join(ROOT, "data", "processed");
const SQL_DIR = path.join(ROOT, "sql");
const DB_PATH = path.join(ROOT, "bluestock_mf.db");

fs.mkdirSync(PROCESSED, { recursive: true });
fs.mkdirSync(SQL_DIR, { recursive: true });

const files = {
  fund_master: "01_fund_master.csv",
  nav_history: "02_nav_history.csv",
  aum_by_fund_house: "03_aum_by_fund_house.csv",
  monthly_sip_inflows: "04_monthly_sip_inflows.csv",
  category_inflows: "05_category_inflows.csv",
  industry_folio_count: "06_industry_folio_count.csv",
  scheme_performance: "07_scheme_performance.csv",
  investor_transactions: "08_investor_transactions.csv",
  portfolio_holdings: "09_portfolio_holdings.csv",
  benchmark_indices: "10_benchmark_indices.csv",
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const n = text[i + 1];
    if (quoted) {
      if (c === '"' && n === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c !== "\r") {
      field += c;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  const headers = rows.shift();
  return rows.filter((r) => r.length === headers.length).map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
}

function toCsv(rows, headers) {
  const esc = (v) => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n") + "\n";
}

function readCsv(file) {
  return parseCsv(fs.readFileSync(path.join(RAW, file), "utf8"));
}

function writeClean(file, rows, headers) {
  fs.writeFileSync(path.join(PROCESSED, file), toCsv(rows, headers));
}

const num = (v) => {
  const n = Number(String(v ?? "").replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : null;
};
const isoDate = (v) => {
  const d = new Date(String(v ?? "").trim());
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
};
const monthDate = (v) => {
  const s = String(v ?? "").trim();
  if (/^\d{4}-\d{2}$/.test(s)) return `${s}-01`;
  return isoDate(s);
};
const cleanText = (v) => String(v ?? "").trim();

function uniqueRows(rows, keyFn) {
  const seen = new Set();
  const out = [];
  for (const row of rows) {
    const key = keyFn(row);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(row);
    }
  }
  return out;
}

function cleanFundMaster(rows) {
  const out = rows.map((r) => ({
    ...r,
    amfi_code: cleanText(r.amfi_code),
    launch_date: isoDate(r.launch_date),
    expense_ratio_pct: num(r.expense_ratio_pct),
    exit_load_pct: num(r.exit_load_pct),
    min_sip_amount: num(r.min_sip_amount),
    min_lumpsum_amount: num(r.min_lumpsum_amount),
  })).filter((r) => r.amfi_code);
  return uniqueRows(out, (r) => r.amfi_code);
}

function cleanNav(rows) {
  const out = rows.map((r) => ({
    amfi_code: cleanText(r.amfi_code),
    date: isoDate(r.date),
    nav: num(r.nav),
  })).filter((r) => r.amfi_code && r.date && r.nav > 0);
  out.sort((a, b) => a.amfi_code.localeCompare(b.amfi_code) || a.date.localeCompare(b.date));
  const deduped = uniqueRows(out, (r) => `${r.amfi_code}|${r.date}`);
  let prevCode = "";
  let prevNav = null;
  for (const r of deduped) {
    if (r.amfi_code !== prevCode) prevNav = null;
    r.daily_return_pct = prevNav ? Number((((r.nav - prevNav) / prevNav) * 100).toFixed(6)) : null;
    prevCode = r.amfi_code;
    prevNav = r.nav;
  }
  return deduped;
}

function cleanTransactions(rows) {
  const allowedKyc = new Set(["Verified", "Pending", "Rejected"]);
  const txMap = { sip: "SIP", lumpsum: "Lumpsum", lump_sum: "Lumpsum", redemption: "Redemption", redeem: "Redemption" };
  const out = rows.map((r) => {
    const rawType = cleanText(r.transaction_type).toLowerCase().replace(/\s+/g, "_");
    return {
      ...r,
      investor_id: cleanText(r.investor_id),
      transaction_date: isoDate(r.transaction_date),
      amfi_code: cleanText(r.amfi_code),
      transaction_type: txMap[rawType] || cleanText(r.transaction_type),
      amount_inr: num(r.amount_inr),
      annual_income_lakh: num(r.annual_income_lakh),
      kyc_status: allowedKyc.has(cleanText(r.kyc_status)) ? cleanText(r.kyc_status) : "Unknown",
    };
  }).filter((r) => r.investor_id && r.transaction_date && r.amfi_code && r.amount_inr > 0);
  return uniqueRows(out, (r) => `${r.investor_id}|${r.transaction_date}|${r.amfi_code}|${r.transaction_type}|${r.amount_inr}`);
}

function cleanPerformance(rows) {
  const numeric = ["return_1yr_pct", "return_3yr_pct", "return_5yr_pct", "benchmark_3yr_pct", "alpha", "beta", "sharpe_ratio", "sortino_ratio", "std_dev_ann_pct", "max_drawdown_pct", "aum_crore", "expense_ratio_pct", "morningstar_rating"];
  return rows.map((r) => {
    const o = { ...r, amfi_code: cleanText(r.amfi_code) };
    for (const c of numeric) o[c] = num(r[c]);
    o.negative_sharpe_flag = o.sharpe_ratio < 0 ? 1 : 0;
    o.expense_ratio_valid_flag = o.expense_ratio_pct >= 0.1 && o.expense_ratio_pct <= 2.5 ? 1 : 0;
    return o;
  }).filter((r) => r.amfi_code);
}

function genericClean(rows, dateColumns = [], numericColumns = []) {
  return uniqueRows(rows.map((r) => {
    const o = {};
    for (const [k, v] of Object.entries(r)) {
      if (dateColumns.includes(k)) o[k] = k === "month" ? monthDate(v) : isoDate(v);
      else if (numericColumns.includes(k)) o[k] = num(v);
      else o[k] = cleanText(v);
    }
    return o;
  }), (r) => JSON.stringify(r));
}

function createTableSql(name, columns) {
  const defs = columns.map(([c, t]) => `  ${c} ${t}`).join(",\n");
  return `CREATE TABLE IF NOT EXISTS ${name} (\n${defs}\n);`;
}

function insertRows(db, table, rows, columns) {
  if (!rows.length) return;
  const placeholders = columns.map(() => "?").join(",");
  const stmt = db.prepare(`INSERT INTO ${table} (${columns.join(",")}) VALUES (${placeholders})`);
  db.run("BEGIN TRANSACTION");
  for (const row of rows) stmt.run(columns.map((c) => row[c] ?? null));
  db.run("COMMIT");
  stmt.free();
}

function markdownTable(columns, rows) {
  if (!rows.length) return "_No rows returned._";
  const body = rows.map((r) => `| ${r.map((v) => String(v ?? "")).join(" | ")} |`).join("\n");
  return `| ${columns.join(" | ")} |\n| ${columns.map(() => "---").join(" | ")} |\n${body}`;
}

async function main() {
  const cleaned = {};
  cleaned.fund_master = cleanFundMaster(readCsv(files.fund_master));
  cleaned.nav_history = cleanNav(readCsv(files.nav_history));
  cleaned.aum_by_fund_house = genericClean(readCsv(files.aum_by_fund_house), ["date"], ["aum_lakh_crore", "aum_crore", "num_schemes"]);
  cleaned.monthly_sip_inflows = genericClean(readCsv(files.monthly_sip_inflows), ["month"], ["sip_inflow_crore", "active_sip_accounts_crore", "new_sip_accounts_lakh", "sip_aum_lakh_crore", "yoy_growth_pct"]);
  cleaned.category_inflows = genericClean(readCsv(files.category_inflows), ["month"], ["net_inflow_crore"]);
  cleaned.industry_folio_count = genericClean(readCsv(files.industry_folio_count), ["month"], ["total_folios_crore", "equity_folios_crore", "debt_folios_crore", "hybrid_folios_crore", "others_folios_crore"]);
  cleaned.scheme_performance = cleanPerformance(readCsv(files.scheme_performance));
  cleaned.investor_transactions = cleanTransactions(readCsv(files.investor_transactions));
  cleaned.portfolio_holdings = genericClean(readCsv(files.portfolio_holdings), ["portfolio_date"], ["weight_pct", "market_value_cr", "current_price_inr"]);
  cleaned.benchmark_indices = genericClean(readCsv(files.benchmark_indices), ["date"], ["close_value"]);

  for (const [name, rows] of Object.entries(cleaned)) {
    writeClean(`clean_${name}.csv`, rows, Object.keys(rows[0]));
    console.log(`${name}: ${rows.length} clean rows`);
  }

  const tableDefs = {
    dim_fund: [["amfi_code", "TEXT PRIMARY KEY"], ["fund_house", "TEXT"], ["scheme_name", "TEXT"], ["category", "TEXT"], ["sub_category", "TEXT"], ["plan", "TEXT"], ["launch_date", "DATE"], ["benchmark", "TEXT"], ["expense_ratio_pct", "REAL"], ["exit_load_pct", "REAL"], ["min_sip_amount", "REAL"], ["min_lumpsum_amount", "REAL"], ["fund_manager", "TEXT"], ["risk_category", "TEXT"], ["sebi_category_code", "TEXT"]],
    fact_nav: [["amfi_code", "TEXT"], ["date", "DATE"], ["nav", "REAL"], ["daily_return_pct", "REAL"]],
    fact_transactions: Object.keys(cleaned.investor_transactions[0]).map((c) => [c, ["amount_inr", "annual_income_lakh"].includes(c) ? "REAL" : "TEXT"]),
    fact_performance: Object.keys(cleaned.scheme_performance[0]).map((c) => [c, ["scheme_name", "fund_house", "category", "plan", "risk_grade"].includes(c) ? "TEXT" : "REAL"]),
    fact_aum: [["date", "DATE"], ["fund_house", "TEXT"], ["aum_lakh_crore", "REAL"], ["aum_crore", "REAL"], ["num_schemes", "REAL"]],
    fact_sip: Object.keys(cleaned.monthly_sip_inflows[0]).map((c) => [c, c === "month" ? "DATE" : "REAL"]),
    fact_category_inflows: [["month", "DATE"], ["category", "TEXT"], ["net_inflow_crore", "REAL"]],
    fact_folios: Object.keys(cleaned.industry_folio_count[0]).map((c) => [c, c === "month" ? "DATE" : "REAL"]),
    fact_portfolio: Object.keys(cleaned.portfolio_holdings[0]).map((c) => [c, ["amfi_code", "stock_symbol", "stock_name", "sector", "portfolio_date"].includes(c) ? "TEXT" : "REAL"]),
    fact_benchmark: [["date", "DATE"], ["index_name", "TEXT"], ["close_value", "REAL"]],
  };

  const schema = [
    "PRAGMA foreign_keys = ON;",
    ...Object.entries(tableDefs).map(([name, cols]) => createTableSql(name, cols)),
    "CREATE INDEX IF NOT EXISTS idx_fact_nav_code_date ON fact_nav(amfi_code, date);",
    "CREATE INDEX IF NOT EXISTS idx_fact_transactions_code_date ON fact_transactions(amfi_code, transaction_date);",
  ].join("\n\n");
  fs.writeFileSync(path.join(SQL_DIR, "schema.sql"), schema + "\n");

  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run(schema);
  insertRows(db, "dim_fund", cleaned.fund_master, Object.keys(cleaned.fund_master[0]));
  insertRows(db, "fact_nav", cleaned.nav_history, Object.keys(cleaned.nav_history[0]));
  insertRows(db, "fact_transactions", cleaned.investor_transactions, Object.keys(cleaned.investor_transactions[0]));
  insertRows(db, "fact_performance", cleaned.scheme_performance, Object.keys(cleaned.scheme_performance[0]));
  insertRows(db, "fact_aum", cleaned.aum_by_fund_house, Object.keys(cleaned.aum_by_fund_house[0]));
  insertRows(db, "fact_sip", cleaned.monthly_sip_inflows, Object.keys(cleaned.monthly_sip_inflows[0]));
  insertRows(db, "fact_category_inflows", cleaned.category_inflows, Object.keys(cleaned.category_inflows[0]));
  insertRows(db, "fact_folios", cleaned.industry_folio_count, Object.keys(cleaned.industry_folio_count[0]));
  insertRows(db, "fact_portfolio", cleaned.portfolio_holdings, Object.keys(cleaned.portfolio_holdings[0]));
  insertRows(db, "fact_benchmark", cleaned.benchmark_indices, Object.keys(cleaned.benchmark_indices[0]));
  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));

  const queries = [
    ["Top 5 funds by AUM", "SELECT scheme_name, fund_house, aum_crore FROM fact_performance ORDER BY aum_crore DESC LIMIT 5;"],
    ["Average NAV per month", "SELECT amfi_code, substr(date,1,7) AS month, ROUND(AVG(nav),4) AS avg_nav FROM fact_nav GROUP BY amfi_code, month ORDER BY amfi_code, month LIMIT 20;"],
    ["SIP inflow YoY growth", "SELECT month, sip_inflow_crore, yoy_growth_pct FROM fact_sip ORDER BY month;"],
    ["Transactions by state", "SELECT state, COUNT(*) AS transactions, ROUND(SUM(amount_inr),2) AS total_amount FROM fact_transactions GROUP BY state ORDER BY total_amount DESC LIMIT 10;"],
    ["Funds with expense ratio below 1%", "SELECT amfi_code, scheme_name, expense_ratio_pct FROM dim_fund WHERE expense_ratio_pct < 1 ORDER BY expense_ratio_pct;"],
    ["Top categories by net inflow", "SELECT category, ROUND(SUM(net_inflow_crore),2) AS total_inflow FROM fact_category_inflows GROUP BY category ORDER BY total_inflow DESC;"],
    ["Best 3-year returns", "SELECT scheme_name, return_3yr_pct, benchmark_3yr_pct, alpha FROM fact_performance ORDER BY return_3yr_pct DESC LIMIT 10;"],
    ["Negative Sharpe funds", "SELECT scheme_name, sharpe_ratio FROM fact_performance WHERE negative_sharpe_flag = 1 ORDER BY sharpe_ratio;"],
    ["Portfolio sector concentration", "SELECT sector, ROUND(SUM(weight_pct),2) AS total_weight_pct FROM fact_portfolio GROUP BY sector ORDER BY total_weight_pct DESC;"],
    ["Latest benchmark close", "SELECT index_name, date, close_value FROM fact_benchmark WHERE date IN (SELECT MAX(date) FROM fact_benchmark b2 WHERE b2.index_name = fact_benchmark.index_name) ORDER BY index_name;"],
  ];
  let queryDoc = "-- Day 2 analytics queries with captured results\n\n";
  for (let i = 0; i < queries.length; i++) {
    const [title, sql] = queries[i];
    queryDoc += `-- ${i + 1}. ${title}\n${sql}\n`;
    const res = db.exec(sql)[0];
    queryDoc += `-- Results:\n${res ? markdownTable(res.columns, res.values).split("\n").map((l) => `-- ${l}`).join("\n") : "-- _No rows returned._"}\n\n`;
  }
  fs.writeFileSync(path.join(SQL_DIR, "queries.sql"), queryDoc);

  const dict = ["# Data Dictionary", "", "Generated from Day 2 cleaned datasets.", ""];
  for (const [name, rows] of Object.entries(cleaned)) {
    dict.push(`## clean_${name}.csv`, "", "| Column | Inferred Type | Source |", "| --- | --- | --- |");
    for (const col of Object.keys(rows[0])) {
      const sample = rows.find((r) => r[col] !== null && r[col] !== "")?.[col];
      const type = typeof sample === "number" ? "REAL" : /date|month/.test(col) ? "DATE/TEXT" : "TEXT";
      dict.push(`| ${col} | ${type} | ${files[name]} |`);
    }
    dict.push("");
  }
  fs.writeFileSync(path.join(SQL_DIR, "data_dictionary.md"), dict.join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
