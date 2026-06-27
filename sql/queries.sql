-- Day 2 analytics queries with captured results

-- 1. Top 5 funds by AUM
SELECT scheme_name, fund_house, aum_crore FROM fact_performance ORDER BY aum_crore DESC LIMIT 5;
-- Results:
-- | scheme_name | fund_house | aum_crore |
-- | --- | --- | --- |
-- | Mirae Asset Emerging Bluechip Fund - Regular - Growth | Mirae Asset MF | 49046 |
-- | Kotak Emerging Equity Fund - Regular - Growth | Kotak Mahindra MF | 47469 |
-- | Nippon India Small Cap Fund - Regular - Growth | Nippon India MF | 43630 |
-- | DSP Top 100 Equity Fund - Regular - Growth | DSP Mutual Fund | 41828 |
-- | UTI Mid Cap Fund - Regular - Growth | UTI Mutual Fund | 41728 |

-- 2. Average NAV per month
SELECT amfi_code, substr(date,1,7) AS month, ROUND(AVG(nav),4) AS avg_nav FROM fact_nav GROUP BY amfi_code, month ORDER BY amfi_code, month LIMIT 20;
-- Results:
-- | amfi_code | month | avg_nav |
-- | --- | --- | --- |
-- | 100016 | 2022-01 | 512.5353 |
-- | 100016 | 2022-02 | 513.9306 |
-- | 100016 | 2022-03 | 522.5782 |
-- | 100016 | 2022-04 | 525.6312 |
-- | 100016 | 2022-05 | 504.3125 |
-- | 100016 | 2022-06 | 465.137 |
-- | 100016 | 2022-07 | 436.746 |
-- | 100016 | 2022-08 | 421.3311 |
-- | 100016 | 2022-09 | 422.1759 |
-- | 100016 | 2022-10 | 431.4175 |
-- | 100016 | 2022-11 | 463.6936 |
-- | 100016 | 2022-12 | 480.9635 |
-- | 100016 | 2023-01 | 490.9673 |
-- | 100016 | 2023-02 | 493.1681 |
-- | 100016 | 2023-03 | 546.0677 |
-- | 100016 | 2023-04 | 566.9077 |
-- | 100016 | 2023-05 | 566.0106 |
-- | 100016 | 2023-06 | 571.042 |
-- | 100016 | 2023-07 | 578.758 |
-- | 100016 | 2023-08 | 569.4809 |

-- 3. SIP inflow YoY growth
SELECT month, sip_inflow_crore, yoy_growth_pct FROM fact_sip ORDER BY month;
-- Results:
-- | month | sip_inflow_crore | yoy_growth_pct |
-- | --- | --- | --- |
-- | 2022-01-01 | 11517 | 0 |
-- | 2022-02-01 | 11438 | 0 |
-- | 2022-03-01 | 12328 | 0 |
-- | 2022-04-01 | 11863 | 0 |
-- | 2022-05-01 | 12286 | 0 |
-- | 2022-06-01 | 12276 | 0 |
-- | 2022-07-01 | 12140 | 0 |
-- | 2022-08-01 | 12694 | 0 |
-- | 2022-09-01 | 12976 | 0 |
-- | 2022-10-01 | 13040 | 0 |
-- | 2022-11-01 | 13306 | 0 |
-- | 2022-12-01 | 13573 | 0 |
-- | 2023-01-01 | 13856 | 20.31 |
-- | 2023-02-01 | 13687 | 19.66 |
-- | 2023-03-01 | 14276 | 15.8 |
-- | 2023-04-01 | 14749 | 24.33 |
-- | 2023-05-01 | 14749 | 20.05 |
-- | 2023-06-01 | 14734 | 20.02 |
-- | 2023-07-01 | 15245 | 25.58 |
-- | 2023-08-01 | 15814 | 24.58 |
-- | 2023-09-01 | 16042 | 23.63 |
-- | 2023-10-01 | 16928 | 29.82 |
-- | 2023-11-01 | 17073 | 28.31 |
-- | 2023-12-01 | 17610 | 29.74 |
-- | 2024-01-01 | 18838 | 35.96 |
-- | 2024-02-01 | 19187 | 40.18 |
-- | 2024-03-01 | 20371 | 42.69 |
-- | 2024-04-01 | 20371 | 38.12 |
-- | 2024-05-01 | 21262 | 44.16 |
-- | 2024-06-01 | 21262 | 44.31 |
-- | 2024-07-01 | 23332 | 53.05 |
-- | 2024-08-01 | 23547 | 48.9 |
-- | 2024-09-01 | 24509 | 52.78 |
-- | 2024-10-01 | 25323 | 49.59 |
-- | 2024-11-01 | 25320 | 48.3 |
-- | 2024-12-01 | 26459 | 50.25 |
-- | 2025-01-01 | 26400 | 40.14 |
-- | 2025-02-01 | 25999 | 35.5 |
-- | 2025-03-01 | 25926 | 27.27 |
-- | 2025-04-01 | 26632 | 30.73 |
-- | 2025-05-01 | 26688 | 25.52 |
-- | 2025-06-01 | 27274 | 28.28 |
-- | 2025-07-01 | 28464 | 22 |
-- | 2025-08-01 | 28265 | 20.04 |
-- | 2025-09-01 | 29361 | 19.8 |
-- | 2025-10-01 | 29529 | 16.61 |
-- | 2025-11-01 | 30200 | 19.27 |
-- | 2025-12-01 | 31002 | 17.17 |

