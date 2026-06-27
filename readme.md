# Bluestock Fintech Mutual Fund Analytics

Day 1 project setup and data ingestion for the Mutual Fund Analytics capstone.

## Day 1 Scope

- Create the required project structure: `data/raw`, `data/processed`, `notebooks`, `Scripts`, `sql`, `dashboard`, and `reports`.
- Install Python dependencies from `requirements.txt`.
- Load all 10 provided CSV datasets and print shape, dtypes, columns, and sample rows.
- Fetch live NAV history from `mfapi.in` for HDFC Top 100 and five selected schemes.
- Explore the fund master dataset by fund house, category, sub-category, and risk grade.
- Validate that all AMFI codes in `fund_master` exist in `nav_history`.

## Project Structure

```text
BlueStock Capstone project/
  data/
    raw/
    processed/
  dashboard/
  notebooks/
  reports/
  Scripts/
  sql/
```

## Run Day 1 Scripts

From the project folder:

```bash
pip install -r ../requirements.txt
python Scripts/data_ingestion.py
python Scripts/live_nav_fetch.py
```

## Day 1 Deliverables

- `Scripts/data_ingestion.py`
- `Scripts/live_nav_fetch.py`
- Raw CSV datasets in `data/raw`
- `notebooks/Day_1.ipynb`

## Day 2 Scope

- Clean and validate all 10 raw CSV datasets.
- Generate 10 cleaned CSV files under `data/processed`.
- Build a SQLite database at `bluestock_mf.db`.
- Create SQL schema and analytics queries under `sql`.
- Document all cleaned dataset columns in `sql/data_dictionary.md`.

## Run Day 2 Pipeline

```bash
npm install
node Scripts/day2_clean_load.js
```

## Day 2 Deliverables

- `data/processed/clean_*.csv`
- `bluestock_mf.db`
- `sql/schema.sql`
- `sql/queries.sql`
- `sql/data_dictionary.md`
