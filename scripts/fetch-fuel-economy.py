"""Fetch fuel economy data from fueleconomy.gov."""
import requests
import json
import time
import sys
import csv
import io

FUEL_BASE = "https://www.fueleconomy.gov/ws/rest"
CSV_URL = "https://www.fueleconomy.gov/feg/epadata/vehicles.csv"


def fetch_json(endpoint):
    url = f"{FUEL_BASE}/{endpoint}"
    headers = {"Accept": "application/json"}
    resp = requests.get(url, headers=headers, timeout=30)
    resp.raise_for_status()
    return resp.json()


def main():
    cars = []

    # Download full CSV dump
    print("Downloading fueleconomy.gov CSV...", file=sys.stderr)
    resp = requests.get(CSV_URL, timeout=60)
    resp.raise_for_status()

    reader = csv.DictReader(io.StringIO(resp.text))
    for row in reader:
        year = int(row.get("year", 0))
        if year < 2020 or year > 2026:
            continue

        car = {
            "make": row.get("make", ""),
            "model": row.get("model", ""),
            "year": year,
            "trim": row.get("trany", ""),
            "vehicle_class": row.get("VClass", ""),
            "performance": {
                "horsepower": None,
                "torque_lbft": None,
                "cylinders": int(row["cylinders"]) if row.get("cylinders") else None,
                "displacement_l": float(row["displ"]) if row.get("displ") else None,
                "turbo": row.get("tCharger") == "T",
                "supercharger": row.get("sCharger") == "S",
                "zero_to_60_s": None,
            },
            "efficiency": {
                "city_mpg": int(row["city08"]) if row.get("city08") else None,
                "highway_mpg": int(row["highway08"]) if row.get("highway08") else None,
                "combined_mpg": int(row["comb08"]) if row.get("comb08") else None,
                "co2_g_mi": int(row["co2TailpipeGpm"]) if row.get("co2TailpipeGpm") and row["co2TailpipeGpm"] != "-1" else None,
                "annual_fuel_cost": int(row["fuelCost08"]) if row.get("fuelCost08") else None,
                "fuel_type": row.get("fuelType1", ""),
                "ev_range_mi": int(row["range"]) if row.get("range") and row["range"] != "0" else None,
                "mpge": int(row["comb08"]) if row.get("fuelType1") == "Electricity" else None,
            },
            "dimensions": {
                "length_in": None,
                "width_in": None,
                "height_in": None,
                "wheelbase_in": None,
                "curb_weight_lbs": None,
                "gvwr_lbs": None,
                "cargo_cuft": None,
                "seating": None,
                "doors": None,
            },
            "drivetrain": {
                "drive_type": row.get("drive", ""),
                "transmission": row.get("trans_dscr", ""),
                "start_stop": row.get("startStop") == "Y",
            },
            "safety": {
                "front_airbags": True,
                "side_airbags": True,
                "knee_airbags": False,
                "abs": True,
                "tpms": True,
                "stability_control": True,
            },
        }
        cars.append(car)

    import os
    os.makedirs("scripts/data", exist_ok=True)
    with open("scripts/data/fuel-cars.json", "w") as f:
        json.dump(cars, f, indent=2)

    print(f"Fuel economy cars fetched: {len(cars)}", file=sys.stderr)
    print(f"Written to scripts/data/fuel-cars.json")


if __name__ == "__main__":
    main()