-- 4. Transactions by state
SELECT state, COUNT(*) AS transactions, ROUND(SUM(amount_inr),2) AS total_amount FROM fact_transactions GROUP BY state ORDER BY total_amount DESC LIMIT 10;
-- Results:
-- | state | transactions | total_amount |
-- | --- | --- | --- |
-- | Punjab | 2965 | 315780459 |
-- | Tamil Nadu | 2806 | 315177237 |
-- | Madhya Pradesh | 2931 | 308312493 |
-- | Rajasthan | 2577 | 298645822 |
-- | Gujarat | 2780 | 298358940 |
-- | West Bengal | 2748 | 297182514 |
-- | Telangana | 2718 | 290219284 |
-- | Delhi | 2677 | 289633404 |
-- | Uttar Pradesh | 2695 | 285368873 |
-- | Haryana | 2736 | 279634354 |

-- 5. Funds with expense ratio below 1%
SELECT amfi_code, scheme_name, expense_ratio_pct FROM dim_fund WHERE expense_ratio_pct < 1 ORDER BY expense_ratio_pct;
-- Results:
-- | amfi_code | scheme_name | expense_ratio_pct |
-- | --- | --- | --- |
-- | 118636 | Nippon India Gilt Securities Fund - Regular - Growth | 0.55 |
-- | 100025 | HDFC Short Term Debt Fund - Regular - Growth | 0.56 |
-- | 120844 | Kotak Liquid Fund - Regular - Growth | 0.6 |
-- | 119552 | SBI Bluechip Fund - Direct Plan - Growth | 0.66 |
-- | 119599 | SBI Small Cap Fund - Direct Plan - Growth | 0.72 |
-- | 118633 | Nippon India Large Cap Fund - Direct - Growth | 0.72 |
-- | 120507 | ICICI Pru Liquid Fund - Regular - Growth | 0.74 |
-- | 119093 | Axis Bluechip Fund - Direct - Growth | 0.75 |
-- | 119120 | SBI Magnum Gilt Fund - Regular Plan - Growth | 0.77 |
-- | 125498 | HDFC Mid-Cap Opportunities Fund - Direct - Growth | 0.78 |
-- | 101208 | ABSL Liquid Fund - Regular - Growth | 0.79 |
-- | 120504 | ICICI Pru Bluechip Fund - Direct - Growth | 0.8 |
-- | 118635 | Nippon India ETF Nifty 50 BeES | 0.89 |
-- | 125497 | HDFC Top 100 Fund - Direct Plan - Growth | 0.92 |

