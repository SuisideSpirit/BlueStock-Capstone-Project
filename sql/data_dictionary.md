# Data Dictionary

Generated from Day 2 cleaned datasets.

## clean_fund_master.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| amfi_code | TEXT | 01_fund_master.csv |
| fund_house | TEXT | 01_fund_master.csv |
| scheme_name | TEXT | 01_fund_master.csv |
| category | TEXT | 01_fund_master.csv |
| sub_category | TEXT | 01_fund_master.csv |
| plan | TEXT | 01_fund_master.csv |
| launch_date | DATE/TEXT | 01_fund_master.csv |
| benchmark | TEXT | 01_fund_master.csv |
| expense_ratio_pct | REAL | 01_fund_master.csv |
| exit_load_pct | REAL | 01_fund_master.csv |
| min_sip_amount | REAL | 01_fund_master.csv |
| min_lumpsum_amount | REAL | 01_fund_master.csv |
| fund_manager | TEXT | 01_fund_master.csv |
| risk_category | TEXT | 01_fund_master.csv |
| sebi_category_code | TEXT | 01_fund_master.csv |

## clean_nav_history.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| amfi_code | TEXT | 02_nav_history.csv |
| date | DATE/TEXT | 02_nav_history.csv |
| nav | REAL | 02_nav_history.csv |
| daily_return_pct | REAL | 02_nav_history.csv |

## clean_aum_by_fund_house.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| date | DATE/TEXT | 03_aum_by_fund_house.csv |
| fund_house | TEXT | 03_aum_by_fund_house.csv |
| aum_lakh_crore | REAL | 03_aum_by_fund_house.csv |
| aum_crore | REAL | 03_aum_by_fund_house.csv |
| num_schemes | REAL | 03_aum_by_fund_house.csv |

## clean_monthly_sip_inflows.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| month | DATE/TEXT | 04_monthly_sip_inflows.csv |
| sip_inflow_crore | REAL | 04_monthly_sip_inflows.csv |
| active_sip_accounts_crore | REAL | 04_monthly_sip_inflows.csv |
| new_sip_accounts_lakh | REAL | 04_monthly_sip_inflows.csv |
| sip_aum_lakh_crore | REAL | 04_monthly_sip_inflows.csv |
| yoy_growth_pct | REAL | 04_monthly_sip_inflows.csv |

## clean_category_inflows.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| month | DATE/TEXT | 05_category_inflows.csv |
| category | TEXT | 05_category_inflows.csv |
| net_inflow_crore | REAL | 05_category_inflows.csv |

## clean_industry_folio_count.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| month | DATE/TEXT | 06_industry_folio_count.csv |
| total_folios_crore | REAL | 06_industry_folio_count.csv |
| equity_folios_crore | REAL | 06_industry_folio_count.csv |
| debt_folios_crore | REAL | 06_industry_folio_count.csv |
| hybrid_folios_crore | REAL | 06_industry_folio_count.csv |
| others_folios_crore | REAL | 06_industry_folio_count.csv |

## clean_scheme_performance.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| amfi_code | TEXT | 07_scheme_performance.csv |
| scheme_name | TEXT | 07_scheme_performance.csv |
| fund_house | TEXT | 07_scheme_performance.csv |
| category | TEXT | 07_scheme_performance.csv |
| plan | TEXT | 07_scheme_performance.csv |
| return_1yr_pct | REAL | 07_scheme_performance.csv |
| return_3yr_pct | REAL | 07_scheme_performance.csv |
| return_5yr_pct | REAL | 07_scheme_performance.csv |
| benchmark_3yr_pct | REAL | 07_scheme_performance.csv |
| alpha | REAL | 07_scheme_performance.csv |
| beta | REAL | 07_scheme_performance.csv |
| sharpe_ratio | REAL | 07_scheme_performance.csv |
| sortino_ratio | REAL | 07_scheme_performance.csv |
| std_dev_ann_pct | REAL | 07_scheme_performance.csv |
| max_drawdown_pct | REAL | 07_scheme_performance.csv |
| aum_crore | REAL | 07_scheme_performance.csv |
| expense_ratio_pct | REAL | 07_scheme_performance.csv |
| morningstar_rating | REAL | 07_scheme_performance.csv |
| risk_grade | TEXT | 07_scheme_performance.csv |
| negative_sharpe_flag | REAL | 07_scheme_performance.csv |
| expense_ratio_valid_flag | REAL | 07_scheme_performance.csv |

## clean_investor_transactions.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| investor_id | TEXT | 08_investor_transactions.csv |
| transaction_date | DATE/TEXT | 08_investor_transactions.csv |
| amfi_code | TEXT | 08_investor_transactions.csv |
| transaction_type | TEXT | 08_investor_transactions.csv |
| amount_inr | REAL | 08_investor_transactions.csv |
| state | TEXT | 08_investor_transactions.csv |
| city | TEXT | 08_investor_transactions.csv |
| city_tier | TEXT | 08_investor_transactions.csv |
| age_group | TEXT | 08_investor_transactions.csv |
| gender | TEXT | 08_investor_transactions.csv |
| annual_income_lakh | REAL | 08_investor_transactions.csv |
| payment_mode | TEXT | 08_investor_transactions.csv |
| kyc_status | TEXT | 08_investor_transactions.csv |

## clean_portfolio_holdings.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| amfi_code | TEXT | 09_portfolio_holdings.csv |
| stock_symbol | TEXT | 09_portfolio_holdings.csv |
| stock_name | TEXT | 09_portfolio_holdings.csv |
| sector | TEXT | 09_portfolio_holdings.csv |
| weight_pct | REAL | 09_portfolio_holdings.csv |
| market_value_cr | REAL | 09_portfolio_holdings.csv |
| current_price_inr | REAL | 09_portfolio_holdings.csv |
| portfolio_date | DATE/TEXT | 09_portfolio_holdings.csv |

## clean_benchmark_indices.csv

| Column | Inferred Type | Source |
| --- | --- | --- |
| date | DATE/TEXT | 10_benchmark_indices.csv |
| index_name | TEXT | 10_benchmark_indices.csv |
| close_value | REAL | 10_benchmark_indices.csv |
