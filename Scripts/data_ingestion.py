import pandas as pd
from pathlib import Path

RAW = Path(__file__).parent.parent / "data" / "raw"

DATASETS = {
    "fund_master":          "01_fund_master.csv",
    "nav_history":          "02_nav_history.csv",
    "aum_by_fund_house":    "03_aum_by_fund_house.csv",
    "monthly_sip_inflows":  "04_monthly_sip_inflows.csv",
    "category_inflows":     "05_category_inflows.csv",
    "industry_folio_count": "06_industry_folio_count.csv",
    "scheme_performance":   "07_scheme_performance.csv",
    "investor_transactions":"08_investor_transactions.csv",
    "portfolio_holdings":   "09_portfolio_holdings.csv",
    "benchmark_indices":    "10_benchmark_indices.csv",
}

def load_datasets():
    dataframes = {}
    for name, filename in DATASETS.items():
        path = RAW / filename
        if not path.exists():
            raise FileNotFoundError(f"Required dataset not found: {path}")
        df = pd.read_csv(path)
        dataframes[name] = df
        print(f"\n{'='*50}")
        print(f"Dataset : {name}")
        print(f"File    : {filename}")
        print(f"Shape   : {df.shape[0]} rows x {df.shape[1]} cols")
        print(f"Columns : {list(df.columns)}")
        print(f"Dtypes  :\n{df.dtypes}")
        print(f"\nHead (3 rows):\n{df.head(3)}")
    return dataframes

def validate_amfi_codes(dataframes):
    print(f"\n{'='*50}")
    print("AMFI Code Validation")
    master_codes = set(dataframes["fund_master"]["amfi_code"].astype(str))
    nav_codes    = set(dataframes["nav_history"]["amfi_code"].astype(str))
    missing = master_codes - nav_codes
    if missing:
        print(f"WARNING: {len(missing)} codes in fund_master missing from nav_history: {missing}")
    else:
        print(f"OK: All {len(master_codes)} AMFI codes in fund_master exist in nav_history")

def explore_fund_master(dataframes):
    df = dataframes["fund_master"]
    print(f"\n{'='*50}")
    print("Fund Master Exploration")
    print(f"Unique Fund Houses   : {df['fund_house'].nunique()}")
    print(df["fund_house"].value_counts().to_string())
    print(f"\nUnique Categories    : {df['category'].nunique()}")
    print(df["category"].value_counts().to_string())
    print(f"\nUnique Sub-Categories: {df['sub_category'].nunique()}")
    print(df["sub_category"].value_counts().to_string())
    print(f"\nRisk Grades:")
    print(df["risk_category"].value_counts().to_string())

if __name__ == "__main__":
    print("Bluestock Fintech | Data Ingestion | Day 1")
    print(f"Raw data folder: {RAW}")
    dfs = load_datasets()
    explore_fund_master(dfs)
    validate_amfi_codes(dfs)
    print(f"\n{'='*50}")
    print("Day 1 Data Ingestion Complete!")
