import json


def sum_json_categories(json_text: str) -> dict[str, int]:
    totals: dict[str, int] = {}
    for entry in json.loads(json_text):
        category = entry["category"]
        totals[category] = totals.get(category, 0) + entry["amount"]
    return totals
