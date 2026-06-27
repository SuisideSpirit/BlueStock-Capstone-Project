PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS dim_fund (
  amfi_code TEXT PRIMARY KEY,
  fund_house TEXT,
  scheme_name TEXT,
  category TEXT,
  sub_category TEXT,
  plan TEXT,
  launch_date DATE,
  benchmark TEXT,
  expense_ratio_pct REAL,
  exit_load_pct REAL,
  min_sip_amount REAL,
  min_lumpsum_amount REAL,
  fund_manager TEXT,
  risk_category TEXT,
  sebi_category_code TEXT
);

CREATE TABLE IF NOT EXISTS fact_nav (
  amfi_code TEXT,
  date DATE,
  nav REAL,
  daily_return_pct REAL
);

CREATE TABLE IF NOT EXISTS fact_transactions (
  investor_id TEXT,
  transaction_date TEXT,
  amfi_code TEXT,
  transaction_type TEXT,
  amount_inr REAL,
  state TEXT,
  city TEXT,
  city_tier TEXT,
  age_group TEXT,
  gender TEXT,
  annual_income_lakh REAL,
  payment_mode TEXT,
  kyc_status TEXT
);

CREATE TABLE IF NOT EXISTS fact_performance (
  amfi_code REAL,
  scheme_name TEXT,
  fund_house TEXT,
  category TEXT,
  plan TEXT,
  return_1yr_pct REAL,
  return_3yr_pct REAL,
  return_5yr_pct REAL,
  benchmark_3yr_pct REAL,
  alpha REAL,
  beta REAL,
  sharpe_ratio REAL,
  sortino_ratio REAL,
  std_dev_ann_pct REAL,
  max_drawdown_pct REAL,
  aum_crore REAL,
  expense_ratio_pct REAL,
  morningstar_rating REAL,
  risk_grade TEXT,
  negative_sharpe_flag REAL,
  expense_ratio_valid_flag REAL
);

CREATE TABLE IF NOT EXISTS fact_aum (
  date DATE,
  fund_house TEXT,
  aum_lakh_crore REAL,
  aum_crore REAL,
  num_schemes REAL
);

CREATE TABLE IF NOT EXISTS fact_sip (
  month DATE,
  sip_inflow_crore REAL,
  active_sip_accounts_crore REAL,
  new_sip_accounts_lakh REAL,
  sip_aum_lakh_crore REAL,
  yoy_growth_pct REAL
);

CREATE TABLE IF NOT EXISTS fact_category_inflows (
  month DATE,
  category TEXT,
  net_inflow_crore REAL
);

CREATE TABLE IF NOT EXISTS fact_folios (
  month DATE,
  total_folios_crore REAL,
  equity_folios_crore REAL,
  debt_folios_crore REAL,
  hybrid_folios_crore REAL,
  others_folios_crore REAL
);

CREATE TABLE IF NOT EXISTS fact_portfolio (
  amfi_code TEXT,
  stock_symbol TEXT,
  stock_name TEXT,
  sector TEXT,
  weight_pct REAL,
  market_value_cr REAL,
  current_price_inr REAL,
  portfolio_date TEXT
);

CREATE TABLE IF NOT EXISTS fact_benchmark (
  date DATE,
  index_name TEXT,
  close_value REAL
);

CREATE INDEX IF NOT EXISTS idx_fact_nav_code_date ON fact_nav(amfi_code, date);

CREATE INDEX IF NOT EXISTS idx_fact_transactions_code_date ON fact_transactions(amfi_code, transaction_date);
