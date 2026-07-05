"""Fetch car makes and models from NHTSA VPIC API."""
import requests
import json
import time
import sys
import os
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

NHTSA_BASE = "https://vpic.nhtsa.dot.gov/api"

CAR_MAKE_IDS = [
    448,  # TOYOTA
    474,  # HONDA
    460,  # FORD
    467,  # CHEVROLET
    482,  # HYUNDAI
    449,  # NISSAN
    441,  # SUBARU
    471,  # MAZDA
    477,  # VOLKSWAGEN
    452,  # BMW
    479,  # MERCEDES-BENZ
    485,  # KIA
    465,  # JEEP
    464,  # RAM
    481,  # DODGE
    472,  # CHRYSLER
    480,  # GMC
    468,  # BUICK
    469,  # CADILLAC
    476,  # LINCOLN
    483,  # TESLA
    491,  # GENESIS
    455,  # AUDI
    4856, # LEXUS
    456,  # ACURA
    457,  # INFINITI
    488,  # VOLVO
    454,  # LAND ROVER
    498,  # PORSCHE
    462,  # MITSUBISHI
    466,  # MINI
    440,  # FIAT
    487,  # JAGUAR
    451,  # ALFA ROMEO
    458,  # MASERATI
    473,  # BENTLEY
    490,  # ROLLS-ROYCE
    493,  # FERRARI
    489,  # LAMBORGHINI
    501,  # BUGATTI
    486,  # ASTON MARTIN
    459,  # LOTUS
    453,  # MCLAREN
]

YEARS = list(range(2020, 2027))

OUTPUT_PATH = "scripts/data/nhtsa-cars.json"


def create_session():
    """Create a requests session with retry logic for flaky APIs."""
    session = requests.Session()
    retry_strategy = Retry(
        total=3,
        backoff_factor=0.5,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET"],
    )
    adapter = HTTPAdapter(max_retries=retry_strategy)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    return session


def fetch_json(session, endpoint):
    url = f"{NHTSA_BASE}/{endpoint}?format=json"
    resp = session.get(url, timeout=30)
    resp.raise_for_status()
    return resp.json()


def load_existing():
    """Load previously fetched data if it exists."""
    if os.path.exists(OUTPUT_PATH):
        with open(OUTPUT_PATH) as f:
            return json.load(f)
    return []


def save(all_cars):
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w") as f:
        json.dump(all_cars, f, indent=2)


def main():
    session = create_session()
    all_cars = load_existing()

    # Determine which makes are already fetched (have entries in all_cars)
    fetched_make_ids = {c["make_id"] for c in all_cars}

    for make_id in CAR_MAKE_IDS:
        if make_id in fetched_make_ids:
            count = len([c for c in all_cars if c["make_id"] == make_id])
            if count > 0:
                print(f"Skipping {make_id}: already fetched {count} variants", file=sys.stderr)
                continue

        for year in YEARS:
            for attempt in range(3):
                try:
                    data = fetch_json(session,
                        f"vehicles/GetModelsForMakeIdYear/makeId/{make_id}/modelYear/{year}/vehicleType/car")
                    results = data.get("Results", [])
                    for r in results:
                        all_cars.append({
                            "make": r.get("Make_Name", ""),
                            "model": r.get("Model_Name", ""),
                            "year": year,
                            "make_id": make_id,
                            "model_id": r.get("Model_ID"),
                        })
                    break
                except Exception as e:
                    if attempt < 2:
                        time.sleep(1)
                    else:
                        print(f"Error for make_id={make_id}, year={year}: {e}", file=sys.stderr)
            time.sleep(0.05)

        save(all_cars)
        count = len([c for c in all_cars if c["make_id"] == make_id])
        print(f"Fetched {make_id}: {count} variants", file=sys.stderr)

    # Also fetch SUVs and trucks for major makes
    for make_id in CAR_MAKE_IDS[:10]:
        for year in YEARS:
            for vtype in ["truck", "mpv"]:
                for attempt in range(2):
                    try:
                        data = fetch_json(session,
                            f"vehicles/GetModelsForMakeIdYear/makeId/{make_id}/modelYear/{year}/vehicleType/{vtype}")
                        results = data.get("Results", [])
                        for r in results:
                            all_cars.append({
                                "make": r.get("Make_Name", ""),
                                "model": r.get("Model_Name", ""),
                                "year": year,
                                "make_id": make_id,
                                "model_id": r.get("Model_ID"),
                            })
                        break
                    except Exception:
                        if attempt < 1:
                            time.sleep(0.5)
                time.sleep(0.05)

    save(all_cars)
    print(f"Total cars fetched: {len(all_cars)}")
    print(f"Written to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
