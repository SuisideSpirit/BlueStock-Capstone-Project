import requests
import pandas as pd
from pathlib import Path
import time

RAW = Path(__file__).parent.parent / "data" / "raw"
RAW.mkdir(parents=True, exist_ok=True)

BASE_URL = "https://api.mfapi.in/mf/{code}"

# Task 4: HDFC Top 100
HDFC_CODE = 125497

# Task 5: 5 schemes
SCHEMES = {
    "SBI_Bluechip":     119551,
    "ICICI_Bluechip":   120503,
    "Nippon_Large_Cap": 118632,
    "Axis_Bluechip":    119092,
    "Kotak_Bluechip":   120841,
}

def fetch_nav(scheme_name, amfi_code):
    url = BASE_URL.format(code=amfi_code)
    print(f"\nFetching: {scheme_name} (code: {amfi_code})")

    response = requests.get(url, timeout=10)
    response.raise_for_status()
    data = response.json()
    if "data" not in data or not data["data"]:
        raise ValueError(f"No NAV data returned for {scheme_name} ({amfi_code})")

    df = pd.DataFrame(data["data"])
    df["amfi_code"] = amfi_code
    df["date"] = pd.to_datetime(df["date"], format="%d-%m-%Y")
    df["nav"] = pd.to_numeric(df["nav"], errors="coerce")
    df = df.sort_values("date").reset_index(drop=True)
    df = df[["amfi_code", "date", "nav"]]

    out_path = RAW / f"live_nav_{scheme_name}.csv"
    df.to_csv(out_path, index=False)
    print(f"Saved: {out_path} | Rows: {len(df)}")
    print(f"Latest NAV: Rs. {df['nav'].iloc[-1]} on {df['date'].iloc[-1].date()}")

if __name__ == "__main__":
    print("Bluestock Fintech | Live NAV Fetch | Day 1")

    # Task 4
    print("\n--- Task 4: Fetching HDFC Top 100 ---")
    fetch_nav("HDFC_Top_100", HDFC_CODE)

    # Task 5
    print("\n--- Task 5: Fetching 5 Schemes ---")
    for name, code in SCHEMES.items():
        try:
            fetch_nav(name, code)
            time.sleep(0.5)
        except Exception as e:
            print(f"ERROR fetching {name}: {e}")

    print("\nLive NAV Fetch Complete! 6 CSV files saved to data/raw/")