-- 6. Top categories by net inflow
SELECT category, ROUND(SUM(net_inflow_crore),2) AS total_inflow FROM fact_category_inflows GROUP BY category ORDER BY total_inflow DESC;
-- Results:
-- | category | total_inflow |
-- | --- | --- |
-- | Liquid | 451275 |
-- | Sectoral/Thematic | 103829 |
-- | Flexi Cap | 63989 |
-- | Large & Mid Cap | 57752 |
-- | Short Duration | 55530 |
-- | Mid Cap | 55312 |
-- | Small Cap | 46596 |
-- | Hybrid | 38868 |
-- | Large Cap | 25633 |
-- | Value/Contra | 16980 |
-- | Gilt | 10395 |
-- | ELSS | 6080 |

-- 7. Best 3-year returns
SELECT scheme_name, return_3yr_pct, benchmark_3yr_pct, alpha FROM fact_performance ORDER BY return_3yr_pct DESC LIMIT 10;
-- Results:
-- | scheme_name | return_3yr_pct | benchmark_3yr_pct | alpha |
-- | --- | --- | --- | --- |
-- | SBI Small Cap Fund - Regular Plan - Growth | 23.39 | 22.16 | 1.23 |
-- | SBI Small Cap Fund - Direct Plan - Growth | 23.14 | 22.01 | 1.13 |
-- | ABSL Small Cap Fund - Regular - Growth | 22.38 | 20.54 | 1.84 |
-- | Axis Small Cap Fund - Regular - Growth | 20.98 | 20.47 | 0.51 |
-- | Nippon India Small Cap Fund - Regular - Growth | 20.15 | 19.35 | 0.8 |
-- | DSP Small Cap Fund - Regular - Growth | 20.08 | 19.39 | 0.69 |
-- | Kotak Emerging Equity Fund - Regular - Growth | 18.23 | 16.32 | 1.91 |
-- | ICICI Pru Midcap Fund - Regular - Growth | 18.08 | 17.19 | 0.89 |
-- | DSP Midcap Fund - Regular - Growth | 17.16 | 16.14 | 1.02 |
-- | HDFC Mid-Cap Opportunities Fund - Regular - Growth | 16.58 | 15.63 | 0.95 |

-- 8. Negative Sharpe funds
SELECT scheme_name, sharpe_ratio FROM fact_performance WHERE negative_sharpe_flag = 1 ORDER BY sharpe_ratio;
-- Results:
-- _No rows returned._

-- 9. Portfolio sector concentration
SELECT sector, ROUND(SUM(weight_pct),2) AS total_weight_pct FROM fact_portfolio GROUP BY sector ORDER BY total_weight_pct DESC;
-- Results:
-- | sector | total_weight_pct |
-- | --- | --- |
-- | Banking | 652.26 |
-- | IT | 455.47 |
-- | Pharma | 407.45 |
-- | Automobile | 323.65 |
-- | Utilities | 265.54 |
-- | FMCG | 229.11 |
-- | Infrastructure | 192.16 |
-- | Diversified | 169.23 |
-- | Telecom | 145.62 |
-- | Consumer Goods | 127.61 |
-- | NBFC | 119.09 |
-- | Energy | 117.91 |
-- | Cement | 105.03 |
-- | Paints | 89.86 |

-- 10. Latest benchmark close
SELECT index_name, date, close_value FROM fact_benchmark WHERE date IN (SELECT MAX(date) FROM fact_benchmark b2 WHERE b2.index_name = fact_benchmark.index_name) ORDER BY index_name;
-- Results:
-- | index_name | date | close_value |
-- | --- | --- | --- |
-- | BSE_SMALLCAP | 2026-05-29 | 78367.62 |
-- | CRISIL_GILT | 2026-05-29 | 2302.79 |
-- | CRISIL_LIQUID | 2026-05-29 | 3046 |
-- | NIFTY100 | 2026-05-29 | 19696.29 |
-- | NIFTY50 | 2026-05-29 | 18517.65 |
-- | NIFTY500 | 2026-05-29 | 37680.76 |
-- | NIFTY_MIDCAP150 | 2026-05-29 | 32763.85 |

