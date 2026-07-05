"""Merge NHTSA and fueleconomy.gov data into final cars.json."""
import json
import re
import sys


def slugify(text):
    return re.sub(r"[^a-z0-9-]", "", text.lower().replace(" ", "-").replace("_", "-"))


def normalize_make(make):
    return make.strip().title()


def normalize_model(model):
    return model.strip()


def match_cars(nhtsa_car, fuel_cars):
    n_make = normalize_make(nhtsa_car["make"])
    n_model = normalize_model(nhtsa_car["model"])
    n_year = nhtsa_car["year"]

    matches = [
        c for c in fuel_cars
        if normalize_make(c["make"]) == n_make
        and normalize_model(c["model"]).upper() == n_model.upper()
        and c["year"] == n_year
    ]
    return matches


def main():
    with open("scripts/data/nhtsa-cars.json") as f:
        nhtsa_cars = json.load(f)

    with open("scripts/data/fuel-cars.json") as f:
        fuel_cars = json.load(f)

    merged = []
    seen_ids = set()

    # Deduplicate NHTSA cars by make+model+year
    unique_nhtsa = {}
    for c in nhtsa_cars:
        key = (normalize_make(c["make"]), normalize_model(c["model"]), c["year"])
        if key not in unique_nhtsa:
            unique_nhtsa[key] = c

    for (make, model, year), nhtsa_car in unique_nhtsa.items():
        matches = match_cars(nhtsa_car, fuel_cars)
        fuel_match = matches[0] if matches else None

        car_id = slugify(f"{make}-{model}-{year}")
        if car_id in seen_ids:
            continue
        seen_ids.add(car_id)

        merged_car = {
            "id": car_id,
            "slug": slugify(f"{make}-{model}-{fuel_match['trim'] if fuel_match and fuel_match.get('trim') else str(year)}"),
            "make": make,
            "model": model,
            "year": year,
            "trim": "",
            "category": determine_category(
                fuel_match["vehicle_class"] if fuel_match else "",
                fuel_match["efficiency"]["fuel_type"] if fuel_match else None
            ),
            "image": "",
            "performance": fuel_match["performance"] if fuel_match else {
                "horsepower": None, "torque_lbft": None, "cylinders": None,
                "displacement_l": None, "turbo": False, "supercharger": False,
                "zero_to_60_s": None,
            },
            "efficiency": fuel_match["efficiency"] if fuel_match else {
                "city_mpg": None, "highway_mpg": None, "combined_mpg": None,
                "co2_g_mi": None, "annual_fuel_cost": None, "fuel_type": None,
                "ev_range_mi": None, "mpge": None,
            },
            "dimensions": fuel_match["dimensions"] if fuel_match else {
                "length_in": None, "width_in": None, "height_in": None,
                "wheelbase_in": None, "curb_weight_lbs": None, "gvwr_lbs": None,
                "cargo_cuft": None, "seating": None, "doors": None,
            },
            "drivetrain": fuel_match["drivetrain"] if fuel_match else {
                "drive_type": None, "transmission": None, "start_stop": False,
            },
            "safety": {
                "front_airbags": True, "side_airbags": True, "knee_airbags": False,
                "abs": True, "tpms": True, "stability_control": True,
            },
            "vehicle_class": fuel_match["vehicle_class"] if fuel_match else "",
        }

        if fuel_match:
            merged_car["trim"] = fuel_match.get("trim", "")

        merged.append(merged_car)

    with open("public/data/cars.json", "w") as f:
        json.dump({"cars": merged}, f, indent=2)

    print(f"Merged cars: {len(merged)}")
    print(f"Written to public/data/cars.json")


def determine_category(vclass, fuel_type=None):
    vclass_lower = vclass.lower()
    if fuel_type:
        ft = fuel_type.lower()
        if "electricity" in ft:
            return "electric"
        if "hybrid" in ft or "gas and electricity" in ft:
            return "hybrid"
    if "suv" in vclass_lower or "sport utility" in vclass_lower:
        return "suv"
    if "pickup" in vclass_lower or "truck" in vclass_lower:
        return "truck"
    if "van" in vclass_lower or "minivan" in vclass_lower:
        return "van"
    if "wagon" in vclass_lower:
        return "wagon"
    return "sedan"


if __name__ == "__main__":
    main()
